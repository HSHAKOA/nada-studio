// Página de venda do Kit Anti-Golpe da Família (/kit-anti-golpe).
// Todo o texto mora aqui. Material de proteção: ensina a reconhecer golpe e a
// agir depois, nunca a aplicar. Sem nome de série, emissora ou banco na copy.
// Números só com fonte pública ao lado. Sem depoimento, contador ou escassez.

// Link do checkout da Ticto, sem parâmetros. Vazio enquanto o produto não
// está cadastrado: os botões levam pra oferta da própria página (#oferta).
export const CHECKOUT = "";

export const KIT = {
  nome: "Kit Anti-Golpe da Família",
  preco: "R$ 27",
  valor: 27,
  botao: "Quero o kit por R$ 27",
  botaoCurto: "Quero o kit",
};

export const HERO = {
  selo: "Kit para imprimir e ler com a família",
  titulo: "O golpe chega pelo celular de quem você ama.",
  destaque: "de quem você ama",
  sub: "Os 10 golpes que mais pegam famílias no Brasil, o sinal de alerta de cada um e o que fazer nos primeiros 30 minutos. Em linguagem simples e letra grande, pra você ler junto com seus pais e avós.",
  confianca: ["Pix ou cartão", "Acesso na hora", "7 dias de garantia"],
};

