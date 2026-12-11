// Página de venda da Planilha financeira do consultório (/planilha-consultorio).
// Todo o texto mora aqui; a fonte é produtos/10-planilha-financeira-perfil/landing/copy.md
// no repositório produtos-nada-studio. Mudou lá, muda aqui.

// Link do checkout da Ticto, sem parâmetros. Vazio: os botões levam pra
// oferta da própria página (#oferta). Sem pixel nesta página: o Purchase é
// disparado pela Ticto no checkout.
export const CHECKOUT = "";

export const KIT = {
  nome: "Planilha do consultório",
  preco: "R$ 27",
  precoDe: "R$ 47",
  botao: "Quero a planilha por R$ 27",
};

export const DOBRA = {
  selo: "Psicólogo e fisioterapeuta",
  gancho: "Terminou a sessão, lança no celular.",
  titulo: "Em 1 minuto você sabe quanto sobrou no mês do consultório.",
  sub: "Uma planilha pronta pra quem atende. Você lança cada sessão e cada gasto pelo celular, e ela mostra quanto entrou, quanto saiu, quanto guardar pra imposto e quanto o convênio ainda vai pagar. Funciona no Excel e no Google Planilhas.",
};

// Prints reais da planilha, gerados do arquivo de exemplo que vem junto
// (um mês de atendimentos fictícios, pacientes só com iniciais).
export const PRINTS = {
  resumo: {
    src: "/planilha-consultorio/resumo.webp",
    srcPequena: "/planilha-consultorio/resumo-480.webp",
    largura: 960,
    altura: 651,
    alt: "Aba Resumo do mês da planilha: recebido R$ 11.420, gastos R$ 8.180,40, sobrou R$ 3.239,60, a receber R$ 1.425, guardar pra imposto R$ 1.142, 82 atendimentos e meta do mês em 107%.",
  },
  lancamentos: {
    src: "/planilha-consultorio/lancamentos.webp",
    srcPequena: "/planilha-consultorio/lancamentos-480.webp",
    largura: 960,
    altura: 479,
    alt: "Aba Lançamentos: uma linha por atendimento ou gasto, com data, tipo, iniciais do paciente, forma de pagamento, valor e se já foi pago.",
  },
  legenda: "Prints da planilha com o mês de exemplo que vem junto.",
};

export const PASSOS = [
  { titulo: "Compra.", texto: "Pix ou cartão no checkout da Ticto." },
  { titulo: "Recebe.", texto: "O acesso chega no e-mail da compra assim que o pagamento é aprovado." },
  { titulo: "Lança.", texto: "Coloca o valor da sessão e a meta uma vez. Depois é lançar cada atendimento." },
];

type Grupo = { nome: string; itens: [string, string, string][] };

export const GRUPOS: Grupo[] = [
  {
    nome: "Lançar",
    itens: [
      ["01", "Aba Lançamentos", "Data, tipo, iniciais do paciente, forma de pagamento e valor. Você escolhe nas opções, quase sem digitar."],
      ["02", "Convênio a receber", "Sessão de convênio fica marcada como a receber até o dinheiro cair. Você sabe quanto ainda vai entrar."],
    ],
  },
  {
    nome: "Ver o mês",
    itens: [
      ["03", "Resumo do mês", "Recebido, gastos, quanto sobrou, quanto guardar pra imposto e o que fica livre de verdade."],
      ["04", "Meta do mês", "Mostra quanto falta pra meta e quantos atendimentos isso dá no valor da sua sessão."],
    ],
  },
  {
    nome: "Planejar o ano",
    itens: [
      ["05", "Visão do ano", "Os 12 meses lado a lado, com gráfico, pra ver o mês fraco antes dele chegar e planejar férias e reajuste."],
      ["06", "Guia e exemplo preenchido", "Uma aba explica tudo em 3 passos, e um arquivo de exemplo vem com um mês inteiro lançado."],
    ],
  },
];

// Conta simplificada do Resumo do mês: atendimentos x valor da sessão, menos
// os gastos, menos a reserva pra imposto. Na planilha entra o que foi lançado.
export const CALCULADORA = {
  titulo: "Quanto sobra no seu mês?",
  texto: "É a conta do Resumo do mês, funcionando aqui. Mude os números.",
  campos: [
    { id: "atendimentos", rotulo: "Atendimentos no mês", padrao: 60, passo: 1, prefixo: "", sufixo: "" },
    { id: "sessao", rotulo: "Valor da sessão", padrao: 180, passo: 10, prefixo: "R$", sufixo: "" },
    { id: "gastos", rotulo: "Gastos do mês", padrao: 3500, passo: 100, prefixo: "R$", sufixo: "" },
    { id: "reserva", rotulo: "Reserva pra imposto", padrao: 10, passo: 1, prefixo: "", sufixo: "%" },
  ],
  nota: "Na planilha a conta usa o que você lançou de verdade, separa o que o convênio ainda vai pagar e mostra pra onde foi cada real.",
} as const;

export const OFERTA = {
  titulo: "Tudo por R$ 27.",
  inclui: [
    "Planilha financeira do consultório, em Excel e Google Planilhas",
    "Arquivo de exemplo com um mês inteiro lançado",
    "Guia de uso em 3 passos dentro da planilha",
    "Garantia de 7 dias",
  ],
  rotuloPreco: "pagamento único, sem mensalidade",
};

export const GARANTIA = {
  titulo: "7 dias pra usar. Não serviu, devolvemos tudo.",
  texto: "Pediu em até 7 dias da compra, a Ticto devolve 100% do valor, sem pergunta.",
};

export const PERGUNTAS = [
  {
    q: "Quando eu recebo?",
    a: "Na hora. Assim que o pagamento é aprovado, o acesso chega no e-mail que você usou na compra. Pix e cartão costumam aprovar em instantes.",
  },
  {
    q: "Não entendo de planilha. Consigo usar?",
    a: "Consegue. Você escolhe o tipo nas opções e digita o valor. As contas já vêm prontas, e a primeira aba explica tudo em 3 passos.",
  },
  {
    q: "Funciona no celular?",
    a: "Funciona. Abra pelo app Google Planilhas, que é grátis, e lance entre um paciente e outro.",
  },
  {
    q: "Preciso ter Excel?",
    a: "Não. Funciona no Google Planilhas, que é grátis. Se você tem Excel, abre direto nele também.",
  },
  {
    q: "E o sigilo dos pacientes?",
    a: "A planilha pede só as iniciais. Nada de nome completo nem de dado de saúde, e o arquivo fica só com você.",
  },
  {
    q: "Ela calcula meu imposto?",
    a: "Ela separa um valor pra imposto todo mês, pelo percentual que você escolher. O percentual certo e a declaração ficam com o seu contador.",
  },
  {
    q: "Serve pra outra profissão?",
    a: "Serve pra quem cobra por atendimento, como nutricionista, fono e terapeuta ocupacional. Os tipos de entrada e de gasto você renomeia.",
  },
];

export const FECHO = {
  titulo: "Lance cada sessão. No fim do mês, você sabe quanto sobrou.",
};
