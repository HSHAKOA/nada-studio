"use client";

import { CHECKOUT, KIT } from "@/data/kit-agencia";

// Parâmetros do anúncio que a Ticto lê no checkout (UTM, src e sck) e o
// fbclid da Meta. Quem chega com eles na página leva junto pro checkout.
const REPASSAR = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck", "fbclid"];

export function urlDoCheckout(checkout: string): string {
  const url = new URL(checkout);
  const daPagina = new URLSearchParams(window.location.search);
  for (const nome of REPASSAR) {
    const valor = daPagina.get(nome);
    if (valor && !url.searchParams.has(nome)) url.searchParams.set(nome, valor);
  }
  return url.toString();
}

type Props = {
  className?: string;
  texto?: string;
  // Botão da própria página: conta pra barra fixa do celular saber que já
  // tem um botão de compra na tela. A barra passa false no dela.
  marcar?: boolean;
  // Outra página de venda passa o checkout dela. Sem isso, vale o do kit da agência.
  checkout?: string;
};

// Link comum: funciona sem JavaScript. O clique só completa o endereço com os
// parâmetros do anúncio. Sem checkout configurado, leva pra oferta da página.
export default function BotaoCheckout({ className = "", texto = KIT.botao, marcar = true, checkout = CHECKOUT }: Props) {
  const destino = checkout || "#oferta";
  return (
    <a
      href={destino}
      data-cta={marcar ? "" : undefined}
      onClick={(e) => {
        if (checkout) e.currentTarget.href = urlDoCheckout(checkout);
      }}
      className={`btn btn-primary min-h-14 px-9 text-base whitespace-normal text-balance ${className}`}
    >
      {texto} <span className="seta" aria-hidden>→</span>
    </a>
  );
}
