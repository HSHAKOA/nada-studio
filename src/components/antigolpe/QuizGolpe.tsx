"use client";

import { useState } from "react";
import { QUIZ } from "@/data/kit-anti-golpe";

// "Golpe ou seguro?": três mensagens reais de golpe e uma segura. A pessoa
// escolhe e vê o sinal de alerta. Mostra, na prática, o que o kit ensina.
export default function QuizGolpe() {
  const [respostas, setRespostas] = useState<Record<number, "golpe" | "seguro">>({});

  return (
    <ol className="mt-10 grid gap-4 md:grid-cols-2">
      {QUIZ.map((item, i) => {
        const escolha = respostas[i];
        const acertou = escolha && (escolha === "golpe") === item.golpe;
        return (
          <li key={item.mensagem} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50">{item.canal}</p>
            <p className="mt-3 rounded-[4px_16px_16px_16px] bg-white px-4 py-3 text-[16px] leading-snug text-[#111]">{item.mensagem}</p>
            {!escolha ? (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRespostas((r) => ({ ...r, [i]: "golpe" }))}
                  className="min-h-12 rounded-full bg-[#e10600] text-[15px] font-black uppercase tracking-wide text-white transition-transform active:scale-[0.97]"
                >
                  É golpe
                </button>
                <button
                  type="button"
                  onClick={() => setRespostas((r) => ({ ...r, [i]: "seguro" }))}
                  className="min-h-12 rounded-full border-2 border-white/40 text-[15px] font-black uppercase tracking-wide text-white transition-transform active:scale-[0.97]"
                >
                  É seguro
                </button>
              </div>
            ) : (
              <div aria-live="polite" className="mt-4">
                <p className={`text-[17px] font-black ${acertou ? "text-[#4ade80]" : "text-[#ffd400]"}`}>
                  {acertou ? "Acertou." : "Quase."} {item.golpe ? "É golpe." : "É seguro."}
                </p>
                <p className="mt-1 text-[15px] leading-snug text-white/80">{item.explicacao}</p>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
