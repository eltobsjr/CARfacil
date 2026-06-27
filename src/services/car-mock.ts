export interface DadosImovelCAR {
  numeroCar: string;
  municipio: string;
  estado: string;
  areaTotal: number;
  bioma: string;
  situacao: "Ativo" | "Pendente de Análise" | "Suspenso" | "Cancelado";
  pendencias: string[];
  fonte: "portal" | "mock";
}

const IMOVEIS_MOCK: Record<string, DadosImovelCAR> = {
  // Casos originais
  "PA-1234567-ABCD": {
    numeroCar: "PA-1234567-ABCD",
    municipio: "Santarém",
    estado: "PA",
    areaTotal: 150.5,
    bioma: "Amazônia",
    situacao: "Pendente de Análise",
    pendencias: ["RESERVA_LEGAL_INSUFICIENTE", "APP_NAO_DECLARADA"],
    fonte: "mock",
  },
  "MT-7654321-EFGH": {
    numeroCar: "MT-7654321-EFGH",
    municipio: "Sinop",
    estado: "MT",
    areaTotal: 320.0,
    bioma: "Amazônia",
    situacao: "Pendente de Análise",
    pendencias: ["SEM_GEORREFERENCIAMENTO"],
    fonte: "mock",
  },
  "MG-1111111-IJKL": {
    numeroCar: "MG-1111111-IJKL",
    municipio: "Uberlândia",
    estado: "MG",
    areaTotal: 48.3,
    bioma: "Cerrado",
    situacao: "Pendente de Análise",
    pendencias: ["AREA_NAO_BATE", "DOCUMENTO_PROPRIEDADE_INVALIDO"],
    fonte: "mock",
  },
  "BA-2222222-MNOP": {
    numeroCar: "BA-2222222-MNOP",
    municipio: "Feira de Santana",
    estado: "BA",
    areaTotal: 95.0,
    bioma: "Caatinga",
    situacao: "Suspenso",
    pendencias: ["RETIFICACAO_PENDENTE"],
    fonte: "mock",
  },
  "RS-3333333-QRST": {
    numeroCar: "RS-3333333-QRST",
    municipio: "Passo Fundo",
    estado: "RS",
    areaTotal: 72.8,
    bioma: "Mata Atlântica",
    situacao: "Pendente de Análise",
    pendencias: ["SOBREPOSICAO_AREA", "VEGETACAO_NATIVA_NAO_DECLARADA"],
    fonte: "mock",
  },

  // Casos com os novos tipos de pendência
  "AM-4444444-UVWX": {
    numeroCar: "AM-4444444-UVWX",
    municipio: "Lábrea",
    estado: "AM",
    areaTotal: 210.0,
    bioma: "Amazônia",
    situacao: "Suspenso",
    pendencias: ["SOBREPOSICAO_TERRA_INDIGENA"],
    fonte: "mock",
  },
  "MS-5555555-YZAB": {
    numeroCar: "MS-5555555-YZAB",
    municipio: "Corumbá",
    estado: "MS",
    areaTotal: 430.0,
    bioma: "Pantanal",
    situacao: "Pendente de Análise",
    pendencias: ["SOBREPOSICAO_UNIDADE_CONSERVACAO", "AREA_USO_RESTRITO_NAO_DECLARADA"],
    fonte: "mock",
  },
  "GO-6666666-CDEF": {
    numeroCar: "GO-6666666-CDEF",
    municipio: "Rio Verde",
    estado: "GO",
    areaTotal: 85.5,
    bioma: "Cerrado",
    situacao: "Pendente de Análise",
    pendencias: ["DUPLICIDADE_DE_CADASTRO"],
    fonte: "mock",
  },
  "SP-7777777-GHIJ": {
    numeroCar: "SP-7777777-GHIJ",
    municipio: "Ribeirão Preto",
    estado: "SP",
    areaTotal: 38.2,
    bioma: "Mata Atlântica",
    situacao: "Pendente de Análise",
    pendencias: ["SERVIDAO_ADMINISTRATIVA_NAO_DECLARADA", "DADO_PESSOAL_INVALIDO"],
    fonte: "mock",
  },
  "MT-8888888-KLMN": {
    numeroCar: "MT-8888888-KLMN",
    municipio: "Sorriso",
    estado: "MT",
    areaTotal: 560.0,
    bioma: "Cerrado",
    situacao: "Suspenso",
    pendencias: ["PROGRAMA_REGULARIZACAO_AMBIENTAL_PENDENTE", "RESERVA_LEGAL_INSUFICIENTE"],
    fonte: "mock",
  },
};

export function consultarMock(numeroCar: string): DadosImovelCAR | null {
  const normalizado = numeroCar.trim().toUpperCase();
  return IMOVEIS_MOCK[normalizado] ?? null;
}

export function listarImoveisMock(): DadosImovelCAR[] {
  return Object.values(IMOVEIS_MOCK);
}
