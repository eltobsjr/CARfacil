import { consultarMock, DadosImovelCAR } from "@/services/car-mock";

const BASE_URL = process.env.CAR_PORTAL_BASE_URL ?? "";
const USE_MOCK = process.env.USE_CAR_MOCK === "true";

export async function consultarImovel(
  numeroCar: string
): Promise<DadosImovelCAR | null> {
  if (USE_MOCK || !BASE_URL) {
    return consultarMock(numeroCar);
  }

  try {
    const url = `${BASE_URL}/imoveis/${encodeURIComponent(numeroCar)}`;
    const res = await fetch(url, {
      next: { revalidate: 300 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      console.warn(`Portal CAR retornou ${res.status} para ${numeroCar} — usando mock`);
      return consultarMock(numeroCar);
    }

    const data = await res.json();

    return {
      numeroCar: data.numero_car ?? numeroCar,
      municipio: data.municipio ?? "",
      estado: data.estado ?? "",
      areaTotal: data.area_total_ha ?? 0,
      bioma: data.bioma ?? "Não informado",
      situacao: data.situacao ?? "Pendente de Análise",
      pendencias: data.pendencias ?? [],
      fonte: "portal",
    };
  } catch (err) {
    console.warn("Erro ao consultar Portal CAR — usando mock:", err);
    return consultarMock(numeroCar);
  }
}
