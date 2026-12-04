// Página de venda do Kit encomendas de Natal da confeiteira (/kit-confeiteira).
// Todo o texto mora aqui; a fonte é produtos/11-kit-confeiteira-natal/landing/copy.md
// no repositório produtos-nada-studio. Mudou lá, muda aqui.

// Link do checkout da Ticto, sem parâmetros: todos os botões de compra usam
// este link e completam com a UTM do anúncio no clique. Se ficar vazio, os
// botões levam para a oferta da própria página (#oferta).
// Sem pixel nesta página: o Purchase é disparado pela Ticto no checkout.
export const CHECKOUT = "https://checkout.ticto.app/ODEA1B20C";

export const KIT = {
  nome: "Kit encomendas de Natal",
  preco: "R$ 27",
  botao: "Quero o kit por R$ 27",
  entrega: "Produto 100% digital. Acesso na hora, na área de membros, assim que o pagamento é aprovado.",
};

export const DOBRA = {
  selo: "Natal 2026",
  gancho: "Seu panetone de R$ 50 te dá quanto de lucro?",
  titulo: "Cardápio de Natal pronto e o preço certo de cada encomenda.",
  sub: "Cardápio editável no Canva grátis e uma planilha que calcula custo, preço e lucro de panetone, chocotone, pavê e cesta. Pra você abrir as encomendas essa semana.",
};

// Amostra do cardápio desenhada em HTML (não é foto): mostra o tipo de página
// que a pessoa recebe. Preços de exemplo, com a conta da planilha.
export const AMOSTRA = {
  titulo: "Encomendas de Natal",
  prazo: "Pedidos até 18/12 · Entregas até 24/12",
  itens: [
    ["Panetone trufado 500 g", "R$ 53"],
    ["Chocotone 500 g", "R$ 48"],
    ["Pavê de Ninho com morango", "R$ 85"],
    ["Cesta de Natal pequena", "R$ 120"],
  ] as [string, string][],
  rodape: "[Seu nome] · [Seu WhatsApp]",
};

export const PASSOS = [
  { titulo: "Compra.", texto: "Pix ou cartão no checkout da Ticto." },
  { titulo: "Recebe.", texto: "O acesso chega no e-mail da compra assim que o pagamento é aprovado." },
  { titulo: "Abre as encomendas.", texto: "Troca os preços no Canva, manda no WhatsApp e no Instagram." },
];

type Grupo = { nome: string; itens: [string, string, string][] };

export const GRUPOS: Grupo[] = [
  {
    nome: "Divulgar",
    itens: [
      ["01", "Cardápio de Natal editável no Canva", "Versão pro WhatsApp e Instagram e versão pra imprimir, com foto, preço e prazo."],
      ["02", "Mensagens pra abrir as encomendas", "Textos prontos pro status, pros grupos e pra cliente antiga."],
    ],
  },
  {
    nome: "Cobrar certo",
    itens: [
      ["03", "Planilha de preço de Natal", "Panetone, chocotone, pavê, cesta e mais itens seus. Mostra o preço mínimo e o preço com lucro."],
      ["04", "Conta da cesta", "Soma os itens da cesta, a embalagem e o laço, e diz quanto cobrar."],
    ],
  },
  {
    nome: "Entregar no prazo",
    itens: [
      ["05", "Calendário de encomendas até 24/12", "Data limite de pedido, de produção e de entrega, pra não aceitar mais do que dá conta."],
    ],
  },
];

// A mesma conta da planilha 03: custo direto mais 15% de gás, luz e perda,
// dividido por (1 - margem). Na planilha a pessoa muda tudo.
export const CALCULADORA = {
  titulo: "Quanto cobrar no seu panetone?",
  texto: "É a conta da planilha do kit, funcionando aqui. Mude os números.",
  campos: [
    { id: "ingredientes", rotulo: "Ingredientes de uma unidade", padrao: 18, passo: 1, prefixo: "R$", sufixo: "" },
    { id: "embalagem", rotulo: "Embalagem, fita e etiqueta", padrao: 5, passo: 1, prefixo: "R$", sufixo: "" },
    { id: "margem", rotulo: "Quanto do preço é lucro", padrao: 50, passo: 5, prefixo: "", sufixo: "%" },
  ],
  extras: 0.15,
  nota: "Com 15% a mais pra gás, luz e perda. Na planilha do kit entram também a sua hora e a taxa da maquininha.",
} as const;

export const ORIGEM = {
  titulo: "Como o kit é feito.",
  texto: "Ainda não temos depoimento de quem comprou o kit, e não vamos inventar um. O que dá pra dizer é como ele é feito:",
  itens: [
    "A planilha faz a conta inteira: ingrediente, embalagem, gastos da cozinha e lucro. Nada de multiplicar o custo por três no chute.",
    "O cardápio é editável no Canva gratuito, pelo celular. Não precisa saber design.",
    "Os itens são os que mais saem no Natal: panetone, chocotone, pavê e cesta. Você troca e acrescenta os seus.",
  ],
};

export const OFERTA = {
  titulo: "Tudo por R$ 27.",
  inclui: [
    "Cardápio de Natal editável no Canva grátis",
    "Planilha de preço de Natal em Excel, que abre também no Google Planilhas",
    "Mensagens prontas e calendário de encomendas até 24/12",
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
    a: "Na hora. Assim que o pagamento é aprovado, o acesso à área de membros chega no e-mail que você usou na compra. Pix e cartão costumam aprovar em instantes.",
  },
  {
    q: "Preciso pagar o Canva?",
    a: "Não. O cardápio funciona no Canva gratuito, no celular ou no computador.",
  },
  {
    q: "Não entendo de planilha. Consigo usar?",
    a: "Consegue. Você preenche quanto gastou nos ingredientes e na embalagem, e ela mostra o preço. O resto já vem pronto.",
  },
  {
    q: "Serve pra outros doces além de panetone?",
    a: "Serve. Panetone, chocotone, pavê e cesta já vêm montados, e tem linha livre pros seus doces.",
  },
  {
    q: "Dá tempo de usar nesse Natal?",
    a: "Dá. O cardápio fica pronto em minutos, e o calendário do kit mostra até quando aceitar pedido pra entregar até 24/12.",
  },
  {
    q: "E depois do Natal?",
    a: "A planilha continua servindo pro ano todo: é só trocar os itens de Natal pelos doces do seu cardápio normal.",
  },
];

export const FECHO = {
  titulo: "Abre as encomendas com o preço certo.",
};
