// Página de venda do Kit encomendas de Natal da confeiteira (/kit-confeiteira).
// Todo o texto mora aqui; a fonte é produtos/11-kit-confeiteira-natal/landing/copy.md
// no repositório produtos-nada-studio. Mudou lá, muda aqui.

// Link do checkout da Ticto, sem parâmetros: todos os botões de compra usam
// este link e completam com a UTM do anúncio no clique. Se ficar vazio, os
// botões levam para a oferta da própria página (#oferta).
// Pixel: PageView e ViewContent saem desta página (components/venda/MetaPixel); InitiateCheckout e Purchase saem da Ticto, no checkout.
export const CHECKOUT = "https://checkout.ticto.app/ODEA1B20C";

export const KIT = {
  nome: "Kit encomendas de Natal",
  preco: "R$ 27",
  precoDe: "R$ 47",
  botao: "Quero o kit por R$ 27",
  entrega: "Produto 100% digital. Acesso na hora, na área de membros, assim que o pagamento é aprovado.",
};

export const DOBRA = {
  selo: "Natal 2026",
  gancho: "Pedido de Natal no WhatsApp, no caderno e na cabeça?",
  titulo: "Suas encomendas de Natal organizadas e com o preço certo.",
  sub: "Uma planilha que anota cada pedido, o sinal no Pix e quanto falta receber, e calcula o preço de panetone, chocotone, pavê e cesta. Mais o cardápio de Natal pronto pra editar no Canva grátis.",
};

// Amostra do cardápio desenhada em HTML (não é foto): mostra o tipo de página
// que a pessoa recebe. Preços de exemplo, com a conta da planilha.
// Prints reais do que vem no kit: o cardápio A4 exportado do Canva e a aba
// Encomendas da planilha (com os pedidos de exemplo que já vêm nela).
export const PRINTS = {
  cardapio: {
    src: "/kit-confeiteira/cardapio-960.webp",
    srcPequena: "/kit-confeiteira/cardapio-480.webp",
    largura: 960,
    altura: 744,
    alt: "Topo do cardápio de Natal do kit: Encomendas de Natal, pedidos até 18/12, panetone trufado R$ 58, chocotone R$ 46, pavê de Ninho R$ 95.",
  },
  encomendas: {
    src: "/kit-confeiteira/encomendas-960.webp",
    srcPequena: "/kit-confeiteira/encomendas-480.webp",
    largura: 960,
    altura: 329,
    alt: "Aba Encomendas da planilha: faturamento, sinais recebidos, quanto falta receber e lucro, com uma linha por pedido.",
  },
  legenda: "Prints do kit: cardápio A4 e aba Encomendas da planilha.",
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
      ["05", "Controle de encomendas", "Uma linha por pedido: cliente, doce, data de entrega, sinal no Pix e quanto falta receber. O total do Natal se soma sozinho."],
      ["06", "Calendário de encomendas até 24/12", "Data limite de pedido, de produção e de entrega, pra não aceitar mais do que dá conta."],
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

export const OFERTA = {
  titulo: "Tudo por R$ 27.",
  inclui: [
    "Cardápio de Natal editável no Canva grátis",
    "Planilha de preço e controle de encomendas, em Excel e Google Planilhas",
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
  titulo: "Abre as encomendas organizada e com o preço certo.",
};
