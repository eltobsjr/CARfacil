"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Send, ArrowLeft, Leaf, Loader2 } from "lucide-react";
import MessageBubble from "./MessageBubble";
import type { Inconsistencia } from "@/services/inconsistencias";
import type { DadosImovelCAR } from "@/services/car-mock";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  pendencias?: Inconsistencia[];
  dadosImovel?: DadosImovelCAR | null;
}

interface Props {
  numeroCar?: string;
}

const SESSION_ID = typeof crypto !== "undefined" ? crypto.randomUUID() : Date.now().toString();

export default function ChatWindow({ numeroCar }: Props) {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const carAtivo = numeroCar;
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const initDone = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (initDone.current) return;
    initDone.current = true;

    if (numeroCar) {
      sendMessage(`Quero consultar as pendências do meu imóvel CAR número ${numeroCar}`, numeroCar); // eslint-disable-line react-hooks/exhaustive-deps
    } else {
      setMessages([
        {
          id: "boas-vindas",
          role: "assistant",
          content:
            "Olá! Sou o assistente do CAR Fácil.\n\nPode me contar qual é a situação do seu imóvel no CAR, ou me informar o número do cadastro que eu consulto as pendências para você.\n\nFale à vontade, sem precisar usar palavras difíceis.",
        },
      ]);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function sendMessage(text: string, car?: string) {
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: SESSION_ID,
          message: text,
          numeroCar: car ?? carAtivo,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.erro ?? "Erro desconhecido");
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.resposta,
        pendencias: data.pendencias?.length > 0 ? data.pendencias : undefined,
        dadosImovel: data.dadosImovel ?? null,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Tive um problema ao processar sua mensagem. Por favor, tente novamente.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    sendMessage(text);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-green-700 text-white px-4 py-3 flex items-center gap-3 shadow z-10">
        <button onClick={() => router.push("/")} className="hover:opacity-80 transition-opacity">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
          <Leaf className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="font-semibold text-sm">CAR Fácil</p>
          {carAtivo && <p className="text-xs text-green-200">{carAtivo}</p>}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {loading && (
          <div className="flex gap-2 items-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Leaf className="w-4 h-4 text-green-700" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <Loader2 className="w-4 h-4 text-green-600 animate-spin" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-gray-200 bg-white px-4 py-3 flex items-end gap-3"
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite sua mensagem..."
          rows={1}
          className="flex-1 resize-none border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder:text-gray-400 max-h-32 overflow-y-auto"
          style={{ height: "auto" }}
          onInput={(e) => {
            const t = e.currentTarget;
            t.style.height = "auto";
            t.style.height = `${t.scrollHeight}px`;
          }}
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="w-10 h-10 bg-green-700 text-white rounded-xl flex items-center justify-center hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
