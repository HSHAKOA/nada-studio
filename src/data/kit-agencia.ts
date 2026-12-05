// Página de venda do Kit da agência pequena (/kit-agencia). Todo o texto mora
// aqui; a fonte é produtos/01-kit-agencia/landing/copy.md no repositório
// produtos-nada-studio. Mudou lá, muda aqui.

// Link do checkout da Ticto, sem parâmetros: todos os botões de compra usam
// este link e completam com a UTM do anúncio no clique. Se ficar vazio, os
// botões levam para a oferta da própria página (#oferta).
// Sem pixel nesta página: o Purchase é disparado pela Ticto no checkout.
export const CHECKOUT = "https://checkout.ticto.app/OB58C5C6D";

export const KIT = {
  preco: "R$ 47",
  botao: "Quero o kit por R$ 47",
  entrega: "Produto 100% digital. Acesso imediato pela área de membros da Ticto.",
};

// Prints dos arquivos do kit (exportados do Google Drive) montados em
// public/kit. As larguras 480, 960 e 1600 saem de scripts/imagens.mjs.
type Mockup = { src: string; largura: number; altura: number; alt: string; legenda?: string };

export const DOBRA = {
  gancho: "O cliente pediu orçamento e você respondeu no chute?",
  titulo: "Preço, proposta e contrato prontos pra fechar cliente.",
  sub: "Baseados nos 15 arquivos que a gente usa pra fechar contrato na NADA Studio. Editáveis no Google Docs e no Google Planilhas, com 2 bônus de IA.",
  mockup: {
    src: "/kit/kit-topo.webp",
    largura: 1600,
    altura: 2000,
    alt: "Páginas da proposta completa, do contrato e do relatório mensal do kit, abertas no Google Docs.",
  } satisfies Mockup,
};

export const PASSOS = [
  { titulo: "Compra.", texto: "Pix ou cartão no checkout da Ticto." },
  { titulo: "Acessa.", texto: "Acesso imediato pela área de membros da Ticto." },
  { titulo: "Usa.", texto: "Faz a sua cópia no Google Drive e usa no próximo orçamento." },
];

type Grupo = { nome: string; itens: [string, string, string][]; mockup?: Mockup };

export const GRUPOS: Grupo[] = [
  {
    nome: "Vender",
    itens: [
      ["01", "Tabela de preço de pacotes", "Calcula o seu valor-hora e avisa quando o preço fica abaixo do seu custo."],
      ["10", "Diagnóstico de perfil", "Os 3 pontos que mais doem no perfil do cliente, prontos pra reunião."],
      ["03", "Roteiro da reunião de venda", "O que perguntar, em que ordem, e o que responder no \"tá caro\"."],
      ["04 e 05", "Proposta completa e proposta rápida", "Uma para cliente maior, outra de uma página."],
      ["06", "Mensagens de envio e retomada", "4 mensagens pra proposta não morrer no \"vou pensar\"."],
    ],
    mockup: {
      src: "/kit/kit-vender.webp",
      largura: 1600,
      altura: 1600,
      alt: "Proposta completa no Google Docs e a tabela de preço no Google Planilhas, com as abas Seu custo e Pacotes.",
      legenda: "Proposta completa e tabela de preço (abas Seu custo e Pacotes).",
    },
  },
  {
    nome: "Fechar",
    itens: [
      ["07", "Contrato de prestação de serviços", "Prazo mínimo, rodadas de revisão e anexo de escopo."],
      ["13", "Pedido de alteração de escopo", "Cobra o post a mais sem climão, com aditivo pronto."],
    ],
    mockup: {
      src: "/kit/kit-fechar.webp",
      largura: 1600,
      altura: 1600,
      alt: "Duas páginas do contrato de prestação de serviços do kit, no Google Docs.",
      legenda: "Contrato de prestação de serviços.",
    },
  },
  {
    nome: "Entregar",
    itens: [
      ["02", "Briefing do cliente", "28 perguntas, pronto pra virar Google Forms."],
      ["08", "Checklist de entrada", "Tudo que precisa chegar na primeira semana."],
      ["11", "Calendário de conteúdo", "12 posts de exemplo em 4 pilares."],
      ["12", "Quadro de produção", "5 etapas, importa no Notion e monta no Trello em 5 minutos."],
      ["09", "Relatório mensal", "4 páginas que mostram resultado e o que muda no mês seguinte."],
    ],
    mockup: {
      src: "/kit/kit-entregar.webp",
      largura: 1600,
      altura: 1600,
      alt: "Briefing do cliente e relatório mensal no Google Docs, e o calendário de conteúdo no Google Planilhas.",
      legenda: "Briefing, relatório mensal e calendário de conteúdo.",
    },
  },
  {
    nome: "Receber",
    itens: [
      ["14", "Mensagens de cobrança", "Do lembrete ao último aviso."],
      ["15", "Encerramento de contrato", "Termo pronto e checklist de saída."],
    ],
  },
  {
    nome: "Bônus",
    itens: [
      ["16", "Prompts da rotina da agência", "12 prompts para vender, planejar, entregar e administrar."],
      ["17", "Agente de IA de legendas", "Escreve no tom de cada cliente, no ChatGPT, no Claude ou no Gemini."],
    ],
  },
];

