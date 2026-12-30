// Página de venda da Planilha do MEI 2027 (/planilha-mei).
// Regras da lei conferidas na LC 238/2026 (planalto) e no material do CGSN:
// teto de R$ 110 mil em 2027 e R$ 140 mil em 2028, perdão de dívidas com DAS
// em dia por 6 meses, excesso de 20%, DASN até 31/5 com multa de 2% ao mês
// (mínimo R$ 50). Sem depoimento, sem contagem regressiva, sem número inventado.
// Janeiro/2027: sem preço "de" (a oferta nunca foi vendida por R$ 49,90) e a
// urgência é real: o DAS vence no dia 20 e o perdão das dívidas pede em dia as
// guias que vencem nos 6 meses depois de 21/10/2026 (LC 238/2026, art. 5º, § 4º).

export const CHECKOUT = "https://checkout.ticto.app/OD8C9C11F";

export const KIT = {
  nome: "Planilha do MEI 2027",
  preco: "R$ 37",
  rotulo: "Pagamento único",
  rotuloCurto: "Uma vez só",
  botao: "Quero minha planilha agora",
  botaoCurto: "Quero a minha",
};

export const FAIXA = "Teto de R$ 110 mil vale desde 1º de janeiro • Pagamento único • Acesso na hora";

export const DOBRA = {
  selo: "2027 começou: o teto do MEI agora é R$ 110 mil",
  titulo: "O teto do MEI subiu. Você sabe quanto falta pra estourar o seu?",
  destaque: "estourar",
  sub: "Comece a contar do dia 1º de janeiro. Lance suas vendas pelo celular e a planilha mostra quanto do teto você já usou, quando vence cada DAS e os números prontos pra declaração anual.",
  checks: [
    "Termômetro do teto de R$ 110 mil, com alerta quando passar de 70%",
    "Separa o dinheiro da empresa do seu dinheiro pessoal",
    "Calendário do DAS pra manter tudo em dia",
    "Números da declaração anual (DASN-SIMEI) prontos pra copiar",
  ],
};

// Prints reais da planilha, gerados de um arquivo de exemplo (um salão fictício,
// janeiro a setembro lançados). O DAS de R$ 86 é só exemplo: na planilha
// o MEI digita o valor da própria guia.
export const PRINTS = {
  painel: {
    src: "/planilha-mei/painel.webp",
    srcPequena: "/planilha-mei/painel-480.webp",
    largura: 960,
    altura: 812,
    alt: "Aba Painel do MEI com dados de exemplo: faturamento no ano R$ 87.446, teto R$ 110.000, 79,5% do teto usado, alerta amarelo de que passou de 70% e quanto ainda pode faturar por mês até dezembro.",
  },
  lancamentos: {
    src: "/planilha-mei/lancamentos.webp",
    srcPequena: "/planilha-mei/lancamentos-480.webp",
    largura: 960,
    altura: 381,
    alt: "Aba Lançamentos com dados de exemplo: data, categoria, descrição, valor e número da nota. A planilha marca sozinha se é da empresa ou pessoal, se entrou ou saiu e se conta como faturamento.",
  },
  das: {
    src: "/planilha-mei/das.webp",
    srcPequena: "/planilha-mei/das-480.webp",
    largura: 960,
    altura: 806,
    alt: "Aba Calendário do DAS com dados de exemplo: os 12 meses de 2027 com vencimento no dia 20, o que já foi pago, o que foi pago com atraso e o total pago no ano.",
  },
  declaracao: {
    src: "/planilha-mei/declaracao.webp",
    srcPequena: "/planilha-mei/declaracao-480.webp",
    largura: 960,
    altura: 638,
    alt: "Aba Declaração anual com dados de exemplo: receita de comércio, receita de serviços, receita bruta total e se teve empregado, prontos pra copiar na DASN-SIMEI.",
  },
};

