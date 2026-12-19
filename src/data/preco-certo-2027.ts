// Página de venda da Planilha do preço certo 2027 (/preco-certo-2027).
// Todo o texto mora aqui; a fonte é produtos/03-planilha-precificacao/landing/copy.md
// no repositório produtos-nada-studio. Mudou lá, muda aqui.

// Link do checkout da Ticto, sem parâmetros. Vazio enquanto o produto não
// está cadastrado: os botões levam pra oferta da própria página (#oferta).
export const CHECKOUT = "";

export const KIT = {
  nome: "Planilha do preço certo 2027",
  preco: "R$ 27",
  valor: 27,
  botao: "Quero a minha planilha",
  botaoCurto: "Quero a minha",
};

// Faixa do topo: só fatos da oferta, sem prazo nem escassez.
export const FAIXA = "Pagamento único • Sem mensalidade • Acesso na hora";

export const DOBRA = {
  selo: "Pra quem vende o que faz",
  titulo: "Vendeu o mês todo e o lucro sumiu?",
  destaque: "o lucro sumiu",
  sub: "Coloque o custo de cada produto ou serviço e veja o preço mínimo, o preço com lucro e o reajuste de 2027, já arredondado.",
  checks: [
    "Mostra o preço mínimo e o preço sugerido de cada item",
    "Calcula o reajuste de 2027 sem perder a sua margem",
    "Diz quantas vendas por mês pagam as contas",
    "Bônus: 4 mensagens prontas pra avisar o cliente do reajuste",
  ],
};

// Prints das abas do arquivo de exemplo que vem junto (números fictícios).
export const PRINTS = {
  preco: {
    src: "/preco-certo-2027/preco.webp",
    srcPequena: "/preco-certo-2027/preco-480.webp",
    largura: 960,
    altura: 273,
    alt: "Aba Preço dos produtos: bolo de pote com custo de R$ 7,08 e preço sugerido de R$ 10,65, cesta de café da manhã com preço sugerido de R$ 142,77, manicure com R$ 46,97 e corte de cabelo com R$ 35,73, cada um com a situação do preço cobrado hoje.",
  },
  reajuste: {
    src: "/preco-certo-2027/reajuste.webp",
    srcPequena: "/preco-certo-2027/reajuste-480.webp",
    largura: 960,
    altura: 317,
    alt: "Aba Reajuste 2027: bolo de pote passa de R$ 9,00 para R$ 9,90, cesta de café da manhã de R$ 140,00 para R$ 154,90, manicure de R$ 45,00 para R$ 47,90 e corte de cabelo de R$ 50,00 para R$ 52,90, mantendo a margem de cada um.",
  },
  mensagens: {
    src: "/preco-certo-2027/mensagens.webp",
    srcPequena: "/preco-certo-2027/mensagens-480.webp",
    largura: 960,
    altura: 389,
    alt: "Aba Mensagens de reajuste: textos prontos pra cliente de sempre no WhatsApp, pro status ou story e pra cliente com pacote, com espaços pra trocar o nome, a data e o preço novo.",
  },
};

export const DORES = {
  titulo: "Alguma dessas acontece aí?",
  itens: [
    "O preço foi copiado da concorrência ou saiu no chute.",
    "O material subiu e o preço ficou o mesmo o ano todo.",
    "O mês teve muita encomenda, mas sobrou pouco dinheiro.",
    "Dá medo de reajustar e perder cliente em janeiro.",
    "O seu tempo de trabalho nunca entrou na conta.",
    "Ninguém sabe dizer quanto cada venda deixa de lucro.",
  ],
  virada: "Vender mais não resolve preço errado. Só aumenta o trabalho.",
};

export const SOLUCAO = {
  selo: "Conheça",
  titulo: "A Planilha do preço certo 2027 faz a conta por você.",
  texto: "Você anota o custo. Ela mostra quanto cobrar, quanto sobra e quanto reajustar.",
  recursos: [
    { titulo: "Custo da sua hora", texto: "Soma as contas do mês, o seu salário e as horas que você trabalha." },
    { titulo: "Preço mínimo", texto: "O valor abaixo do qual a venda dá prejuízo, já com a taxa da maquininha." },
    { titulo: "Preço sugerido", texto: "O preço com a margem de lucro que você escolher para cada item." },
    { titulo: "Situação do preço de hoje", texto: "Compara com o que você cobra e diz se o preço está saudável." },
    { titulo: "Reajuste 2027", texto: "Mantém a sua margem e arredonda o preço novo para terminar em ,90." },
    { titulo: "Meta do mês", texto: "Quantas vendas por mês e por semana pagam as contas e o lucro." },
  ],
};

