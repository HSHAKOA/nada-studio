// Temporada de Natal do site. Uma chave só: com `NATAL = false` o site volta
// ao normal (gorro, neve, vitrine de Natal e textos da temporada saem juntos).
// Desligar depois de 25/12/2026.
import { DOBRA as DOBRA_CEIA, JOGO } from "@/data/misterio-da-ceia";
import { DOBRA as DOBRA_KIT, KIT } from "@/data/kit-confeiteira";

export const NATAL = true;

// Os dois produtos de Natal, com o texto e o preço das próprias páginas de
// venda (mudou lá, muda aqui sozinho).
export const PRODUTOS_NATAL = [
  {
    num: "01",
    nome: JOGO.nome,
    texto: DOBRA_CEIA.descricao,
    preco: JOGO.preco,
    precoDe: JOGO.precoDe,
    href: "/misterio-da-ceia",
    rotulo: "Ver o jogo",
  },
  {
    num: "02",
    nome: KIT.nome,
    texto: DOBRA_KIT.titulo,
    preco: KIT.preco,
    precoDe: KIT.precoDe,
    href: "/kit-confeiteira",
    rotulo: "Ver o kit",
  },
] as const;

export const NATAL_TEXTO = {
  marcador: "Natal",
  numero: "2026",
  titulo: "Do nada nasce o Natal",
  lead: "Dois produtos digitais da NADA Studio pra usar ainda neste fim de ano. Pagamento no Pix ou no cartão, e o acesso chega assim que o pagamento é aprovado.",
  hero: "Natal na NADA Studio: produtos a partir de R$ 27",
  cta: {
    titulo: "Bora começar 2027 com o tempo de volta?",
  },
  faixa: ["do nada nasce tudo", "boas festas"],
};
