export type TipoPendencia =
  | "RESERVA_LEGAL_INSUFICIENTE"
  | "APP_NAO_DECLARADA"
  | "SOBREPOSICAO_AREA"
  | "AREA_NAO_BATE"
  | "SEM_GEORREFERENCIAMENTO"
  | "DOCUMENTO_PROPRIEDADE_INVALIDO"
  | "VEGETACAO_NATIVA_NAO_DECLARADA"
  | "DADO_PESSOAL_INVALIDO"
  | "RETIFICACAO_PENDENTE"
  | "AREA_USO_RESTRITO_NAO_DECLARADA"
  | "SOBREPOSICAO_TERRA_INDIGENA"
  | "SOBREPOSICAO_UNIDADE_CONSERVACAO"
  | "DUPLICIDADE_DE_CADASTRO"
  | "SERVIDAO_ADMINISTRATIVA_NAO_DECLARADA"
  | "PROGRAMA_REGULARIZACAO_AMBIENTAL_PENDENTE";

export interface ChecklistPasso {
  ordem: number;
  descricao: string;
}

export interface Inconsistencia {
  tipo: TipoPendencia;
  titulo: string;
  descricaoSimples: string;
  oQueSignifica: string;
  checklist: ChecklistPasso[];
}

export const INCONSISTENCIAS: Record<TipoPendencia, Inconsistencia> = {
  RESERVA_LEGAL_INSUFICIENTE: {
    tipo: "RESERVA_LEGAL_INSUFICIENTE",
    titulo: "Reserva Legal menor do que o exigido",
    descricaoSimples:
      "A área de mata preservada no seu imóvel está menor do que a lei exige.",
    oQueSignifica:
      "Todo imóvel rural precisa guardar uma parte da terra com vegetação nativa — isso se chama Reserva Legal. No seu caso, a área declarada está abaixo do mínimo exigido pelo Código Florestal.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Calcule a área mínima de Reserva Legal do seu imóvel: no Cerrado e outras regiões fora da Amazônia, o mínimo é 20% da área total. Na Amazônia Legal, pode ser 80%.",
      },
      {
        ordem: 2,
        descricao:
          "Identifique uma área no seu imóvel com vegetação nativa que possa ser averbada como Reserva Legal.",
      },
      {
        ordem: 3,
        descricao:
          "Contrate um técnico habilitado (engenheiro florestal ou agrônomo) para fazer o levantamento e o shapefile da área.",
      },
      {
        ordem: 4,
        descricao:
          "Acesse o sistema CAR do seu estado e faça a retificação informando a área correta de Reserva Legal.",
      },
      {
        ordem: 5,
        descricao:
          "Aguarde a análise do órgão ambiental estadual (OEMA). Guarde o protocolo de retificação.",
      },
    ],
  },

  APP_NAO_DECLARADA: {
    tipo: "APP_NAO_DECLARADA",
    titulo: "Área de Proteção Permanente não declarada",
    descricaoSimples:
      "Tem área protegida no seu imóvel (como beira de rio ou topo de morro) que não foi informada no CAR.",
    oQueSignifica:
      "A Área de Proteção Permanente (APP) é a faixa de terra próxima de rios, lagos, nascentes, topos de morro e encostas íngremes que deve ser preservada por lei. Ela precisa estar identificada no mapa do seu imóvel no CAR.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Verifique se existe rio, córrego, nascente, lago ou área de morro íngreme dentro ou na borda do seu imóvel.",
      },
      {
        ordem: 2,
        descricao:
          "Para rios: a faixa protegida começa em 30 metros (rios com até 10m de largura) e vai até 500 metros dependendo do tamanho do rio.",
      },
      {
        ordem: 3,
        descricao:
          "Contrate um técnico habilitado para demarcar as APPs no mapa (shapefile) do imóvel.",
      },
      {
        ordem: 4,
        descricao:
          "Acesse o sistema CAR do seu estado, selecione 'Retificação' e insira as APPs identificadas no mapa.",
      },
    ],
  },

  SOBREPOSICAO_AREA: {
    tipo: "SOBREPOSICAO_AREA",
    titulo: "Área do imóvel sobrepõe outro imóvel",
    descricaoSimples:
      "O mapa do seu imóvel está se sobrepondo com o mapa do imóvel de outra pessoa no sistema.",
    oQueSignifica:
      "Quando dois imóveis cadastrados aparecem com limites que se cruzam no sistema, o CAR fica com pendência de sobreposição. Precisa ser resolvido para garantir seus direitos sobre a terra.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Verifique os documentos de posse ou propriedade do seu imóvel (escritura, título, CCIR) para confirmar os limites reais.",
      },
      {
        ordem: 2,
        descricao:
          "Converse com os vizinhos para entender se há acordo sobre os limites ou se há disputa.",
      },
      {
        ordem: 3,
        descricao:
          "Contrate um profissional credenciado no INCRA para fazer o georreferenciamento oficial dos limites do imóvel.",
      },
      {
        ordem: 4,
        descricao:
          "Com o shapefile correto em mãos, faça a retificação no sistema CAR do seu estado.",
      },
      {
        ordem: 5,
        descricao:
          "Se houver disputa de terra com vizinhos, procure o sindicato rural ou a Defensoria Pública antes de prosseguir.",
      },
    ],
  },

  AREA_NAO_BATE: {
    tipo: "AREA_NAO_BATE",
    titulo: "Área declarada diferente do documento",
    descricaoSimples:
      "O tamanho da área informada no CAR é diferente do que consta na escritura ou título do imóvel.",
    oQueSignifica:
      "A área total do imóvel cadastrada no CAR precisa bater com o que está no documento de propriedade ou posse. Uma diferença grande pode travar o processo de análise.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Pegue a escritura, título ou CCIR do imóvel e anote a área total que consta no documento.",
      },
      {
        ordem: 2,
        descricao:
          "Compare com a área que você informou no CAR. Se forem diferentes, veja qual é a correta.",
      },
      {
        ordem: 3,
        descricao:
          "Acesse o sistema CAR do seu estado, selecione 'Retificação' e corrija a área total para bater com o documento.",
      },
      {
        ordem: 4,
        descricao:
          "Anexe uma cópia do documento de propriedade na retificação como comprovante.",
      },
    ],
  },

  SEM_GEORREFERENCIAMENTO: {
    tipo: "SEM_GEORREFERENCIAMENTO",
    titulo: "Imóvel sem mapa georreferenciado",
    descricaoSimples:
      "O imóvel foi cadastrado sem um mapa preciso com coordenadas geográficas.",
    oQueSignifica:
      "O CAR exige que o imóvel tenha um mapa (shapefile) com as coordenadas geográficas do perímetro, das APPs e da Reserva Legal. Sem isso, o cadastro não pode ser validado.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Contrate um profissional habilitado (engenheiro agrônomo, florestal ou técnico em agrimensura) para fazer o levantamento de campo.",
      },
      {
        ordem: 2,
        descricao:
          "O profissional vai gerar o arquivo shapefile (.shp) com os limites, APPs e Reserva Legal do imóvel.",
      },
      {
        ordem: 3,
        descricao:
          "Acesse o sistema CAR do seu estado com o arquivo shapefile em mãos e faça a retificação.",
      },
    ],
  },

  DOCUMENTO_PROPRIEDADE_INVALIDO: {
    tipo: "DOCUMENTO_PROPRIEDADE_INVALIDO",
    titulo: "Documento de posse ou propriedade inválido",
    descricaoSimples:
      "O documento que comprova que você é dono ou possuidor do imóvel está irregular ou desatualizado.",
    oQueSignifica:
      "O CAR exige um documento que comprove a posse ou propriedade do imóvel. Pode ser escritura registrada, título de posse, CCIR ou declaração. Se o documento estiver errado, vencido ou não for aceito, o cadastro fica pendente.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Verifique qual documento você anexou no CAR: escritura, título do INCRA, CCIR ou outro.",
      },
      {
        ordem: 2,
        descricao:
          "Se for CCIR: verifique se está em dia no site do INCRA (incra.gov.br). Se estiver vencido, emita o novo.",
      },
      {
        ordem: 3,
        descricao:
          "Se for escritura: verifique se está registrada em cartório. Peça certidão atualizada no cartório de imóveis.",
      },
      {
        ordem: 4,
        descricao:
          "Com o documento correto e atualizado, faça a retificação no sistema CAR do seu estado e reenvie o arquivo.",
      },
    ],
  },

  VEGETACAO_NATIVA_NAO_DECLARADA: {
    tipo: "VEGETACAO_NATIVA_NAO_DECLARADA",
    titulo: "Vegetação nativa não identificada no mapa",
    descricaoSimples:
      "Tem mata ou vegetação nativa no imóvel que não foi marcada no mapa do CAR.",
    oQueSignifica:
      "Além das APPs e Reserva Legal, toda vegetação nativa remanescente no imóvel precisa ser identificada no mapa do CAR. Isso inclui capoeiras, cerrado, mata ciliar ou qualquer outra vegetação natural não cultivada.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Percorra seu imóvel e identifique áreas com vegetação natural que não são lavoura, pasto ou área construída.",
      },
      {
        ordem: 2,
        descricao:
          "Peça ao técnico que fizer o georreferenciamento para mapear essas áreas também.",
      },
      {
        ordem: 3,
        descricao:
          "Inclua as áreas de vegetação nativa no shapefile e faça a retificação no sistema CAR.",
      },
    ],
  },

  DADO_PESSOAL_INVALIDO: {
    tipo: "DADO_PESSOAL_INVALIDO",
    titulo: "Dados pessoais com problema",
    descricaoSimples: "O CPF ou outros dados do proprietário estão com alguma inconsistência no sistema.",
    oQueSignifica:
      "O CAR cruza os dados do proprietário com outros sistemas do governo. Se o CPF estiver irregular na Receita Federal ou os dados não baterem, o cadastro fica pendente.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Acesse o site da Receita Federal (gov.br/receitafederal) e verifique a situação do seu CPF.",
      },
      {
        ordem: 2,
        descricao:
          "Se o CPF estiver irregular, siga as instruções da Receita para regularizar (pode ser feito online ou em agência dos Correios).",
      },
      {
        ordem: 3,
        descricao:
          "Após regularizar o CPF, acesse o sistema CAR do seu estado e confirme que os dados pessoais estão corretos.",
      },
    ],
  },

  RETIFICACAO_PENDENTE: {
    tipo: "RETIFICACAO_PENDENTE",
    titulo: "Retificação solicitada há muito tempo sem resposta",
    descricaoSimples:
      "Você já pediu uma correção no CAR, mas ela está parada há mais de 90 dias sem resposta.",
    oQueSignifica:
      "Uma retificação foi aberta no sistema, mas o órgão ambiental estadual ainda não concluiu a análise. Isso pode ser por falta de documentos, demanda alta ou necessidade de acompanhamento.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Acesse o sistema CAR do seu estado com seu CPF e verifique o status da retificação aberta.",
      },
      {
        ordem: 2,
        descricao:
          "Veja se há alguma mensagem ou exigência pendente do órgão (pode estar esperando um documento seu).",
      },
      {
        ordem: 3,
        descricao:
          "Se não houver mensagem, entre em contato com o órgão ambiental estadual (OEMA) pelo telefone ou e-mail para saber o status.",
      },
      {
        ordem: 4,
        descricao:
          "Se precisar de ajuda para agilizar, procure o sindicato rural da sua região ou o escritório da Emater/extensão rural.",
      },
    ],
  },

  AREA_USO_RESTRITO_NAO_DECLARADA: {
    tipo: "AREA_USO_RESTRITO_NAO_DECLARADA",
    titulo: "Área de Uso Restrito não declarada",
    descricaoSimples:
      "Tem área de uso restrito no imóvel (como várzea ou pantanal) que não foi informada no CAR.",
    oQueSignifica:
      "Áreas de Uso Restrito (AUR) são terrenos úmidos como várzeas, pantanais e planícies inundáveis. Elas têm regras específicas de uso no Código Florestal e precisam ser identificadas no mapa do CAR.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Verifique se há áreas alagáveis, várzeas ou pantanais no seu imóvel, especialmente próximas a rios e baixadas.",
      },
      {
        ordem: 2,
        descricao:
          "Peça ao técnico que fizer o georreferenciamento para identificar e mapear essas áreas como Área de Uso Restrito.",
      },
      {
        ordem: 3,
        descricao:
          "Inclua as AURs no shapefile e faça a retificação no sistema CAR do seu estado.",
      },
    ],
  },

  SOBREPOSICAO_TERRA_INDIGENA: {
    tipo: "SOBREPOSICAO_TERRA_INDIGENA",
    titulo: "Imóvel sobrepõe Terra Indígena",
    descricaoSimples:
      "O mapa do seu imóvel está ocupando, no sistema, uma área que o governo reconhece como Terra Indígena.",
    oQueSignifica:
      "O sistema identificou que os limites do seu imóvel coincidem com uma Terra Indígena demarcada ou em processo de demarcação pela FUNAI. Esse tipo de sobreposição é mais complexo e exige análise cuidadosa antes de qualquer ação.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Não faça nenhuma alteração no imóvel ou no mapa sem orientação especializada. Esse caso exige atenção especial.",
      },
      {
        ordem: 2,
        descricao:
          "Verifique no site da FUNAI (funai.gov.br) se o seu imóvel está próximo ou dentro de alguma terra indígena identificada.",
      },
      {
        ordem: 3,
        descricao:
          "Reúna todos os documentos de posse ou propriedade do imóvel: escritura, CCIR, contratos de compra e venda.",
      },
      {
        ordem: 4,
        descricao:
          "Procure a Defensoria Pública Agrária ou um advogado especializado em direito fundiário antes de fazer qualquer retificação.",
      },
      {
        ordem: 5,
        descricao:
          "Entre em contato com o órgão ambiental estadual (OEMA) para entender o que está sendo exigido especificamente para o seu caso.",
      },
    ],
  },

  SOBREPOSICAO_UNIDADE_CONSERVACAO: {
    tipo: "SOBREPOSICAO_UNIDADE_CONSERVACAO",
    titulo: "Imóvel sobrepõe Unidade de Conservação",
    descricaoSimples:
      "O mapa do seu imóvel está ocupando, no sistema, uma área que é Parque, Reserva ou outra área de proteção ambiental federal ou estadual.",
    oQueSignifica:
      "O sistema identificou que os limites do imóvel coincidem com uma Unidade de Conservação (UC) — como parques nacionais, reservas biológicas, APAs ou florestas nacionais. A sobreposição não significa necessariamente que há irregularidade, mas precisa ser analisada.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Acesse o site do ICMBio (icmbio.gov.br) e pesquise se existe alguma UC próxima ao seu imóvel.",
      },
      {
        ordem: 2,
        descricao:
          "Verifique os documentos do seu imóvel para confirmar os limites originais da propriedade.",
      },
      {
        ordem: 3,
        descricao:
          "Entre em contato com a administração da UC identificada para entender qual é a situação.",
      },
      {
        ordem: 4,
        descricao:
          "Procure o órgão ambiental estadual (OEMA) com os documentos em mãos para receber orientação sobre os próximos passos.",
      },
      {
        ordem: 5,
        descricao:
          "Se necessário, contrate um advogado especializado em direito ambiental ou fundiário.",
      },
    ],
  },

  DUPLICIDADE_DE_CADASTRO: {
    tipo: "DUPLICIDADE_DE_CADASTRO",
    titulo: "Imóvel cadastrado mais de uma vez no sistema",
    descricaoSimples:
      "O sistema identificou que esse imóvel tem mais de um cadastro no CAR, o que gera conflito.",
    oQueSignifica:
      "Quando um imóvel aparece cadastrado mais de uma vez no sistema — geralmente por cadastros feitos em momentos diferentes ou por herdeiros — o sistema bloqueia a análise. É preciso cancelar o cadastro duplicado e manter apenas o correto.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Acesse o sistema CAR do seu estado com seu CPF e veja quantos cadastros aparecem para o seu imóvel.",
      },
      {
        ordem: 2,
        descricao:
          "Identifique qual cadastro está mais completo e correto (tem o mapa certo, os dados atualizados e os documentos corretos).",
      },
      {
        ordem: 3,
        descricao:
          "Solicite o cancelamento do cadastro duplicado (o incorreto) pelo sistema ou diretamente ao OEMA.",
      },
      {
        ordem: 4,
        descricao:
          "Se o imóvel passou por partilha de herança ou venda parcial, pode ser necessário fazer retificações para ajustar os limites de cada parte.",
      },
      {
        ordem: 5,
        descricao:
          "Após o cancelamento da duplicidade, acompanhe o status do cadastro correto no sistema.",
      },
    ],
  },

  SERVIDAO_ADMINISTRATIVA_NAO_DECLARADA: {
    tipo: "SERVIDAO_ADMINISTRATIVA_NAO_DECLARADA",
    titulo: "Servidão Administrativa não declarada",
    descricaoSimples:
      "Tem uma área no seu imóvel usada para passagem de linha de energia, estrada ou oleoduto que não foi informada no CAR.",
    oQueSignifica:
      "Servidão Administrativa é uma faixa de terra dentro do imóvel que foi cedida ao governo ou a uma empresa (como a elétrica ou uma estatal de petróleo) para passagem de linhas de transmissão, gasodutos, estradas ou outras obras públicas. Essa área precisa ser identificada no mapa do CAR.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Verifique se existe alguma linha de energia elétrica, torre de transmissão, gasoduto, oleoduto ou estrada pública passando pelo seu imóvel.",
      },
      {
        ordem: 2,
        descricao:
          "Procure documentos antigos do imóvel que possam mencionar a servidão — escritura, contratos ou decreto de desapropriação.",
      },
      {
        ordem: 3,
        descricao:
          "Peça ao técnico que fizer o georreferenciamento para identificar e mapear a faixa de servidão no shapefile.",
      },
      {
        ordem: 4,
        descricao:
          "Inclua a servidão no mapa e faça a retificação no sistema CAR do seu estado.",
      },
    ],
  },

  PROGRAMA_REGULARIZACAO_AMBIENTAL_PENDENTE: {
    tipo: "PROGRAMA_REGULARIZACAO_AMBIENTAL_PENDENTE",
    titulo: "Termo do PRA não assinado",
    descricaoSimples:
      "Seu imóvel precisa aderir ao Programa de Regularização Ambiental (PRA) para regularizar uma área que foi desmatada antes de 2008.",
    oQueSignifica:
      "O Código Florestal deu uma oportunidade para quem desmatou antes de julho de 2008 regularizar a situação sem multa, desde que assine um Termo de Compromisso e cumpra um plano de recuperação da vegetação. Sem assinar esse termo, o imóvel fica com pendência no CAR e o produtor não pode acessar crédito rural.",
    checklist: [
      {
        ordem: 1,
        descricao:
          "Confirme com o órgão ambiental estadual (OEMA) se o seu imóvel se enquadra no PRA — isso depende de o desmatamento ter ocorrido antes de 22 de julho de 2008.",
      },
      {
        ordem: 2,
        descricao:
          "Solicite a adesão ao PRA no sistema do seu estado. A maioria dos estados tem um portal específico para isso.",
      },
      {
        ordem: 3,
        descricao:
          "Assine o Termo de Compromisso com o OEMA, que define o cronograma de recuperação da vegetação.",
      },
      {
        ordem: 4,
        descricao:
          "Cumpra o plano de recuperação acordado no prazo estabelecido. Guarde todos os comprovantes.",
      },
      {
        ordem: 5,
        descricao:
          "Após cumprir o termo, solicite ao OEMA a atualização da situação do imóvel no CAR para 'Ativo com PRA cumprido'.",
      },
    ],
  },
};

export const LISTA_TIPOS = Object.keys(INCONSISTENCIAS) as TipoPendencia[];

export function getInconsistencia(tipo: TipoPendencia): Inconsistencia {
  return INCONSISTENCIAS[tipo];
}
