// Página de venda do Kit Anti-Golpe da Família (/kit-anti-golpe).
// Todo o texto mora aqui. Material de proteção: ensina a reconhecer golpe e a
// agir depois, nunca a aplicar. Sem nome de série, emissora ou banco na copy.

// Link do checkout da Ticto, sem parâmetros. Vazio enquanto o produto não
// está cadastrado: os botões levam pra oferta da própria página (#oferta).
export const CHECKOUT = "";

export const KIT = {
  nome: "Kit Anti-Golpe da Família",
  preco: "R$ 27",
  valor: 27,
  botao: "Quero proteger a minha família",
  botaoCurto: "Quero o kit",
};

export const FAIXA = "Pagamento único • PDF para imprimir e compartilhar • Acesso na hora";

export const DOBRA = {
  selo: "Pra você e pra quem você ama",
  titulo: "O golpe chega primeiro em quem não sabe reconhecer.",
  destaque: "quem não sabe reconhecer",
  sub: "Os 10 golpes que mais pegam famílias no Brasil, como reconhecer cada um, o que configurar no celular e o que fazer nos primeiros 30 minutos se o pior acontecer.",
  checks: [
    "Cada golpe explicado em linguagem simples, com o sinal de alerta",
    "Configurações de 10 minutos para o WhatsApp, o banco e o celular",
    "Passo a passo dos primeiros 30 minutos depois de um golpe",
    "6 cartões grandes para imprimir e mandar pros pais e avós",
  ],
};

// Páginas reais do PDF.
export const PRINTS = {
  golpes: {
    src: "/kit-anti-golpe/golpes.webp",
    srcPequena: "/kit-anti-golpe/golpes-480.webp",
    largura: 960,
    altura: 1358,
    alt: "Página do kit com dois golpes: falsa central do banco e falso parente no WhatsApp, cada um com como funciona, sinal de alerta e o que fazer.",
  },
  primeiros30: {
    src: "/kit-anti-golpe/primeiros-30.webp",
    srcPequena: "/kit-anti-golpe/primeiros-30-480.webp",
    largura: 960,
    altura: 1358,
    alt: "Página Caiu num golpe? Os primeiros 30 minutos: sete passos em ordem, de parar a conversa a acompanhar o pedido de devolução no banco.",
  },
  cartoes: {
    src: "/kit-anti-golpe/cartoes.webp",
    srcPequena: "/kit-anti-golpe/cartoes-480.webp",
    largura: 960,
    altura: 1358,
    alt: "Folha com quatro cartões para recortar: o banco nunca pede a sua senha, pediram Pix com pressa, o código do WhatsApp é só seu e ninguém busca cartão em casa.",
  },
};

// Dados públicos, com a fonte ao lado.
export const NUMEROS = [
  { numero: "2,2 milhões", texto: "de boletins de ocorrência por golpe digital no Brasil em 2025", fonte: "Ministério da Justiça" },
  { numero: "81%", texto: "dos adultos brasileiros já foram alvo de tentativa de golpe", fonte: "Global Anti-Scam Alliance, 2026" },
];

export const DORES = {
  titulo: "Já aconteceu com alguém perto de você?",
  itens: [
    "Mensagem de um número novo com a foto do filho pedindo Pix urgente.",
    "Ligação da \"central do banco\" pedindo senha ou código.",
    "Pedido do código de 6 números que chegou por SMS.",
    "Link para pagar uma taxa de entrega que ninguém esperava.",
    "Promessa de lucro garantido num grupo de mensagens.",
    "Ninguém sabendo o que fazer depois que o dinheiro saiu.",
  ],
  virada: "O golpista conta com a pressa. O kit ensina a parar e confirmar.",
};

