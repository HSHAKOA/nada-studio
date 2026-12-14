// Página de venda dos Kits de desenho de Natal (/kit-desenho-natal).
// Todo o texto mora aqui. A fonte do plano (kits, prompts das artes, anúncios
// e texto da Ticto) é produtos-novos/14-kits-desenho-natal/PLANO.md, na pasta
// do projeto. Mudou lá, muda aqui.

// Link do checkout da Ticto, sem parâmetros. Vazio enquanto o produto não
// está cadastrado: os botões levam pra oferta da própria página (#oferta).
export const CHECKOUT = "https://checkout.ticto.app/O52119BAE";

export const KIT = {
  nome: "Kits de desenho de Natal",
  preco: "R$ 27",
  valor: 27,
  botao: "Quero os 3 kits",
  botaoCurto: "Quero os 3",
};

// Faixa do topo: só fatos da oferta, sem prazo falso nem escassez.
export const FAIXA = "3 kits por idade • 45 desenhos • Imprima hoje mesmo";

export const DOBRA = {
  selo: "Para crianças de 3 a 12 anos",
  titulo: "Férias começaram e a criança já pediu o celular?",
  destaque: "já pediu o celular",
  sub: "3 kits de desenhos de Natal para imprimir e colorir, separados por idade. Do traço grosso pra quem está começando até as cenas cheias de detalhe pra quem já tem mão firme.",
  checks: [
    "45 desenhos de Natal em PDF, prontos pra imprimir em A4",
    "Um kit pra cada idade: 3 a 5, 6 a 8 e 9 a 12 anos",
    "Funciona com lápis de cor, giz de cera, canetinha ou tinta",
    "Bônus: etiquetas de presente e certificado de artista para colorir",
  ],
};

// Os 3 kits. `capa` é um desenho real do kit (página do PDF). Vazia, a página
// mostra a folha com a lista dos desenhos.
export const KITS = [
  {
    numero: 1,
    nome: "Natalzinho",
    idade: "3 a 5 anos",
    paginas: 15,
    traco: "Traço bem grosso e desenhos grandes, com poucas áreas para pintar. Dá pra colorir até com giz de cera.",
    exemplos: ["Papai Noel acenando", "Rena filhote", "Árvore com estrela", "Boneco de neve", "Biscoito de gengibre"],
    capa: "/kit-desenho-natal/kit-1.webp",
  },
  {
    numero: 2,
    nome: "Oficina do Papai Noel",
    idade: "6 a 8 anos",
    paginas: 15,
    traco: "Cenas com história e fundo simples. Tem o que descobrir em cada canto da folha.",
    exemplos: ["Duendes embrulhando presentes", "Trenó sobre os telhados", "Casa de biscoito", "Papai Noel na praia", "Cartinha na janela"],
    capa: "/kit-desenho-natal/kit-2.webp",
  },
  {
    numero: 3,
    nome: "Natal Criativo",
    idade: "9 a 12 anos",
    paginas: 15,
    traco: "Cenas detalhadas, mandalas e páginas pra completar e criar. Pede calma e capricho.",
    exemplos: ["Mandala de flocos de neve", "Vila de Natal", "Ceia de Natal brasileira", "Trem nas montanhas", "Desenhe o seu presente"],
    capa: "/kit-desenho-natal/kit-3.webp",
  },
] as const;

// Amostra de páginas reais dos PDFs (6 de 45).
export const AMOSTRA = [
  { src: "/kit-desenho-natal/amostra-1.webp", alt: "Pinguim de gorro de Papai Noel, do kit Natalzinho" },
  { src: "/kit-desenho-natal/amostra-2.webp", alt: "Biscoito de gengibre sorrindo, do kit Natalzinho" },
  { src: "/kit-desenho-natal/amostra-3.webp", alt: "Papai Noel de bermuda na praia, do kit Oficina do Papai Noel" },
  { src: "/kit-desenho-natal/amostra-4.webp", alt: "Trenó voando sobre os telhados, do kit Oficina do Papai Noel" },
  { src: "/kit-desenho-natal/amostra-5.webp", alt: "Cinco bolas de Natal com padrões, do kit Natal Criativo" },
  { src: "/kit-desenho-natal/amostra-6.webp", alt: "Rena com padrões para colorir, do kit Natal Criativo" },
];