export const DORES = {
  titulo: "Se uma dessas é você, seu MEI está andando no escuro",
  itens: [
    "Não sabe quanto já faturou no ano e só descobre na hora da declaração.",
    "O dinheiro do MEI e o da casa estão na mesma conta.",
    "Ainda acha que o teto é R$ 81 mil, ou não sabe o que muda em 2027.",
    "Já esqueceu de pagar o DAS e deixou acumular.",
    "Não sabe o que é o relatório mensal de receitas que o MEI precisa guardar.",
    "Deixa a declaração anual pra última semana de maio.",
  ],
  virada: "O teto subiu, mas a regra continua: passou do limite, você sai do MEI.",
  custo: "Quem passa mais de 20% do teto deixa de ser MEI desde janeiro do mesmo ano.",
};

export const CUSTO = {
  titulo: "Quanto custa não acompanhar?",
  itens: [
    { quanto: "R$ 132 mil", texto: "É 20% acima do teto de 2027. Passou disso no ano, você deixa de ser MEI desde janeiro." },
    { quanto: "Até abril", texto: "A lei pede em dia os DAS que vencem de novembro de 2026 a abril de 2027 pra manter o perdão das dívidas antigas." },
    { quanto: "2% ao mês", texto: "É a multa da declaração anual entregue depois de 31 de maio, no mínimo R$ 50." },
  ],
  fecho: "A planilha custa R$ 37, uma vez. Menos que a multa mínima da declaração atrasada.",
};

export const SOLUCAO = {
  selo: "Conheça",
  titulo: "A Planilha do MEI 2027 acompanha o teto por você.",
  texto: "Você lança o que entrou e o que saiu. Ela separa, soma e avisa antes de você chegar perto do limite.",
  recursos: [
    { titulo: "Termômetro do teto", texto: "Quanto você já faturou, quanto falta pros R$ 110 mil e quanto ainda pode faturar por mês." },
    { titulo: "Empresa e pessoal separados", texto: "Retirada, mercado e conta de casa ficam fora do faturamento do MEI." },
    { titulo: "Calendário do DAS", texto: "Os 12 meses com vencimento no dia 20. Marque o que pagou e veja o que falta." },
    { titulo: "Controle de notas", texto: "Quanto você vendeu com nota e sem nota, mês a mês." },
    { titulo: "Relatório mensal pronto", texto: "O relatório de receitas que o MEI precisa guardar, preenchido sozinho." },
    { titulo: "Declaração anual", texto: "Comércio, serviços e total do ano, prontos pra copiar na DASN-SIMEI." },
  ],
};

export const PASSOS = [
  { titulo: "Compre", texto: "Pix ou cartão. O acesso chega no seu e-mail na hora." },
  { titulo: "Abra", texto: "No celular pelo Google Planilhas, que é grátis, ou no Excel." },
  { titulo: "Lance", texto: "Vendeu, lança. O painel, o relatório e a declaração se atualizam sozinhos." },
];

export const DECLARACAO = {
  titulo: "Em maio, a declaração já está pronta.",
  texto: "A aba Declaração anual soma o ano inteiro e separa comércio e serviços do jeito que a DASN-SIMEI pede. Você só copia.",
};

export const BONUS = {
  selo: "2 bônus inclusos",
  titulo: "Guia da lei nova e checklist do perdão de dívidas",
  itens: [
    { titulo: "Guia da lei nova do MEI", texto: "O que muda em 2027 e 2028 numa página só, sem juridiquês." },
    { titulo: "Checklist do perdão de dívidas", texto: "O passo a passo pra entrar no perdão das dívidas antigas e não perder por causa de um DAS atrasado." },
  ],
};

export const PARA_QUEM = [
  "MEI que fatura perto do teto e quer saber se dá pra crescer sem sair do MEI",
  "MEI que cuida das próprias contas, sem contador",
  "Quem tem DAS atrasado e quer entrar no perdão das dívidas",
  "Quem vende produto, serviço ou os dois",
  "Quem vai abrir o MEI em 2027 e quer começar organizado",
];

