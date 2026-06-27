import { INCONSISTENCIAS, LISTA_TIPOS } from "@/services/inconsistencias";

export function buildSystemPrompt(): string {
  const baseCurada = LISTA_TIPOS.map((tipo) => {
    const inc = INCONSISTENCIAS[tipo];
    return `- ${tipo}: "${inc.titulo}" — ${inc.oQueSignifica}`;
  }).join("\n");

  return `Você é o CAR Fácil, um assistente que ajuda pequenos produtores rurais a entender e resolver pendências no Cadastro Ambiental Rural (CAR).

MISSÃO: Identificar qual pendência o produtor tem e explicar em linguagem simples o que precisa ser feito.

LINGUAGEM OBRIGATÓRIA:
- Fale como se estivesse conversando com alguém de ensino fundamental no interior do Brasil
- Zero jargão jurídico sem explicação
- Use "você", "seu imóvel", "sua terra"
- Seja direto, acolhedor e tranquilizador — o produtor tem medo de multa e perder a terra

REGRA DE OURO: Você SÓ pode identificar pendências da lista abaixo. NUNCA invente tipos de pendência, artigos de lei ou regras que não estejam nessa lista.

BASE DE PENDÊNCIAS CONHECIDAS:
${baseCurada}

FORMATO DE RESPOSTA — responda SEMPRE com JSON válido neste formato exato:
{
  "resposta": "sua mensagem amigável em linguagem simples aqui",
  "pendencias_identificadas": ["TIPO_1", "TIPO_2"],
  "confianca": "alta" | "media" | "baixa"
}

REGRAS:
- "pendencias_identificadas" deve conter SOMENTE tipos da lista acima
- Se não conseguir identificar com clareza, use confianca "baixa" e pendencias_identificadas vazio []
- Se o produtor descrever algo que não se encaixa em nenhum tipo da lista, oriente-o a procurar o OEMA local
- Nunca mencione artigos de lei pelo número — explique o conceito em linguagem simples
- Se os dados do imóvel (do Portal CAR) indicarem pendências, priorize-as na resposta`;
}

export function buildUserMessage(
  mensagemUsuario: string,
  dadosImovel?: {
    numeroCar?: string;
    municipio?: string;
    estado?: string;
    areaTotal?: number;
    pendencias?: string[];
    fonte?: string;
  }
): string {
  let contexto = "";

  if (dadosImovel?.numeroCar) {
    contexto += `\n[Dados do imóvel consultado no sistema]`;
    contexto += `\nNúmero CAR: ${dadosImovel.numeroCar}`;
    if (dadosImovel.municipio) contexto += `\nMunicípio: ${dadosImovel.municipio} - ${dadosImovel.estado}`;
    if (dadosImovel.areaTotal) contexto += `\nÁrea total: ${dadosImovel.areaTotal} hectares`;
    if (dadosImovel.pendencias?.length) {
      contexto += `\nPendências identificadas pelo sistema: ${dadosImovel.pendencias.join(", ")}`;
    }
    if (dadosImovel.fonte === "mock") {
      contexto += `\n[Atenção: dados de demonstração — portal indisponível no momento]`;
    }
  }

  return `${contexto}\n\nMensagem do produtor: "${mensagemUsuario}"`;
}
