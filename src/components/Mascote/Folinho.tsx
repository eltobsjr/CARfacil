"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

type Expressao = "aceno" | "pensando" | "dica" | "legal";

const IMAGENS: Record<Expressao, string> = {
  aceno:    "/mascote/folinho-aceno.png",
  pensando: "/mascote/folinho-pensando.png",
  dica:     "/mascote/folinho-dica.png",
  legal:    "/mascote/folinho-legal.png",
};

const PASSOS_LANDING = [
  {
    expressao: "aceno" as Expressao,
    fala: "Oi! Eu sou o Folinho, mascote do CAR Fácil! Posso te explicar como tudo funciona?",
  },
  {
    expressao: "pensando" as Expressao,
    fala: "O CAR Fácil te ajuda a entender as pendências do seu imóvel rural e saber o que fazer — em linguagem simples!",
  },
  {
    expressao: "dica" as Expressao,
    fala: "Aqui em cima você digita o número do seu CAR. Parece assim: PA-1234567-ABCD. Pode copiar do sistema SICAR!",
  },
  {
    expressao: "pensando" as Expressao,
    fala: "Não sabe o número? Sem problema! Clica em 'prefiro descrever o problema' e conta pra mim do jeito que quiser.",
  },
  {
    expressao: "legal" as Expressao,
    fala: "Pronto! É só isso. Qualquer dúvida aparece no chat e eu te ajudo. Boa regularização!",
  },
];

const PASSOS_CHAT = [
  {
    expressao: "aceno" as Expressao,
    fala: "Boa! Você está no chat. Aqui eu identifico as pendências do seu imóvel e explico o que cada uma significa.",
  },
  {
    expressao: "dica" as Expressao,
    fala: "Depois da minha resposta, aparecem os checklists — um passo a passo de como resolver cada pendência. É só marcar conforme for fazendo!",
  },
  {
    expressao: "pensando" as Expressao,
    fala: "Pode me perguntar qualquer coisa sobre o CAR. Fale do jeito que você fala com um amigo, sem precisar usar palavras difíceis!",
  },
  {
    expressao: "legal" as Expressao,
    fala: "Tô aqui se precisar!",
  },
];

export default function Folinho() {
  const pathname = usePathname();
  const [visivel, setVisivel] = useState(false);
  const [minimizado, setMinimizado] = useState(false);
  const [passo, setPasso] = useState(0);
  const [animando, setAnimando] = useState(false);

  const isChatPage = pathname?.startsWith("/chat");
  const PASSOS = isChatPage ? PASSOS_CHAT : PASSOS_LANDING;
  const storageKey = isChatPage ? "folinho_chat_visto" : "folinho_landing_visto";

  useEffect(() => {
    setPasso(0);
    const visto = localStorage.getItem(storageKey);
    if (!visto) {
      const t = setTimeout(() => setVisivel(true), 1200);
      return () => clearTimeout(t);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, storageKey]);

  function avancar() {
    setAnimando(true);
    setTimeout(() => setAnimando(false), 300);
    if (passo < PASSOS.length - 1) {
      setPasso((p) => p + 1);
    } else {
      fechar();
    }
  }

  function fechar() {
    setVisivel(false);
    localStorage.setItem(storageKey, "1");
  }

  if (!visivel) return null;

  const atual = PASSOS[passo];
  const isLast = passo === PASSOS.length - 1;

  if (minimizado) {
    return (
      <button
        onClick={() => setMinimizado(false)}
        className="fixed bottom-4 right-4 z-50 drop-shadow-lg hover:scale-110 transition-transform"
        title="Abrir guia do Folinho"
      >
        <Image
          src={IMAGENS.aceno}
          alt="Folinho"
          width={64}
          height={64}
          className="object-contain animate-bounce"
        />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 max-w-[260px]">
      {/* Balão de fala */}
      <div
        className={`relative bg-white border-2 border-green-300 rounded-2xl rounded-br-none px-4 py-3 shadow-xl transition-all duration-300 ${
          animando ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <button
          onClick={fechar}
          className="absolute top-1.5 right-2 text-gray-300 hover:text-gray-500 text-sm leading-none"
          title="Fechar"
        >
          ✕
        </button>
        <p className="text-sm text-gray-700 leading-snug pr-4 font-medium">
          {atual.fala}
        </p>
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-green-100">
          <div className="flex gap-1">
            {PASSOS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === passo ? "w-4 bg-green-600" : "w-1.5 bg-gray-200"
                }`}
              />
            ))}
          </div>
          <button
            onClick={avancar}
            className="text-xs font-bold text-green-700 hover:text-green-900 transition-colors"
          >
            {isLast ? "Entendi! ✓" : "Próximo →"}
          </button>
        </div>
      </div>

      {/* Personagem */}
      <div className="flex items-end justify-end gap-2">
        <button
          onClick={() => setMinimizado(true)}
          className="text-xs text-gray-300 hover:text-gray-500 mb-2 leading-none"
          title="Minimizar"
        >
          —
        </button>
        <button
          onClick={avancar}
          title="Clique para avançar"
          className="hover:scale-105 transition-transform"
        >
          <Image
            src={IMAGENS[atual.expressao]}
            alt="Folinho"
            width={90}
            height={110}
            className="object-contain drop-shadow-md"
          />
        </button>
      </div>
    </div>
  );
}
