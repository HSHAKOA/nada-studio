"use client";

import { useState } from "react";
import { PERGUNTAS } from "@/data/kit-agencia";

// O mesmo acordeão do FAQ do site (classes faq-*), com as perguntas do kit.
// As respostas ficam no HTML mesmo fechadas.
type Pergunta = { q: string; a: string };

export default function PerguntasKit({ perguntas = PERGUNTAS }: { perguntas?: Pergunta[] }) {
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <div className="mt-14 divide-y divide-black/10 border-y border-black/10">
      {perguntas.map((item, i) => {
        const estaAberta = aberta === i;
        const respostaId = `kit-resposta-${i}`;
        return (
          <div key={item.q}>
            <h3 className="font-sans text-base font-normal leading-normal tracking-normal">
              <button
                type="button"
                onClick={() => setAberta(estaAberta ? null : i)}
                aria-expanded={estaAberta}
                aria-controls={respostaId}
                className="faq-pergunta flex min-h-11 w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
              >
                <span className="faq-texto text-lg font-medium">{item.q}</span>
                <span aria-hidden className="faq-sinal shrink-0 text-2xl font-light">
                  +
                </span>
              </button>
            </h3>
            <div
              id={respostaId}
              className="grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ gridTemplateRows: estaAberta ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p
                  className="prose-measure pb-6 text-black/70 transition-opacity duration-300"
                  style={{ opacity: estaAberta ? 1 : 0, transitionDelay: estaAberta ? "80ms" : "0ms" }}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
