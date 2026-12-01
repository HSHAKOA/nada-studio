"use client";

import { useState } from "react";
import { CALCULADORA } from "@/data/kit-agencia";

type Valores = Record<(typeof CALCULADORA.campos)[number]["id"], number>;

const INICIAIS = Object.fromEntries(CALCULADORA.campos.map((c) => [c.id, c.padrao])) as Valores;

// A conta da aba "Seu custo" da planilha 01:
// ((meta + custos) / horas do mês) / (1 - imposto) * (1 + margem).
function valorHora({ meta, custos, horas }: Valores): number | null {
  const horasMes = horas * CALCULADORA.semanasPorMes;
  if (!(horasMes > 0) || meta < 0 || custos < 0) return null;
  return ((meta + custos) / horasMes / (1 - CALCULADORA.imposto)) * (1 + CALCULADORA.margem);
}

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Área de decisão: nada se move. Campos um por linha no celular, três lado a
// lado a partir de 768. O resultado é texto vivo (aria-live) pra leitor de tela.
export default function CalculadoraHora() {
  const [valores, setValores] = useState<Valores>(INICIAIS);
  const resultado = valorHora(valores);

  return (
    <div data-escuro className="mt-16 bg-black p-8 text-white md:p-12">
      <h3 className="max-w-xl text-[clamp(24px,2.8vw,34px)]">{CALCULADORA.titulo}</h3>
      <p className="prose-measure mt-3 text-white/70">{CALCULADORA.texto}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {CALCULADORA.campos.map((campo) => (
          <label key={campo.id} className="flex flex-col gap-2">
            <span className="text-[15px] text-white/70">{campo.rotulo}</span>
            <span className="flex min-h-12 items-center gap-2 border border-white/25 px-4 focus-within:border-white">
              {campo.prefixo && <span className="text-white/55">{campo.prefixo}</span>}
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={campo.passo}
                value={Number.isFinite(valores[campo.id]) ? valores[campo.id] : ""}
                onChange={(e) =>
                  setValores((atual) => ({ ...atual, [campo.id]: e.target.value === "" ? NaN : Number(e.target.value) }))
                }
                className="min-h-11 w-full bg-transparent text-lg font-medium text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </span>
          </label>
        ))}
      </div>

      <div className="mt-10 border-t border-white/15 pt-8">
        <p className="text-[13px] uppercase tracking-[0.14em] text-white/60">Seu valor-hora mínimo</p>
        <p aria-live="polite" className="mt-2 font-display text-[clamp(44px,8vw,112px)] font-black leading-[0.95] tracking-[-0.04em] tabular-nums">
          {resultado === null ? "Preencha as horas" : brl(resultado)}
        </p>
        <p className="prose-measure mt-4 text-[15px] text-white/65">{CALCULADORA.nota}</p>
      </div>
    </div>
  );
}
