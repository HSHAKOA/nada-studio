"use client";

import { CHECKOUT_KIWIFY, KIT } from "@/data/kit-agencia";

// Parâmetros do anúncio que a Kiwify lê no checkout (UTM, src e sck) e o
// fbclid da Meta. Quem chega com eles na página leva junto pro checkout.
const REPASSAR = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck", "fbclid"];

function urlDoCheckout(): string {
  const url = new URL(CHECKOUT_KIWIFY);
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
};

// Link comum: funciona sem JavaScript. O clique só completa o endereço com os
// parâmetros do anúncio. Sem checkout configurado, leva pra oferta da página.
export default function BotaoCheckout({ className = "", texto = KIT.botao, marcar = true }: Props) {
  const destino = CHECKOUT_KIWIFY || "#oferta";
  return (
    <a
      href={destino}
      data-cta={marcar ? "" : undefined}
      onClick={(e) => {
        if (CHECKOUT_KIWIFY) e.currentTarget.href = urlDoCheckout();
      }}
      className={`btn btn-primary min-h-14 px-9 text-base whitespace-normal text-balance ${className}`}
    >
      {texto} <span className="seta" aria-hidden>→</span>
    </a>
  );
}
