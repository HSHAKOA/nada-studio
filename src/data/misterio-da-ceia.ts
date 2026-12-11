// Página de venda do Mistério da Ceia: O Presente Desaparecido (/misterio-da-ceia).
// Todo o texto mora aqui; a fonte é produtos/12-misterio-da-ceia/landing/copy.md
// no repositório produtos-nada-studio. Mudou lá, muda aqui.
//
// Números conferidos nos PDFs finais v2.0: 6 arquivos, 6 a 8 pessoas
// (1 anfitrião + 5 personagens + até 2 investigadores), 12+ sugerido,
// 3 rodadas, 9 pistas, A4 só frente, colorido ou preto e branco.
// Sem duração de partida: não foi medida.

// Link do checkout da Ticto (oferta OF2912510, R$ 37 à vista, sem taxa
// repassada ao comprador). Os botões completam com a UTM do anúncio no clique.
// Pixel: PageView e ViewContent saem desta página (components/venda/MetaPixel); InitiateCheckout e Purchase saem da Ticto, no checkout.
export const CHECKOUT = "https://checkout.ticto.app/OF2912510";

export const JOGO = {
  nome: "Mistério da Ceia",
  nomeCompleto: "Mistério da Ceia: O Presente Desaparecido",
  preco: "R$ 37",
  precoDe: "R$ 57",
  rotuloPreco: "pagamento único, no Pix ou no cartão",
  botao: "Quero o Mistério da Ceia",
  botaoCurto: "Quero o jogo",
  apoio: "Chega no seu e-mail na hora: imprime em casa e joga na ceia.",
  entrega: "O acesso aos arquivos chega no e-mail da compra assim que o pagamento é aprovado.",
};

export const DOBRA = {
  etiqueta: "Um jogo para a sua ceia",
  titulo: "Um presente sumiu. Quem escondeu?",
  descricao:
    "Um jogo de investigação para a ceia. Uma pessoa conduz, cinco viram personagens e, no fim, todo mundo descobre quem foi.",
  requisitos: ["PDF para imprimir", "6 a 8 pessoas", "1 pessoa conduz", "12+ sugerido"],
};

export const PASSOS = [
  {
    titulo: "Baixe os arquivos",
    texto: "Depois do pagamento, você entra na área de membros e baixa os seis PDFs, um por um ou todos num ZIP.",
  },
  {
    titulo: "Imprima e separe",
    texto:
      "Quem vai conduzir imprime em A4 comum, só na frente da folha, colorido ou preto e branco. Depois recorta as pistas e separa por rodada. Envelope é opcional.",
  },
  {
    titulo: "Reúna o grupo",
    texto:
      "Cinco pessoas recebem uma ficha de personagem, até duas entram como investigadoras e o anfitrião conduz. São três rodadas de pistas. No fim, cada um entrega a sua acusação.",
  },
];

export const VIDEO = {
  titulo: "Veja como funciona",
  descricao:
    "Um minuto, com narração: os arquivos, a impressão, as rodadas e a ficha de acusação.",
  transcricao:
    "A narração explica o jogo, a preparação e o que vem no kit, sem contar a solução. O vídeo mostra, em ordem: o título “Um presente sumiu. Quem escondeu?”; a capa do kit e as cinco fichas de personagem; os passos baixar, imprimir e separar; o anfitrião que conduz e conhece a solução, com o grupo que investiga; as rodadas de pistas, a comparação de versões e a ficha de acusação; e a lista dos seis arquivos.",
};

// Prévias reais, exportadas dos PDFs finais e conferidas uma a uma: nenhuma
// mostra a solução, a parte secreta de ficha ou o guia do anfitrião.
export const PREVIAS = [
  {
    src: "/misterio/capa.webp",
    largura: 900,
    altura: 1274,
    alt: "Capa do arquivo 01, Comece aqui: Mistério da Ceia, O Presente Desaparecido, com 6 a 8 pessoas, 12+ sugerido, 3 rodadas e 9 pistas.",
    legenda: "Capa do Comece aqui",
  },
  {
    src: "/misterio/personagem-aline-publica.webp",
    largura: 900,
    altura: 598,
    alt: "Parte pública da ficha da personagem Aline, quem organiza tudo, com a fala que ela lê em voz alta para o grupo.",
    legenda: "Parte pública de uma ficha de personagem",
  },
  {
    src: "/misterio/rodada1.webp",
    largura: 900,
    altura: 624,
    alt: "Separador da Rodada 1, O que sumiu, com as pistas 01, 02 e 03.",
    legenda: "Separador da primeira rodada",
  },
  {
    src: "/misterio/ficha-acusacao.webp",
    largura: 900,
    altura: 624,
    alt: "Ficha de acusação em branco, com campos para nome do jogador, quem tirou a caixa, horário, onde guardou, motivo e as duas provas mais importantes.",
    legenda: "Ficha de acusação, em branco",
  },
];

type Arquivo = {
  numero: string;
  nome: string;
  funcao: string;
  paginas: string;
  quem: string;
  miniatura?: string;
};

