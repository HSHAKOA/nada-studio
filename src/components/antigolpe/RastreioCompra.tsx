"use client";

import { useEffect } from "react";

type Janela = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

// Clique num botão de compra: GA4 recebe begin_checkout e o pixel recebe um
// evento próprio (ClicouComprar). InitiateCheckout e Purchase ficam com a
// Ticto, que dispara no checkout; assim o mesmo evento não conta duas vezes.
export default function RastreioCompra({ produto, valor }: { produto: string; valor: number }) {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const alvo = (e.target as HTMLElement | null)?.closest("a[data-cta], a[href*='checkout.ticto.app']");
      if (!alvo) return;
      const w = window as Janela;
      w.gtag?.("event", "begin_checkout", {
        currency: "BRL",
        value: valor,
        items: [{ item_name: produto, price: valor, quantity: 1 }],
      });
      w.fbq?.("trackCustom", "ClicouComprar", { content_name: produto, value: valor, currency: "BRL" });
    };
    document.addEventListener("click", aoClicar, { capture: true });
    return () => document.removeEventListener("click", aoClicar, { capture: true });
  }, [produto, valor]);
  return null;
}
