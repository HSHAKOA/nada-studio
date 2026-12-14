"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { movimentoLiberado } from "@/lib/motion";

// Celular com a conversa do golpe do falso parente. As mensagens chegam uma a
// uma e o carimbo GOLPE cai por cima: é a cena que o anúncio mostra, contada
// em 2 segundos. Sem movimento liberado, tudo aparece parado e completo.
export default function ChatAlerta() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!raiz.current || !movimentoLiberado()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.from("[data-bolha]", { y: 18, opacity: 0, duration: 0.45, stagger: 0.55, ease: "expo.out" })
        .from("[data-digitando]", { opacity: 0, duration: 0.2 }, "-=0.2")
        .from("[data-carimbo]", { scale: 2.2, opacity: 0, rotate: -4, duration: 0.35, ease: "power3.in" }, "+=0.35");
    }, raiz);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={raiz} className="relative mx-auto w-full max-w-[340px]">
      <div className="rounded-[44px] bg-[#05101c] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8),inset_0_0_0_2px_rgba(255,255,255,0.08)]">
        <div className="overflow-hidden rounded-[34px] bg-[#ece5dd]">
          <div className="flex items-center gap-3 bg-[#075e54] px-4 pt-7 pb-3 text-white">
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-white/25 text-[15px] font-bold">?</span>
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold">Número desconhecido</span>
              <span className="block text-[12px] text-white/75">online</span>
            </span>
          </div>
          <div className="space-y-2.5 px-3 pt-4 pb-6 text-[15px] leading-snug text-[#111]">
            <p data-bolha className="max-w-[85%] rounded-[4px_16px_16px_16px] bg-white px-3.5 py-2.5 shadow-sm">
              Oi mãe, troquei de número. Salva esse aqui
            </p>
            <p data-bolha className="max-w-[85%] rounded-[4px_16px_16px_16px] bg-white px-3.5 py-2.5 shadow-sm">
              Meu app do banco travou e eu preciso pagar um boleto hoje
            </p>
            <p data-bolha className="max-w-[85%] rounded-[4px_16px_16px_16px] bg-white px-3.5 py-2.5 shadow-sm">
              Faz um Pix pra mim? Te devolvo amanhã cedo
            </p>
            <p data-digitando className="text-[12px] text-black/45">digitando...</p>
          </div>
        </div>
      </div>
      <p
        data-carimbo
        aria-label="Isso é golpe"
        className="absolute right-[-6px] bottom-[18%] rotate-[-10deg] rounded-xl border-[6px] border-[#e10600] bg-white/95 px-4 py-1 font-display text-[44px] font-black tracking-[0.04em] text-[#e10600] shadow-lg"
      >
        GOLPE
      </p>
    </div>
  );
}