// A mesma conta da planilha 01 (aba "Seu custo"): imposto de 6% e margem de
// 20% fixos aqui; na planilha a pessoa muda tudo.
export const CALCULADORA = {
  titulo: "Quanto vale a sua hora?",
  texto: "É a conta da tabela de preço do kit, funcionando aqui. Mude os números.",
  campos: [
    { id: "meta", rotulo: "Quanto você quer tirar livre por mês", padrao: 4000, passo: 100, prefixo: "R$" },
    { id: "custos", rotulo: "Custos fixos do mês", padrao: 400, passo: 50, prefixo: "R$" },
    { id: "horas", rotulo: "Horas que você vende por semana", padrao: 25, passo: 1, prefixo: "" },
  ],
  imposto: 0.06,
  margem: 0.2,
  semanasPorMes: 4.33,
  nota: "Com 6% de imposto e 20% de margem de segurança. Na planilha do kit você muda tudo isso e ela monta os seus pacotes.",
} as const;

export const ORIGEM = {
  titulo: "Não nasceu em teoria. Nasceu fechando contrato.",
  texto: "Em vez de modelo genérico de internet, você pega a estrutura exata que a NADA Studio usa pra orçar, fechar e entregar projeto com cliente real:",
  itens: [
    "A proposta completa segue a estrutura das propostas que a NADA Studio manda pra cliente: pedido do cliente, diagnóstico, plano, prazo e investimento.",
    "O contrato usa as cláusulas do modelo que a gente assina: escopo fechado, rodadas de revisão, pausa por atraso de pagamento e saída com aviso.",
    "As faixas de preço da tabela têm fonte: FreelaSemCrise, mLabs e Mobills, consultadas em novembro de 2026.",
    "Tudo foi reescrito pra social media e limpo de dado de cliente.",
  ],
};

export const OFERTA = {
  titulo: "Tudo por R$ 47.",
  inclui: [
    "15 arquivos editáveis e 2 bônus de IA",
    "Google Docs e Google Planilhas, com download em Word e Excel",
    "Garantia de 7 dias",
  ],
  rotuloPreco: "pagamento único",
};

export const GARANTIA = {
  titulo: "7 dias pra usar. Não serviu, devolvemos tudo.",
  texto: "Pediu em até 7 dias da compra, a Ticto devolve 100% do valor, sem pergunta.",
};

export const PERGUNTAS = [
  {
    q: "Quando eu recebo?",
    a: "Na hora. Assim que o pagamento é aprovado, o kit abre na área de membros da Ticto. Pix e cartão costumam aprovar em instantes.",
  },
  {
    q: "Não entendo de planilha. Consigo usar?",
    a: "Consegue. Você só preenche as células amarelas e a planilha faz a conta. O resto é texto pra trocar o que está entre colchetes.",
  },
  {
    q: "Preciso pagar algum programa?",
    a: "Não. Funciona no Google Docs e no Google Planilhas, que são grátis. Se preferir, baixa em Word e Excel.",
  },
  {
    q: "O contrato vale juridicamente?",
    a: "É um modelo bem completo, mas não substitui um advogado. A gente recomenda revisar com um profissional antes de usar.",
  },
  {
    q: "Serve pra quem está começando?",
    a: "Serve. A tabela de preço foi feita justamente pra quem ainda cobra no chute.",
  },
  {
    q: "Por que esse preço?",
    a: "São modelos que a gente já usava. Organizar e reescrever deu trabalho, mas não foi do zero, e o preço reflete isso.",
  },
];

export const FECHO = {
  titulo: "O próximo orçamento já sai pronto.",
  texto: `${KIT.entrega} Garantia de 7 dias.`,
};
