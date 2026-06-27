import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildSystemPrompt, buildUserMessage } from "@/lib/prompts";
import { getInconsistencia, TipoPendencia } from "@/services/inconsistencias";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY ?? "");

export interface PendenciaIdentificada {
  tipo: TipoPendencia;
  titulo: string;
  descricaoSimples: string;
  checklist: { ordem: number; descricao: string }[];
}

export interface RespostaAssistente {
  resposta: string;
  pendencias: PendenciaIdentificada[];
  confianca: "alta" | "media" | "baixa";
}

export interface DadosImovel {
  numeroCar?: string;
  municipio?: string;
  estado?: string;
  areaTotal?: number;
  pendencias?: string[];
  fonte?: string;
}

const TIPOS_VALIDOS = [
  "RESERVA_LEGAL_INSUFICIENTE",
  "APP_NAO_DECLARADA",
  "SOBREPOSICAO_AREA",
  "AREA_NAO_BATE",
  "SEM_GEORREFERENCIAMENTO",
  "DOCUMENTO_PROPRIEDADE_INVALIDO",
  "VEGETACAO_NATIVA_NAO_DECLARADA",
  "DADO_PESSOAL_INVALIDO",
  "RETIFICACAO_PENDENTE",
  "AREA_USO_RESTRITO_NAO_DECLARADA",
  "SOBREPOSICAO_TERRA_INDIGENA",
  "SOBREPOSICAO_UNIDADE_CONSERVACAO",
  "DUPLICIDADE_DE_CADASTRO",
  "SERVIDAO_ADMINISTRATIVA_NAO_DECLARADA",
  "PROGRAMA_REGULARIZACAO_AMBIENTAL_PENDENTE",
];

export async function identificarPendencias(
  mensagemUsuario: string,
  dadosImovel?: DadosImovel
): Promise<RespostaAssistente> {
  const userMessage = buildUserMessage(mensagemUsuario, dadosImovel);

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: buildSystemPrompt(),
    generationConfig: { temperature: 0.3, maxOutputTokens: 1024 },
  });

  const result = await model.generateContent(userMessage);
  const textoResposta = result.response.text();

  let parsed: {
    resposta: string;
    pendencias_identificadas: string[];
    confianca: "alta" | "media" | "baixa";
  };

  try {
    const match = textoResposta.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("JSON não encontrado");
    parsed = JSON.parse(match[0]);
  } catch {
    return { resposta: textoResposta, pendencias: [], confianca: "baixa" };
  }

  const tiposValidos = (parsed.pendencias_identificadas ?? []).filter(
    (t): t is TipoPendencia => TIPOS_VALIDOS.includes(t)
  );

  const pendencias: PendenciaIdentificada[] = tiposValidos.map((tipo) => {
    const inc = getInconsistencia(tipo);
    return {
      tipo,
      titulo: inc.titulo,
      descricaoSimples: inc.descricaoSimples,
      checklist: inc.checklist,
    };
  });

  return {
    resposta: parsed.resposta ?? textoResposta,
    pendencias,
    confianca: parsed.confianca ?? "baixa",
  };
}
