// Página de venda da Planilha financeira do consultório (/planilha-consultorio).
// Todo o texto mora aqui; a fonte é produtos/10-planilha-financeira-perfil/landing/copy.md
// no repositório produtos-nada-studio. Mudou lá, muda aqui.

// Link do checkout da Ticto, sem parâmetros. Vazio: os botões levam pra
// oferta da própria página (#oferta). Sem pixel nesta página: o Purchase é
// disparado pela Ticto no checkout.
export const CHECKOUT = "https://checkout.ticto.app/OD2C8EE50";

export const KIT = {
  nome: "Planilha do Consultório",
  preco: "R$ 27",
  precoDe: "R$ 47",
  botao: "Quero minha planilha agora",
  botaoCurto: "Quero a minha",
};

// Faixa do topo: só fatos da oferta, sem prazo nem escassez.
export const FAIXA = "Pagamento único • Sem mensalidade • Acesso na hora";

export const DOBRA = {
  selo: "Pra psicólogo e fisioterapeuta",
  titulo: "Agenda cheia e conta vazia no fim do mês?",
  destaque: "conta vazia",
  sub: "Lance cada sessão pelo celular em segundos e descubra quanto sobrou de verdade, quanto guardar pro imposto e quanto cobrar pela sessão.",
  checks: [
    "Pronta pra usar no celular, no Google Planilhas ou no Excel",
    "Mostra quanto sobrou no mês, sem você fazer conta",
    "Separa sozinha o dinheiro do imposto",
    "Bônus: calcula o valor mínimo da sua sessão",
  ],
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
  valorSessao: {
    src: "/planilha-consultorio/valor-sessao.webp",
    srcPequena: "/planilha-consultorio/valor-sessao-480.webp",
    largura: 960,
    altura: 620,
    alt: "Aba bônus Quanto cobrar pela sessão: com R$ 2.800 de gastos fixos, R$ 6.000 pra levar pra casa e 70 atendimentos no mês, o valor mínimo da sessão dá R$ 155,20.",
  },
};

export const DORES = {
  titulo: "Você se reconhece em alguma dessas?",
  itens: [
    "Atende a semana inteira e não sabe quanto sobrou no fim do mês.",
    "O dinheiro do consultório e o da casa estão misturados na mesma conta.",
    "Leva susto quando chega a hora de pagar imposto.",
    "Não lembra quem já pagou, quem deve e o que o convênio ainda não repassou.",
    "Não reajusta a sessão porque não sabe quanto precisa cobrar.",
    "Já baixou aplicativo de finanças e largou na primeira semana.",
  ],
  virada: "O problema não é quanto você ganha. É não ver pra onde o dinheiro vai.",
};

export const SOLUCAO = {
  selo: "Conheça",
  titulo: "A Planilha do Consultório faz a conta por você.",
  texto: "Você só lança. Ela separa, soma e te mostra o mês inteiro numa tela.",
  recursos: [
    { titulo: "Lançamento em segundos", texto: "Data, tipo, iniciais do paciente e valor. Você escolhe nas opções, quase sem digitar." },
    { titulo: "Quanto sobrou de verdade", texto: "Recebido, gastos, reserva do imposto e o que fica livre pra você." },
    { titulo: "Convênio a receber", texto: "Sessão de convênio fica marcada até o dinheiro cair. Nada some." },
    { titulo: "Meta do mês", texto: "Mostra quanto falta e quantos atendimentos isso dá no valor da sua sessão." },
    { titulo: "Visão do ano", texto: "Os 12 meses lado a lado, com gráfico, pra ver o mês fraco antes dele chegar." },
    { titulo: "Sigilo do paciente", texto: "Só as iniciais. Nada de nome completo nem de dado de saúde." },
  ],
};

export const PASSOS = [
  { titulo: "Compre", texto: "Pix ou cartão. O acesso chega no seu e-mail na hora." },
  { titulo: "Abra", texto: "No celular pelo Google Planilhas, que é grátis, ou no Excel." },
  { titulo: "Lance", texto: "Terminou a sessão, lança. No fim do mês, o resumo está pronto." },
];

export const BONUS = {
  selo: "Bônus incluso",
  titulo: "Calculadora do valor da sessão",
  texto: "Coloque seus gastos e quanto quer levar pra casa. Ela mostra o valor mínimo que a sua sessão precisa ter, já contando faltas e imposto. Chega de reajustar no chute.",
};

export const PARA_QUEM = [
  "Psicólogo que atende no particular, no convênio ou nos dois",
  "Fisioterapeuta com consultório próprio ou atendimento em domicílio",
  "Quem cobra por sessão, como nutricionista, fono e terapeuta ocupacional",
  "Quem está começando e quer o financeiro em ordem desde o primeiro paciente",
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
  titulo: "Tudo o que você leva hoje",
  inclui: [
    "Planilha do Consultório (Excel e Google Planilhas)",
    "Resumo do mês, meta e visão do ano prontos",
    "Arquivo de exemplo com um mês inteiro lançado",
    "Guia de uso em 3 passos dentro da planilha",
    "Bônus: calculadora do valor da sessão",
    "Garantia de 7 dias",
  ],
  rotuloPreco: "Pagamento único. Pix ou cartão.",
  comparacao: "Menos do que você cobra por uma sessão.",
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
  titulo: "No fim deste mês, você vai saber quanto sobrou?",
  texto: "Com a planilha, sim. Leva um minuto por dia.",
};
