import { Leaf } from "lucide-react";
import type { Inconsistencia } from "@/services/inconsistencias";
import type { DadosImovelCAR } from "@/services/car-mock";
import Checklist from "./Checklist";
import ImovelCard from "./ImovelCard";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  pendencias?: Inconsistencia[];
  dadosImovel?: DadosImovelCAR | null;
}

interface Props {
  message: Message;
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] bg-green-700 text-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm">
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2 items-start">
      <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
        <Leaf className="w-4 h-4 text-green-700" />
      </div>
      <div className="flex-1 space-y-2">
        {message.dadosImovel && (
          <ImovelCard dados={message.dadosImovel} />
        )}
        <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
          <p className="text-sm text-gray-800 whitespace-pre-wrap">{message.content}</p>
        </div>
        {message.pendencias && message.pendencias.length > 0 && (
          <Checklist pendencias={message.pendencias} />
        )}
      </div>
    </div>
  );
}