// As miniaturas só existem para capas sem segredo. O 02 e o 05 aparecem só
// em texto, de propósito.
export const ARQUIVOS: Arquivo[] = [
  {
    numero: "01",
    nome: "Comece aqui",
    funcao: "Explica o jogo, a impressão e a preparação.",
    paginas: "6 páginas",
    quem: "Pode ser lido por todos",
    miniatura: "/misterio/capa.webp",
  },
  {
    numero: "02",
    nome: "Guia do anfitrião",
    funcao: "A ordem das rodadas, quando entregar cada pista e como conduzir a mesa.",
    paginas: "5 páginas",
    quem: "Só quem conduz",
  },
  {
    numero: "03",
    nome: "Personagens",
    funcao: "Cinco fichas. Cada uma tem uma parte que se lê em voz alta e outra que fica em segredo.",
    paginas: "6 páginas",
    quem: "Cada jogador lê só a sua",
    miniatura: "/misterio/miniatura-03.webp",
  },
  {
    numero: "04",
    nome: "Pistas e votação",
    funcao: "As nove pistas das três rodadas, a linha do tempo e as fichas de acusação.",
    paginas: "13 páginas",
    quem: "O anfitrião entrega aos poucos",
    miniatura: "/misterio/miniatura-04.webp",
  },
  {
    numero: "05",
    nome: "Solução",
    funcao: "Quem conduz lê antes da partida, para se preparar. O grupo só fica sabendo na revelação final.",
    paginas: "3 páginas",
    quem: "Só quem conduz",
  },
  {
    numero: "06",
    nome: "Impressão econômica",
    funcao: "O jogo inteiro em preto e branco, dividido em blocos para separar antes de mostrar ao grupo.",
    paginas: "34 páginas",
    quem: "Alternativa de impressão",
    miniatura: "/misterio/miniatura-06.webp",
  },
];

export const PREPARO = {
  grupo: [
    "De 6 a 8 pessoas ao todo: 1 anfitrião, 5 personagens e até 2 investigadores.",
    "Idade sugerida: a partir de 12 anos.",
    "O anfitrião conduz a partida e conhece a solução antes de começar, por isso não disputa a resposta.",
    "Ninguém precisa ter jogado nada parecido. O Comece aqui e o guia explicam cada passo.",
  ],
  material: [
    "Impressora com papel A4 comum, só a frente da folha.",
    "Colorido ou preto e branco. Para gastar menos tinta, use o arquivo 06.",
    "Tesoura e canetas.",
    "Envelopes de casa, se quiser separar as pistas por rodada. São opcionais.",
  ],
};

export const OFERTA = {
  titulo: "O jogo completo por R$ 37.",
  inclui: [
    "Seis arquivos PDF: Comece aqui, Guia do anfitrião, Personagens, Pistas e votação, Solução e Impressão econômica",
    "Os seis PDFs também num único ZIP",
    "Acesso na hora, no e-mail da compra",
    "Garantia de 7 dias",
  ],
};

export const PERGUNTAS = [
  {
    q: "Como eu recebo o jogo?",
    a: "Assim que o pagamento é aprovado, o acesso à área de membros chega no e-mail da compra. Lá estão os seis PDFs e o ZIP com todos eles.",
  },
  {
    q: "Chega alguma coisa pelo correio?",
    a: "Não. É um jogo digital em PDF para imprimir. Não vem caixa, presente, cadeado nem aplicativo.",
  },
  {
    q: "Preciso imprimir?",
    a: "Sim. As fichas, as pistas e as fichas de acusação são feitas para papel. Basta A4 comum, só a frente da folha, colorido ou preto e branco.",
  },
  {
    q: "Quantas pessoas jogam?",
    a: "De 6 a 8 ao todo: 1 anfitrião, 5 personagens e até 2 investigadores. A idade sugerida é a partir de 12 anos.",
  },
  {
    q: "Quem conduz o jogo?",
    a: "Uma pessoa do grupo faz o papel de anfitrião. Ela lê o guia e a solução antes, prepara as pistas e entrega cada rodada na hora certa. Por isso não disputa a resposta.",
  },
  {
    q: "Dá para jogar sem experiência?",
    a: "Dá. O Comece aqui explica o jogo em três passos, e o guia do anfitrião diz o que fazer em cada rodada.",
  },
  {
    q: "Quanto tempo dura uma partida?",
    a: "Depende de quanto o grupo conversa entre uma rodada e outra. São três rodadas com três pistas cada, e a revelação no final.",
  },
  {
    q: "Tem versão para gastar menos tinta?",
    a: "Tem. O arquivo 06 traz o jogo inteiro em preto e branco, dividido em blocos para separar antes de mostrar ao grupo.",
  },
  {
    q: "Posso jogar de novo ou passar para outras famílias?",
    a: "Quem já jogou sabe a solução, mas os arquivos servem para outro grupo. O uso é pessoal e doméstico: o kit não inclui licença de revenda, personalização ou evento comercial.",
  },
  {
    q: "E se eu não gostar?",
    a: "Pediu em até 7 dias da compra, a Ticto devolve o valor.",
  },
];

export const FECHO = {
  titulo: "Na sua ceia, alguém sabe onde está o presente.",
};
