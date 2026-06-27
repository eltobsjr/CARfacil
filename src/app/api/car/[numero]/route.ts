import { NextRequest, NextResponse } from "next/server";
import { consultarImovel } from "@/services/car-portal";

export async function GET(
  _req: NextRequest,
  { params }: { params: { numero: string } }
) {
  const { numero } = params;

  if (!numero || numero.length < 5) {
    return NextResponse.json(
      { erro: "Número do CAR inválido." },
      { status: 400 }
    );
  }

  const imovel = await consultarImovel(numero);

  if (!imovel) {
    return NextResponse.json(
      { erro: "Imóvel não encontrado. Verifique o número do CAR." },
      { status: 404 }
    );
  }

  return NextResponse.json(imovel);
}