// Páginas reais do PDF.
export const PRINTS = {
  capa: { src: "/kit-anti-golpe/capa.webp", srcPequena: "/kit-anti-golpe/capa-480.webp", largura: 960, altura: 1358, alt: "Capa do Kit Anti-Golpe da Família." },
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

// 5. Situações de risco: mensagens no formato em que chegam.
export const RISCOS = {
  titulo: "Alguma dessas já chegou aí?",
  sub: "Cada uma parece normal. Todas são o começo de um golpe comum no Brasil.",
  itens: [
    { canal: "WhatsApp", texto: "Oi mãe, troquei de número. Me faz um Pix urgente?" },
    { canal: "Ligação", texto: "Aqui é da central do seu banco. Detectamos uma compra suspeita." },
    { canal: "SMS", texto: "Sua encomenda está retida. Pague a taxa de R$ 4,90 neste link." },
    { canal: "WhatsApp", texto: "Me passa o código de 6 números que chegou aí? É da promoção." },
    { canal: "Grupo", texto: "Invista R$ 200 hoje e receba R$ 1.000 em 7 dias. Vagas limitadas." },
    { canal: "Ligação", texto: "Um funcionário do banco vai buscar o seu cartão clonado." },
  ],
};

// 6. O problema. Números com fonte pública.
export const PROBLEMA = {
  titulo: "O golpe não depende de descuido. Depende de pressa.",
  texto: [
    "O golpista usa a foto de alguém da família, o nome do banco ou a urgência de uma entrega. A mensagem chega no meio do dia, pede uma coisa pequena e não dá tempo de pensar.",
    "E os golpes mudam: o que era um SMS mal escrito hoje é uma conversa com a foto do seu filho, um site igual ao da loja ou uma ligação com música de espera.",
  ],
  numeros: [
    { numero: "2,2 milhões", texto: "de boletins de ocorrência por estelionato digital no Brasil em 2025", fonte: "Ministério da Justiça e Segurança Pública" },
    { numero: "81%", texto: "dos adultos brasileiros entrevistados já foram alvo de tentativa de golpe", fonte: "Global Anti-Scam Alliance, 2026" },
  ],
  virada: "Quem conhece o sinal de alerta tem tempo de parar e confirmar. É isso que o kit ensina.",
};

// 7. Solução.
export const SOLUCAO = {
  selo: "A solução",
  titulo: "Um kit pra ler junto e deixar perto do telefone.",
  texto: "12 páginas em PDF, escritas pra quem não entende de tecnologia. Cada golpe tem três partes: como funciona, o sinal de alerta e o que fazer.",
};

// 8. Como funciona.
export const PASSOS = [
  { titulo: "Compre", texto: "Pix ou cartão. O acesso chega no seu e-mail assim que o pagamento é aprovado." },
  { titulo: "Baixe e imprima", texto: "O PDF abre no celular e no computador. Os cartões saem em folha A4." },
  { titulo: "Leia junto", texto: "Em 20 minutos dá pra ler os golpes, fazer as configurações e combinar a palavra secreta." },
];

// 9. Prévia real.
export const PREVIA = {
  titulo: "Veja por dentro",
  sub: "Páginas reais do kit, do jeito que você recebe.",
  legendas: ["Os 10 golpes, dois por página", "Os primeiros 30 minutos depois de um golpe", "Cartões de alerta para imprimir"],
};

// 10. Exemplos educativos: golpe ou seguro.
export const QUIZ = [
  {
    canal: "WhatsApp, número novo",
    mensagem: "Oi pai, é a Ju. Perdi o celular e tô com esse número. Consegue me mandar R$ 380 agora?",
    golpe: true,
    explicacao: "Número novo, pressa e pedido de dinheiro. Ligue no número antigo antes de qualquer Pix.",
  },
  {
    canal: "SMS",
    mensagem: "Seu código de verificação do WhatsApp é 482-913. Não compartilhe esse código.",
    golpe: false,
    explicacao: "A mensagem em si é segura. Vira golpe quando alguém liga ou escreve pedindo esse código.",
  },
  {
    canal: "Ligação",
    mensagem: "Senhora, para cancelar a compra suspeita, confirme a sua senha e o código que vou enviar.",
    golpe: true,
    explicacao: "Banco nenhum pede senha ou código por telefone. Desligue e ligue você mesmo para o banco.",
  },
  {
    canal: "E-mail",
    mensagem: "Sua conta de luz vence amanhã. Pague pelo boleto atualizado neste link.",
    golpe: true,
    explicacao: "Antes de pagar, confira o nome de quem recebe. Na dúvida, pegue a segunda via no site oficial.",
  },
];

// 11. Benefícios práticos.
export const BENEFICIOS = [
  { titulo: "Reconhecer antes de pagar", texto: "Os sinais de alerta dos 10 golpes mais comuns, explicados com exemplos do dia a dia." },
  { titulo: "Celular configurado em 10 minutos", texto: "Confirmação em duas etapas no WhatsApp, limite do Pix à noite e as outras proteções que já estão no seu celular." },
  { titulo: "Saber o que fazer se acontecer", texto: "Os 7 passos dos primeiros 30 minutos, incluindo o pedido de devolução do Pix ao banco." },
  { titulo: "Família alinhada", texto: "Uma palavra secreta combinada e uma folha com os telefones certos perto do telefone." },
  { titulo: "Lembrete na geladeira", texto: "Seis cartões em letra grande pra imprimir ou mandar por foto no grupo da família." },
  { titulo: "Linguagem de gente", texto: "Sem termo técnico. Feito pra ser lido em voz alta, junto com quem você quer proteger." },
];

// 12. Para quem.
export const PARA_QUEM = [
  "Quem tem pais ou avós que usam WhatsApp e banco pelo celular",
  "Quem já recebeu uma mensagem estranha e ficou na dúvida",
  "Famílias que querem combinar regras simples pra pedidos de dinheiro",
  "Quem quer um presente útil pra família neste fim de ano",
];

// 13. Preço x prejuízo, sem exagero.
export const COMPARACAO = {
  titulo: "Quanto custa um Pix feito com pressa?",
  texto: "Um único golpe pode levar de uma taxa de R$ 4,90 a todo o saldo da conta. E a devolução não é garantida: depende do banco e de ainda haver dinheiro na conta de quem recebeu.",
  kit: "O kit custa R$ 27, uma vez, e serve pra família inteira.",
};

// 14 e 15. Oferta e ancoragem pelo conteúdo, não por preço "de".
export const OFERTA = {
  titulo: "Tudo o que você leva hoje",
  inclui: [
    "Kit Anti-Golpe da Família em PDF, 12 páginas A4",
    "Os 10 golpes mais comuns, com sinal de alerta e o que fazer",
    "Configurações de 10 minutos para o celular e o banco",
    "Passo a passo dos primeiros 30 minutos depois de um golpe",
    "6 cartões de alerta e a folha de telefones da família",
    "Garantia de 7 dias",
  ],
  ancoragem: [
    { numero: "10", texto: "golpes explicados" },
    { numero: "7", texto: "passos para agir depois" },
    { numero: "6", texto: "cartões para imprimir" },
  ],
  porGolpe: "Menos de R$ 3 por golpe explicado.",
  rotuloPreco: "Pagamento único. Pix ou cartão.",
};

export const GARANTIA = {
  titulo: "7 dias de garantia",
  texto: "Comprou, leu e não gostou? Peça o reembolso em até 7 dias pela própria Ticto, a plataforma de pagamento, e recebe 100% do valor de volta.",
};

// 18. Objeções.
export const OBJECOES = [
  { q: "\"Meus pais quase não usam o celular.\"", a: "É justamente quem mais precisa. O kit foi escrito pra ser lido em voz alta, e os cartões ficam perto do telefone." },
  { q: "\"Eu já sei reconhecer golpe.\"", a: "Você talvez saiba. O kit é pra você explicar pra quem não sabe, com o passo a passo pronto." },
  { q: "\"É só um PDF?\"", a: "É um material pra imprimir e usar: golpes, configurações, um roteiro de emergência e cartões. O valor está em fazer, não em ler uma vez." },
  { q: "\"Isso não vai acontecer comigo.\"", a: "Ninguém espera. O golpista conta com isso, e com a pressa de quem quer ajudar alguém da família." },
];

// 19. Perguntas frequentes.
export const PERGUNTAS = [
  { q: "Quando eu recebo?", a: "Na hora. Assim que o pagamento é aprovado, o acesso à área de membros chega no e-mail que você usou na compra." },
  { q: "O kit garante que eu nunca caia num golpe?", a: "Não. Nenhum material garante isso. O kit mostra como reconhecer os golpes mais comuns e o que fazer na ordem certa, o que já tira muito espaço do golpista." },
  { q: "Ele garante que eu recupere o dinheiro de um golpe?", a: "Não. Ele mostra como pedir ao banco a devolução do Pix pelo mecanismo oficial. A devolução depende do banco e de haver saldo na conta de quem recebeu." },
  { q: "Posso compartilhar com a família?", a: "Pode e deve. Os cartões foram feitos pra imprimir e mandar por foto para quem você quer proteger." },
  { q: "Preciso imprimir?", a: "Não. Dá pra ler no celular. Mas os cartões funcionam melhor impressos, perto do telefone." },
  { q: "As informações estão atualizadas?", a: "Sim. As orientações sobre o pedido de devolução do Pix foram conferidas em dezembro de 2026." },
  { q: "Isso substitui o banco ou a polícia?", a: "Não. O kit é material de orientação. Em caso de golpe, fale com o seu banco e registre o boletim de ocorrência." },
];

export const FECHO = {
  titulo: "Leva 20 minutos pra deixar a família mais protegida.",
  texto: "Leia o kit, faça as configurações e combine a palavra secreta ainda hoje.",
};
