"use client";

import { useEffect, useState } from "react";
import BotaoCheckout from "@/components/kit/BotaoCheckout";
import { KIT } from "@/data/kit-agencia";

// Barra de compra fixa no rodapé, só no celular. Aparece quando a pessoa já
// passou do botão da dobra e nenhum outro botão de compra está na tela; some
// na oferta e na chamada final, que já têm o botão delas. Sem animação de
// posição: só aparece e some (opacidade).
type Props = {
  nome?: string;
  preco?: string;
  checkout?: string;
  texto?: string;
  classeBotao?: string;
};

export default function BarraCompra({ nome = "Kit da agência pequena", preco = KIT.preco, checkout, texto = "Quero o kit", classeBotao = "" }: Props) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const botoes = Array.from(document.querySelectorAll<HTMLElement>("[data-cta]"));
    if (!botoes.length) return;
    const naTela = new Set<Element>();
    const primeiro = botoes[0];

    const decidir = () => {
      const passouDoPrimeiro = primeiro.getBoundingClientRect().bottom < 0;
      setVisivel(passouDoPrimeiro && naTela.size === 0);
    };

    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) naTela.add(e.target);
        else naTela.delete(e.target);
      }
      decidir();
    });
    botoes.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visivel}
      inert={!visivel}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] transition-opacity duration-200 md:hidden ${
        visivel ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="leading-tight">
          <span className="block text-[13px] text-black/60">{nome}</span>
          <span className="font-display text-2xl font-black tracking-[-0.02em]">{preco}</span>
        </p>
        <BotaoCheckout texto={texto} marcar={false} checkout={checkout} className={`min-h-12 shrink-0 px-6 ${classeBotao}`} />
      </div>
    </div>
  );
}
