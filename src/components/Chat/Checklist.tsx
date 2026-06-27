"use client";

import { useState } from "react";
import { CheckCircle, Circle, ChevronDown, ChevronUp } from "lucide-react";
import type { Inconsistencia } from "@/services/inconsistencias";

interface Props {
  pendencias: Inconsistencia[];
}

export default function Checklist({ pendencias }: Props) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(pendencias.map((p) => [p.tipo, true]))
  );

  function toggleCheck(key: string) {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleExpand(tipo: string) {
    setExpanded((prev) => ({ ...prev, [tipo]: !prev[tipo] }));
  }

  return (
    <div className="space-y-3 mt-2">
      {pendencias.map((p) => {
        const total = p.checklist.length;
        const done = p.checklist.filter((_, i) => checked[`${p.tipo}-${i}`]).length;

        return (
          <div key={p.tipo} className="bg-white border border-green-200 rounded-xl overflow-hidden shadow-sm">
            <button
              onClick={() => toggleExpand(p.tipo)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-green-50 transition-colors"
            >
              <div className="text-left">
                <p className="text-sm font-semibold text-green-900">{p.titulo}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {done}/{total} passos concluídos
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-600 rounded-full transition-all"
                    style={{ width: `${(done / total) * 100}%` }}
                  />
                </div>
                {expanded[p.tipo] ? (
                  <ChevronUp className="w-4 h-4 text-gray-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                )}
              </div>
            </button>

            {expanded[p.tipo] && (
              <div className="px-4 pb-4 space-y-2 border-t border-green-100">
                <p className="text-xs text-gray-500 pt-3">{p.descricaoSimples}</p>
                {p.checklist.map((passo, i) => {
                  const key = `${p.tipo}-${i}`;
                  const isChecked = !!checked[key];
                  return (
                    <button
                      key={key}
                      onClick={() => toggleCheck(key)}
                      className="w-full flex items-start gap-3 text-left py-1.5 group"
                    >
                      {isChecked ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5 group-hover:text-green-400 transition-colors" />
                      )}
                      <span className={`text-sm ${isChecked ? "line-through text-gray-400" : "text-gray-700"}`}>
                        {passo.descricao}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
