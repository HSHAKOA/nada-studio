"use client";

import { useEffect, useState } from "react";
import BotaoVenda from "@/components/venda/BotaoVenda";

// Barra de compra fixa do celular, na cor da página de venda. Mesma regra da
// BarraCompra: aparece depois do primeiro botão e some quando outro botão de
// compra está na tela.
type Props = { preco: string; checkout: string; texto: string; rotulo: string; fundo?: string; destaque?: string };

export default function BarraVenda({ preco, checkout, texto, rotulo, fundo = "bg-[#0b2e2f]", destaque = "text-[#facc15]" }: Props) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const botoes = Array.from(document.querySelectorAll<HTMLElement>("[data-cta]"));
    if (!botoes.length) return;
    const naTela = new Set<Element>();
    const primeiro = botoes[0];
    const decidir = () => setVisivel(primeiro.getBoundingClientRect().bottom < 0 && naTela.size === 0);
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
      className={`fixed inset-x-0 bottom-0 z-40 ${fundo} px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] text-white shadow-[0_-8px_24px_rgba(0,0,0,0.25)] transition-opacity duration-200 md:hidden ${
        visivel ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="leading-tight">
          <span className="block text-[12px] font-bold uppercase tracking-wide text-white/70">{rotulo}</span>
          <span className={`text-[28px] font-black ${destaque}`}>{preco}</span>
        </p>
        <BotaoVenda texto={texto} checkout={checkout} marcar={false} className="min-h-13 shrink-0 px-5 py-3 text-[15px]" />
      </div>
    </div>
  );
}
