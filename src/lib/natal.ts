// Temporada de Natal do site. Uma chave só: com `NATAL = false` o site volta
// ao normal (gorro, neve, vermelho e textos da temporada saem juntos).
// Desligar depois de 25/12/2026. O site não liga a temporada a nenhum produto.
export const NATAL = true;

// Vermelho de Natal: a única cor da temporada, fora do preto e branco.
// `vermelho` no papel (neve do hero); `vermelhoFundo` na chamada final;
// `vermelhoClaro` sobre o preto (faixa do rodapé).
export const COR_NATAL = {
  vermelho: "#C1121F",
  vermelhoFundo: "#9E1620",
  vermelhoClaro: "#E5383B",
};

// Gorro sobre a ponta do N do logotipo (cabeçalho e rodapé).
// Pra trocar o gorro: substituir public/natal/gorro.png por outro PNG com
// fundo transparente, recortado rente ao desenho, com a barra embaixo. Se o
// novo tiver outra proporção, ajustar posição e tamanho aqui (em % da caixa
// do logotipo: viewBox 2569 × 1285, ponta do N em x ≈ 31%, y ≈ 0).
export const GORRO_NATAL = {
  src: "/natal/gorro.png",
  esquerda: "20%",
  topo: "-20%",
  largura: "25%",
  giro: "-12deg",
};

export const NATAL_TEXTO = {
  cta: {
    titulo: "Bora começar 2027 com o tempo de volta?",
  },
  faixa: ["do nada nasce tudo", "boas festas"],
};