export const DORES = {
  titulo: "Isso tem acontecido aí?",
  itens: [
    "A escola acabou e o dia ficou comprido demais.",
    "Todo pedido de silêncio termina com o celular na mão da criança.",
    "Primos de idades diferentes e nenhuma brincadeira serve pra todos.",
    "Você quer um tempo pra preparar a ceia em paz.",
    "Desenho da internet sai torto, pequeno ou cheio de propaganda.",
  ],
  virada: "Uma folha de desenho e uma caixa de lápis seguram a criança por mais tempo do que parece.",
};

export const COMO_FUNCIONA = [
  { titulo: "Compre", texto: "Pix ou cartão. O acesso chega no seu e-mail na hora." },
  { titulo: "Imprima", texto: "Em casa, na papelaria ou na gráfica. Folha A4 comum." },
  { titulo: "Pinte", texto: "Escolha o kit da idade e deixe a criança escolher o desenho." },
];

export const BONUS = {
  selo: "Bônus incluso",
  titulo: "Etiquetas de presente e certificado de Artista do Natal",
  texto: "6 etiquetas para a criança colorir e colar nos presentes da família, e um certificado pra entregar quando ela terminar o kit.",
};

export const PARA_QUEM = [
  "Mãe, pai, avó ou tia que vai passar as férias com criança em casa",
  "Casa com primos de idades diferentes no Natal",
  "Professora que quer atividade de Natal para a turma",
  "Quem quer uma mesa das crianças tranquila na ceia",
];

export const OFERTA = {
  titulo: "Tudo o que você leva hoje",
  inclui: [
    "Kit 1, Natalzinho: 15 desenhos (3 a 5 anos)",
    "Kit 2, Oficina do Papai Noel: 15 desenhos (6 a 8 anos)",
    "Kit 3, Natal Criativo: 15 desenhos (9 a 12 anos)",
    "Bônus: 6 etiquetas de presente para colorir",
    "Bônus: certificado de Artista do Natal",
    "Garantia de 7 dias",
  ],
  rotuloPreco: "Pagamento único pelos 3 kits. Pix ou cartão.",
  comparacao: "Dá 60 centavos por desenho, e você imprime quantas vezes quiser.",
};

export const GARANTIA = {
  titulo: "Risco zero: 7 dias de garantia",
  texto: "Comprou, imprimiu e não gostou? Peça em até 7 dias e a Ticto devolve 100% do seu dinheiro. Sem pergunta, sem burocracia.",
};

export const PERGUNTAS = [
  {
    q: "Quando eu recebo?",
    a: "Na hora. Assim que o pagamento é aprovado, o acesso chega no e-mail que você usou na compra. Pix e cartão costumam aprovar em instantes.",
  },
  {
    q: "É livro físico?",
    a: "Não. São arquivos em PDF para você imprimir. Nada é enviado pelo correio.",
  },
  {
    q: "Preciso de impressora?",
    a: "Ajuda, mas não é obrigatório. Dá pra levar o PDF no celular até uma papelaria ou gráfica e imprimir lá, em folha A4 comum.",
  },
  {
    q: "Posso imprimir mais de uma vez?",
    a: "Pode, quantas vezes quiser, para a sua família ou para a sua turma. Só não pode revender nem compartilhar os arquivos.",
  },
  {
    q: "Os desenhos são coloridos?",
    a: "Não. São desenhos em preto e branco, feitos para a criança colorir. O traço é limpo e sai bem até em impressora simples.",
  },
  {
    q: "Qual kit serve pro meu filho?",
    a: "O Natalzinho é pra quem ainda está aprendendo a segurar o lápis. A Oficina é pra quem já pinta dentro da linha. O Natal Criativo é pra quem gosta de detalhe. Como você leva os 3, a criança pode passar de um pro outro.",
  },
];

export const FECHO = {
  titulo: "Este Natal, a mesa das crianças vai estar ocupada.",
  texto: "Imprima hoje, separe os lápis e deixe a criançada escolher o primeiro desenho.",
};
