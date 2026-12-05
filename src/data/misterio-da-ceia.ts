// Página de venda do Mistério da Ceia — O Presente Desaparecido (/misterio-da-ceia).
// Todo o texto mora aqui; a fonte é produtos/12-misterio-da-ceia/landing/copy.md
// no repositório produtos-nada-studio. Mudou lá, muda aqui.
//
// Números conferidos nos PDFs finais v2.0: 6 arquivos, 6 a 8 pessoas
// (1 anfitrião + 5 personagens + até 2 investigadores), 12+ sugerido,
// 3 rodadas, 9 pistas, A4 só frente, colorido ou preto e branco.
// Sem duração de partida: não foi medida.

// Link do checkout da Ticto (oferta OF2912510, R$ 37 à vista, sem taxa
// repassada ao comprador). Os botões completam com a UTM do anúncio no clique.
// Sem pixel nesta página: o Purchase é disparado pela Ticto no checkout.
export const CHECKOUT = "https://checkout.ticto.app/OF2912510";

export const JOGO = {
  nome: "Mistério da Ceia",
  nomeCompleto: "Mistério da Ceia — O Presente Desaparecido",
  preco: "R$ 37",
  rotuloPreco: "à vista, pagamento único. Pix ou cartão.",
  botao: "Quero preparar essa investigação",
  apoio: "Jogo digital em PDF para imprimir. Nenhum produto físico é enviado.",
  entrega: "O acesso aos arquivos chega no e-mail da compra assim que o pagamento é aprovado.",
};

export const DOBRA = {
  etiqueta: "Um jogo para a sua ceia",
  titulo: "Um presente sumiu. Quem escondeu?",
  descricao:
    "Transforme a ceia em uma investigação de faz de conta. Mistério da Ceia — O Presente Desaparecido traz personagens, pistas e uma revelação final em arquivos PDF para imprimir e jogar em casa.",
  requisitos: ["6 a 8 pessoas", "12+ sugerido", "3 rodadas", "9 pistas"],
};

export const PASSOS = [
  {
    titulo: "Receba os arquivos",
    texto: "Depois do pagamento, você entra na área de membros e baixa os seis PDFs, um por um ou todos num ZIP.",
  },
  {
    titulo: "Prepare as pistas",
    texto:
      "Quem vai conduzir imprime em A4 comum, só na frente da folha, colorido ou preto e branco. Recorta as pistas e separa por rodada. Envelopes de casa são opcionais.",
  },
  {
    titulo: "Reúna o grupo e comece",
    texto:
      "Cada jogador recebe a ficha do seu personagem. Em três rodadas, o anfitrião entrega as pistas, o grupo compara as versões e, no fim, cada um registra a sua acusação.",
  },
];

export const VIDEO = {
  titulo: "Veja como a brincadeira funciona",
  descricao:
    "Um minuto, com narração e legendas: os arquivos, a impressão, as rodadas e a ficha de acusação. Assistir é opcional.",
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
  quem: string;
  miniatura?: string;
};

// As miniaturas só existem para capas sem segredo. O 02 e o 05 aparecem só
// em texto, de propósito.
export const ARQUIVOS: Arquivo[] = [
  {
    numero: "01",
    nome: "Comece aqui",
    funcao: "Explica o jogo, a impressão e a preparação. 6 páginas.",
    quem: "Pode ser lido por todos",
    miniatura: "/misterio/capa.webp",
  },
  {
    numero: "02",
    nome: "Guia do anfitrião",
    funcao: "Ordem das rodadas, quando entregar cada pista e como conduzir. 5 páginas.",
    quem: "Só quem conduz",
  },
  {
    numero: "03",
    nome: "Personagens",
    funcao: "Cinco fichas, cada uma com a parte que se lê em voz alta e a parte que fica em segredo. 6 páginas.",
    quem: "Cada jogador lê só a sua",
    miniatura: "/misterio/miniatura-03.webp",
  },
  {
    numero: "04",
    nome: "Pistas e votação",
    funcao: "Nove pistas em três rodadas, linha do tempo e fichas de acusação. 13 páginas.",
    quem: "O anfitrião entrega aos poucos",
    miniatura: "/misterio/miniatura-04.webp",
  },
  {
    numero: "05",
    nome: "Solução",
    funcao: "A resposta, num arquivo separado, para abrir só no final. 3 páginas.",
    quem: "Só quem conduz",
  },
  {
    numero: "06",
    nome: "Impressão econômica",
    funcao: "Todo o jogo em preto e branco, dividido em blocos para separar antes de mostrar ao grupo. 34 páginas.",
    quem: "Alternativa de impressão",
    miniatura: "/misterio/miniatura-06.webp",
  },
];

export const PREPARO = {
  grupo: [
    "De 6 a 8 pessoas ao todo: 1 anfitrião, 5 personagens e até 2 investigadores.",
    "Idade sugerida: a partir de 12 anos.",
    "O anfitrião conduz a partida e conhece a solução antes de começar. Ele não disputa a resposta.",
    "Não precisa ter jogado jogo de mistério antes: o Comece aqui e o guia explicam cada passo.",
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
    "Todos os PDFs também num único ZIP",
    "Acesso na área de membros da Ticto",
    "Reembolso em até 7 dias pela Ticto",
  ],
};

export const PERGUNTAS = [
  {
    q: "Como eu recebo o jogo?",
    a: "Assim que o pagamento é aprovado, o acesso à área de membros chega no e-mail da compra. Lá estão os seis PDFs e o ZIP com todos eles. Pix e cartão costumam aprovar em instantes.",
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
    q: "Nunca jogamos nada parecido. Dá conta?",
    a: "Dá. O arquivo Comece aqui explica o jogo em três passos, e o guia do anfitrião diz o que fazer em cada rodada.",
  },
  {
    q: "Quanto tempo dura uma partida?",
    a: "Depende do grupo: de quanto se conversa entre uma rodada e outra. São três rodadas com três pistas cada, e a revelação no final.",
  },
  {
    q: "Tem versão para gastar menos tinta?",
    a: "Tem. O arquivo 06 traz o jogo inteiro em preto e branco, dividido em blocos para separar antes de mostrar ao grupo.",
  },
  {
    q: "Posso jogar de novo ou passar para outras famílias?",
    a: "Depois da partida, o mesmo grupo já sabe a solução, mas os arquivos podem ser usados com outro grupo. O uso é pessoal e doméstico: o kit não inclui licença de revenda, personalização ou evento comercial.",
  },
  {
    q: "E se eu não gostar?",
    a: "Pediu em até 7 dias da compra, a Ticto devolve o valor.",
  },
];

export const FECHO = {
  titulo: "Separe as pistas. Chame o grupo. Comece o mistério.",
};
