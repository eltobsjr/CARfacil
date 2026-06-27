import { NextRequest, NextResponse } from "next/server";
import { identificarPendencias } from "@/services/ai";
import { consultarImovel } from "@/services/car-portal";

const SUPABASE_READY =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_URL !== "PREENCHER";

async function persistirMensagem(
  sessionId: string,
  role: "user" | "assistant",
  content: string
) {
  if (!SUPABASE_READY) return;
  const { createServiceClient } = await import("@/lib/supabase");
  const supabase = createServiceClient();
  await supabase.from("messages").insert({ session_id: sessionId, role, content });
}

async function persistirPendencias(
  sessionId: string,
  pendencias: { tipo: string; descricao: string }[]
) {
  if (!SUPABASE_READY || pendencias.length === 0) return;
  const { createServiceClient } = await import("@/lib/supabase");
  const supabase = createServiceClient();

  for (const p of pendencias) {
    const { data: pendencia } = await supabase
      .from("pendencias")
      .insert({ session_id: sessionId, tipo: p.tipo, descricao: p.descricao })
      .select()
      .single();

    if (!pendencia) continue;
  }
}

async function garantirSessao(sessionId: string, numeroCar?: string) {
  if (!SUPABASE_READY) return;
  const { createServiceClient } = await import("@/lib/supabase");
  const supabase = createServiceClient();

  const { data } = await supabase
    .from("sessions")
    .select("id")
    .eq("id", sessionId)
    .single();

  if (!data) {
    await supabase
      .from("sessions")
      .insert({ id: sessionId, numero_car: numeroCar ?? null });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sessionId, message, numeroCar } = body as {
      sessionId: string;
      message: string;
      numeroCar?: string;
    };

    if (!sessionId || !message) {
      return NextResponse.json(
        { erro: "sessionId e message são obrigatórios." },
        { status: 400 }
      );
    }

    await garantirSessao(sessionId, numeroCar);
    await persistirMensagem(sessionId, "user", message);

    const dadosImovel = numeroCar
      ? (await consultarImovel(numeroCar)) ?? undefined
      : undefined;

    const resultado = await identificarPendencias(message, dadosImovel ?? undefined);

    await persistirMensagem(sessionId, "assistant", resultado.resposta);
    await persistirPendencias(
      sessionId,
      resultado.pendencias.map((p) => ({
        tipo: p.tipo,
        descricao: p.descricaoSimples,
      }))
    );

    return NextResponse.json({
      resposta: resultado.resposta,
      pendencias: resultado.pendencias,
      confianca: resultado.confianca,
      dadosImovel: dadosImovel ?? null,
    });
  } catch (err) {
    console.error("Erro no /api/chat:", err);
    return NextResponse.json(
      { erro: "Erro interno. Tente novamente." },
      { status: 500 }
    );
  }
}
