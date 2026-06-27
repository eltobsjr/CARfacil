import { MapPin, Ruler, Leaf, AlertCircle, CheckCircle, XCircle, Clock } from "lucide-react";
import type { DadosImovelCAR } from "@/services/car-mock";

interface Props {
  dados: DadosImovelCAR;
}

const SITUACAO_CONFIG = {
  "Ativo": { icon: CheckCircle, cor: "text-green-600", bg: "bg-green-50 border-green-200" },
  "Pendente de Análise": { icon: Clock, cor: "text-yellow-600", bg: "bg-yellow-50 border-yellow-200" },
  "Suspenso": { icon: AlertCircle, cor: "text-orange-600", bg: "bg-orange-50 border-orange-200" },
  "Cancelado": { icon: XCircle, cor: "text-red-600", bg: "bg-red-50 border-red-200" },
};

export default function ImovelCard({ dados }: Props) {
  const config = SITUACAO_CONFIG[dados.situacao] ?? SITUACAO_CONFIG["Pendente de Análise"];
  const Icon = config.icon;

  return (
    <div className={`rounded-xl border p-3 text-sm ${config.bg} mb-1`}>
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-xs text-gray-500">{dados.numeroCar}</span>
        <span className={`flex items-center gap-1 text-xs font-medium ${config.cor}`}>
          <Icon className="w-3.5 h-3.5" />
          {dados.situacao}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="flex items-center gap-1.5 text-gray-700">
          <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          <span className="truncate">{dados.municipio} — {dados.estado}</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-700">
          <Ruler className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          <span>{dados.areaTotal.toLocaleString("pt-BR")} ha</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-700 col-span-2">
          <Leaf className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          <span>Bioma: {dados.bioma}</span>
          {dados.fonte === "mock" && (
            <span className="ml-auto text-xs text-gray-400 italic">dados de demonstração</span>
          )}
        </div>
      </div>
    </div>
  );
}