export const PASSOS = [
  { titulo: "Compre", texto: "Pix ou cartão. O acesso chega no seu e-mail na hora." },
  { titulo: "Abra", texto: "No Excel, no Google Planilhas, que é grátis, ou no celular." },
  { titulo: "Anote", texto: "Custos, material e tempo. Os preços aparecem na hora." },
];

export const BONUS = {
  selo: "Bônus incluso",
  titulo: "4 mensagens prontas pra avisar o reajuste",
  texto: "Uma pra cliente de sempre, uma pro status, uma pra quem tem pacote e uma pra quem reclamar do preço. É só trocar o nome e o valor.",
};

export const PARA_QUEM = [
  "Confeiteira, salgadeira e quem vende comida feita em casa",
  "Artesã e quem vende produto feito à mão",
  "Manicure, cabeleireira e quem cobra por atendimento",
  "MEI que quer entrar em 2027 com o preço revisado",
];

// A conta da aba Preço dos produtos: custo total = material + horas x custo
// da hora; preço mínimo = custo ÷ (1 − taxa); preço sugerido = custo ÷
// (1 − margem − taxa). Os padrões são os da cesta de café do arquivo de exemplo.
export const CALCULADORA = {
  titulo: "Quanto cobrar por esse produto?",
  texto: "É a conta da aba Preço dos produtos, funcionando aqui. Mude os números.",
  campos: [
    { id: "material", rotulo: "Material e embalagem", padrao: 57, passo: 1, prefixo: "R$", sufixo: "" },
    { id: "horas", rotulo: "Horas de trabalho", padrao: 1.5, passo: 0.25, prefixo: "", sufixo: "h" },
    { id: "hora", rotulo: "Custo da sua hora", padrao: 20.54, passo: 1, prefixo: "R$", sufixo: "" },
    { id: "margem", rotulo: "Margem de lucro", padrao: 35, passo: 1, prefixo: "", sufixo: "%" },
    { id: "taxa", rotulo: "Taxa da maquininha", padrao: 3.5, passo: 0.5, prefixo: "", sufixo: "%" },
  ],
  nota: "Na planilha o custo da hora sai das suas contas do mês, e dá pra colocar o imposto sobre a venda também.",
} as const;

export const OFERTA = {
  titulo: "Tudo o que você leva hoje",
  inclui: [
    "Planilha do preço certo 2027 (Excel e Google Planilhas)",
    "Abas de custos, preço, reajuste e meta do mês",
    "Arquivo de exemplo já preenchido",
    "Guia de uso em 4 passos dentro da planilha",
    "Bônus: 4 mensagens prontas de reajuste",
    "Garantia de 7 dias",
  ],
  rotuloPreco: "Pagamento único. Pix ou cartão.",
  comparacao: "Um reajuste de R$ 1 em 27 vendas já paga a planilha.",
};

export const GARANTIA = {
  titulo: "Risco zero: 7 dias de garantia",
  texto: "Comprou, usou e não gostou? Peça em até 7 dias e a Ticto devolve 100% do seu dinheiro. Sem pergunta, sem burocracia.",
};

export const PERGUNTAS = [
  {
    q: "Quando eu recebo?",
    a: "Na hora. Assim que o pagamento é aprovado, o acesso chega no e-mail que você usou na compra. Pix e cartão costumam aprovar em instantes.",
  },
  {
    q: "Não entendo de planilha. Consigo usar?",
    a: "Consegue. As células amarelas são pra você preencher e as verdes a planilha calcula sozinha. A primeira aba explica tudo em 4 passos.",
  },
  {
    q: "Funciona no celular?",
    a: "Funciona. Abra pelo app Google Planilhas, que é grátis. Pra preencher a primeira vez, o computador é mais confortável.",
  },
  {
    q: "Preciso ter Excel?",
    a: "Não. Funciona no Google Planilhas, que é grátis. Se você tem Excel, abre direto nele também.",
  },
  {
    q: "Serve pro meu ramo?",
    a: "Serve pra quem vende produto feito por você ou cobra por serviço. O exemplo traz confeitaria, cesta, manicure e corte de cabelo, e você troca pelos seus itens.",
  },
  {
    q: "Ela calcula meu imposto?",
    a: "Ela tira do preço o percentual de imposto que você informar. O percentual certo e a declaração ficam com o seu contador.",
  },
];

export const FECHO = {
  titulo: "Em janeiro, o seu preço vai estar certo?",
  texto: "Com a planilha, você decide o reajuste em minutos e avisa o cliente com a mensagem pronta.",
};
