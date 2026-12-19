"use client";

import { useState } from "react";
import { CALCULADORA } from "@/data/preco-certo-2027";

type Valores = Record<(typeof CALCULADORA.campos)[number]["id"], number>;

const INICIAIS = Object.fromEntries(CALCULADORA.campos.map((c) => [c.id, c.padrao])) as Valores;

// A conta da aba Preço dos produtos da Planilha do preço certo 2027: custo
// total = material + horas x custo da hora; mínimo = custo ÷ (1 − taxa);
// sugerido = custo ÷ (1 − margem − taxa). O imposto fica só na planilha.
function precoDoItem({ material, horas, hora, margem, taxa }: Valores) {
  const custo = material + horas * hora;
  const m = margem / 100;
  const t = taxa / 100;
  if (![custo, m, t].every(Number.isFinite) || material < 0 || horas < 0 || hora < 0 || m < 0 || t < 0 || m + t >= 1) return null;
  return { custo, minimo: custo / (1 - t), sugerido: custo / (1 - m - t) };
}

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Mesmo desenho da CalculadoraSobra: sem animação, o número muda na hora e o
// resultado vai em texto vivo (aria-live) pra leitor de tela.
export default function CalculadoraPrecoCerto() {
  const [valores, setValores] = useState<Valores>(INICIAIS);
  const conta = precoDoItem(valores);

  return (
    <div data-escuro className="mt-16 bg-black p-8 text-white md:p-12">
      <h3 className="max-w-xl text-[clamp(24px,2.8vw,34px)]">{CALCULADORA.titulo}</h3>
      <p className="prose-measure mt-3 text-white/70">{CALCULADORA.texto}</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {CALCULADORA.campos.map((campo) => (
          <label key={campo.id} className="flex flex-col gap-2">
            <span className="text-[15px] text-white/70">{campo.rotulo}</span>
            <span className="flex min-h-12 items-center gap-2 border border-white/25 px-4 focus-within:border-white">
              {campo.prefixo && <span className="text-white/55">{campo.prefixo}</span>}
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={campo.passo}
                value={Number.isFinite(valores[campo.id]) ? valores[campo.id] : ""}
                onChange={(e) =>
                  setValores((atual) => ({ ...atual, [campo.id]: e.target.value === "" ? NaN : Number(e.target.value) }))
                }
                aria-label={campo.rotulo}
                className="min-h-11 w-full bg-transparent text-lg font-medium text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              {campo.sufixo && <span className="text-white/55">{campo.sufixo}</span>}
            </span>
          </label>
        ))}
      </div>

      <div className="mt-10 border-t border-white/15 pt-8">
        <p className="text-[13px] uppercase tracking-[0.14em] text-white/60">Preço sugerido</p>
        <p aria-hidden className="mt-2 font-display text-[clamp(44px,8vw,112px)] font-black leading-[0.95] tracking-[-0.04em] tabular-nums">
          {conta === null ? "Confira os números" : brl(conta.sugerido)}
        </p>
        <p aria-live="polite" className="sr-only">
          {conta === null
            ? "Confira os números"
            : `Custo total: ${brl(conta.custo)}. Preço mínimo: ${brl(conta.minimo)}. Preço sugerido: ${brl(conta.sugerido)}.`}
        </p>
        {conta && (
          <p className="mt-3 text-[17px] text-white/80">
            Custo total <span className="font-medium tabular-nums">{brl(conta.custo)}</span>. Abaixo de{" "}
            <span className="font-medium tabular-nums">{brl(conta.minimo)}</span>, a venda dá prejuízo.
          </p>
        )}
        <p className="prose-measure mt-4 text-[15px] text-white/65">{CALCULADORA.nota}</p>
      </div>
    </div>
  );
}