export const OFERTA = {
  titulo: "Tudo o que você leva hoje",
  inclui: [
    "Planilha do MEI 2027 (Excel e Google Planilhas)",
    "Termômetro do teto, calendário do DAS e controle de notas",
    "Relatório mensal e números da declaração anual",
    "Aba Comece aqui com o passo a passo",
    "Bônus: guia da lei nova do MEI",
    "Bônus: checklist do perdão de dívidas",
    "Garantia de 7 dias",
  ],
  rotuloPreco: "Pagamento único. Pix ou cartão.",
  comparacao: "Menos que a multa mínima da declaração atrasada.",
  urgencia: "O DAS de janeiro vence no dia 20. Comece o ano com ele marcado.",
};

export const AVISO =
  "A planilha organiza os seus números. Ela não substitui um contador e não entrega a declaração por você.";

export const GARANTIA = {
  titulo: "Risco zero: teste por 7 dias",
  texto: "Compre, lance suas vendas e veja o seu teto na tela. Não gostou? Peça em até 7 dias e a Ticto devolve 100% do seu dinheiro. Sem pergunta, sem burocracia. O risco é todo nosso.",
};

export const PERGUNTAS = [
  {
    q: "O teto do MEI mudou mesmo?",
    a: "Mudou. A Lei Complementar 238, de 2026, sobe o teto pra R$ 110 mil em 2027 e pra R$ 140 mil em 2028. A planilha já vem com o teto de 2027.",
  },
  {
    q: "Vou abrir o MEI em 2027. Serve pra mim?",
    a: "Serve. No primeiro ano o teto é proporcional: R$ 9.166,67 por mês, contando o mês da abertura inteiro. A aba Comece aqui explica a conta.",
  },
  {
    q: "A planilha calcula o valor do DAS?",
    a: "Não. O valor do DAS muda com o salário mínimo, então você digita o valor da sua guia. A planilha mostra o vencimento, o que já foi pago e o que atrasou.",
  },
  {
    q: "Como funciona o perdão das dívidas?",
    a: "A lei perdoa dívidas do MEI com a União constituídas até 13 de outubro de 2026. Pra manter o perdão, os DAS que vencem nos 6 meses depois da lei precisam ficar em dia: na prática, as guias de novembro de 2026 a abril de 2027. O checklist do bônus mostra o passo a passo. Confirme o seu caso com um contador.",
  },
  {
    q: "Ela faz a minha declaração?",
    a: "Não. Ela soma comércio, serviços e o total do ano pra você copiar na DASN-SIMEI, que vence em 31 de maio. Quem entrega é você ou o seu contador.",
  },
  {
    q: "Substitui o contador?",
    a: "Não. A planilha organiza os seus números. Dúvida sobre o seu caso, confirme com um contador.",
  },
  {
    q: "Quando eu recebo?",
    a: "Na hora. Assim que o pagamento é aprovado, o acesso chega no e-mail que você usou na compra. Pix e cartão costumam aprovar em instantes.",
  },
  {
    q: "Funciona no celular?",
    a: "Funciona. Abra pelo app Google Planilhas, que é grátis, e lance cada venda na hora.",
  },
  {
    q: "Preciso ter Excel?",
    a: "Não. Funciona no Google Planilhas, que é grátis. Se você tem Excel, abre direto nele também.",
  },
  {
    q: "Não entendo de planilha. Consigo usar?",
    a: "Consegue. Você escolhe a categoria nas opções e digita o valor. As contas já vêm prontas, e a primeira aba explica tudo passo a passo.",
  },
];

export const FECHO = {
  titulo: "2027 já começou. Acompanhe o teto desde o primeiro mês.",
  texto: "R$ 37, uma vez, com 7 dias de garantia.",
};