export const SOLUCAO = {
  selo: "Conheça",
  titulo: "Um kit pra ler junto com a família e deixar perto do telefone.",
  texto: "Linguagem simples, letra grande e o passo a passo do que fazer.",
  recursos: [
    { titulo: "Os 10 golpes mais comuns", texto: "Como funciona, o sinal de alerta e o que fazer em cada um." },
    { titulo: "Configurações de 10 minutos", texto: "Confirmação em duas etapas no WhatsApp, limite do Pix à noite e mais." },
    { titulo: "Os primeiros 30 minutos", texto: "O que fazer na ordem certa, incluindo o pedido de devolução do Pix ao banco." },
    { titulo: "Cartões para imprimir", texto: "Seis alertas em letra grande pra colar na geladeira ou mandar por foto." },
    { titulo: "Telefones da família", texto: "Uma folha pra deixar os números certos à mão na hora do susto." },
    { titulo: "Palavra secreta", texto: "Como combinar uma senha da família pra pedidos de dinheiro." },
  ],
};

export const PASSOS = [
  { titulo: "Compre", texto: "Pix ou cartão. O acesso chega no seu e-mail na hora." },
  { titulo: "Baixe", texto: "O PDF abre no celular e no computador, e dá pra imprimir." },
  { titulo: "Compartilhe", texto: "Leia com a família e mande os cartões pra quem precisa." },
];

export const BONUS = {
  selo: "Incluso no kit",
  titulo: "Cartões de alerta para imprimir",
  texto: "Seis cartões grandes, pra deixar perto do telefone dos pais e avós ou mandar como foto no grupo da família. Cada um traz o alerta e o que fazer.",
};

export const PARA_QUEM = [
  "Quem tem pais ou avós que usam WhatsApp e banco pelo celular",
  "Quem quer saber o que fazer se cair num golpe",
  "Famílias que querem combinar regras simples pra pedidos de dinheiro",
  "Quem quer um presente útil pra família neste fim de ano",
];

export const OFERTA = {
  titulo: "Tudo o que você leva hoje",
  inclui: [
    "Kit Anti-Golpe da Família em PDF (12 páginas)",
    "Os 10 golpes mais comuns, com sinal de alerta e o que fazer",
    "Configurações de 10 minutos para o celular e o banco",
    "Passo a passo dos primeiros 30 minutos depois de um golpe",
    "6 cartões de alerta e a folha de telefones da família",
    "Garantia de 7 dias",
  ],
  rotuloPreco: "Pagamento único. Pix ou cartão.",
  comparacao: "Um golpe de Pix custa muito mais que isso.",
};

export const GARANTIA = {
  titulo: "Risco zero: 7 dias de garantia",
  texto: "Comprou, leu e não gostou? Peça em até 7 dias e a Ticto devolve 100% do seu dinheiro. Sem pergunta, sem burocracia.",
};

export const PERGUNTAS = [
  {
    q: "Quando eu recebo?",
    a: "Na hora. Assim que o pagamento é aprovado, o acesso chega no e-mail que você usou na compra.",
  },
  {
    q: "Serve pra quem não entende de celular?",
    a: "Serve. O kit foi escrito em linguagem simples e os cartões têm letra grande. A ideia é você ler junto com quem quer proteger.",
  },
  {
    q: "O kit garante que eu recupere o dinheiro de um golpe?",
    a: "Não. Ele mostra o que fazer na ordem certa, como pedir ao banco a devolução do Pix. A devolução depende do banco e de haver saldo na conta de quem recebeu.",
  },
  {
    q: "Posso compartilhar com a família?",
    a: "Pode e deve. Os cartões foram feitos pra imprimir e mandar por foto para quem você quer proteger.",
  },
  {
    q: "As regras do Pix estão atualizadas?",
    a: "Sim. As orientações sobre o pedido de devolução do Pix foram conferidas em dezembro de 2026.",
  },
  {
    q: "Isso substitui o banco ou a polícia?",
    a: "Não. O kit é material de orientação. Em caso de golpe, fale com o seu banco e registre o boletim de ocorrência.",
  },
];

export const FECHO = {
  titulo: "Leva 20 minutos pra deixar a família mais protegida.",
  texto: "Leia o kit, faça as configurações e combine a palavra secreta ainda hoje.",
};
