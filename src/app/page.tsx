"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf, MessageCircle, CheckSquare, Search } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [numeroCar, setNumeroCar] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (numeroCar.trim()) {
      router.push(`/chat?car=${encodeURIComponent(numeroCar.trim())}`);
    } else {
      router.push("/chat");
    }
  }

  return (
    <main className="min-h-screen bg-green-50 flex flex-col">
      <header className="bg-green-700 text-white px-6 py-4 flex items-center gap-2 shadow">
        <Leaf className="w-5 h-5" />
        <span className="font-bold text-lg">CAR Fácil</span>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-700 rounded-2xl mb-4">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-green-900 mb-2">CAR Fácil</h1>
            <p className="text-green-700 text-lg">
              Entenda as pendências do seu imóvel rural em linguagem simples e saiba exatamente o que fazer.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6 space-y-4">
            <p className="text-sm font-medium text-gray-700">
              Informe o número do seu CAR para começar:
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                value={numeroCar}
                onChange={(e) => setNumeroCar(e.target.value)}
                placeholder="Ex: PA-1234567-ABCD"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="w-full bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition-colors flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                Consultar meu CAR
              </button>
            </form>
            <button
              onClick={() => router.push("/chat")}
              className="w-full text-green-700 text-sm text-center hover:underline"
            >
              Não sei o número — prefiro descrever o problema
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-xl p-4 border border-green-100 shadow-sm">
              <Search className="w-5 h-5 text-green-700 mx-auto mb-2" />
              <p className="text-xs text-gray-600">Consulta pendências automaticamente</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-green-100 shadow-sm">
              <MessageCircle className="w-5 h-5 text-green-700 mx-auto mb-2" />
              <p className="text-xs text-gray-600">Explica em linguagem simples</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-green-100 shadow-sm">
              <CheckSquare className="w-5 h-5 text-green-700 mx-auto mb-2" />
              <p className="text-xs text-gray-600">Gera passo a passo para resolver</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-gray-400 py-4">
        Solução open source desenvolvida no haCARthon 2026
      </footer>
    </main>
  );
}
