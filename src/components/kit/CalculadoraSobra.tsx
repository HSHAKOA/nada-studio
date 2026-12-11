"use client";

import { useState } from "react";
import { CALCULADORA } from "@/data/planilha-consultorio";

type Valores = Record<(typeof CALCULADORA.campos)[number]["id"], number>;

const INICIAIS = Object.fromEntries(CALCULADORA.campos.map((c) => [c.id, c.padrao])) as Valores;

// A conta do Resumo do mês da planilha, simplificada: recebido menos gastos,
// menos a reserva pra imposto sobre o recebido.
function sobraDoMes({ atendimentos, sessao, gastos, reserva }: Valores) {
  const recebido = atendimentos * sessao;
  const imposto = recebido * (reserva / 100);
  if (![recebido, gastos, imposto].every(Number.isFinite) || recebido < 0 || gastos < 0 || reserva < 0 || reserva > 100) return null;
  return { recebido, imposto, livre: recebido - gastos - imposto };
}

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Sem animação: o número muda na hora. Campos um por linha no celular, dois
// por linha no tablet e quatro lado a lado no desktop. O resultado é texto
// vivo (aria-live) pra leitor de tela.
export default function CalculadoraSobra() {
  const [valores, setValores] = useState<Valores>(INICIAIS);
  const conta = sobraDoMes(valores);

  return (
    <div data-escuro className="mt-16 bg-black p-8 text-white md:p-12">
      <h3 className="max-w-xl text-[clamp(24px,2.8vw,34px)]">{CALCULADORA.titulo}</h3>
      <p className="prose-measure mt-3 text-white/70">{CALCULADORA.texto}</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                aria-label={campo.rotulo}
                className="min-h-11 w-full bg-transparent text-lg font-medium text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              {campo.sufixo && <span className="text-white/55">{campo.sufixo}</span>}
            </span>
          </label>
        ))}
      </div>

      <div className="mt-10 border-t border-white/15 pt-8">
        <p className="text-[13px] uppercase tracking-[0.14em] text-white/60">Livre no fim do mês</p>
        <p
          aria-hidden
          className={`mt-2 font-display text-[clamp(44px,8vw,112px)] font-black leading-[0.95] tracking-[-0.04em] tabular-nums ${conta && conta.livre < 0 ? "text-white/60" : ""}`}
        >
          {conta === null ? "Confira os números" : brl(conta.livre)}
        </p>
        <p aria-live="polite" className="sr-only">
          {conta === null
            ? "Confira os números"
            : `Recebido: ${brl(conta.recebido)}. Reserva pra imposto: ${brl(conta.imposto)}. Livre no fim do mês: ${brl(conta.livre)}.`}
        </p>
        {conta && (
          <p className="mt-3 text-[17px] text-white/80">
            Recebido <span className="font-medium tabular-nums">{brl(conta.recebido)}</span>, reserva pra imposto{" "}
            <span className="font-medium tabular-nums">{brl(conta.imposto)}</span>
          </p>
        )}
        <p className="prose-measure mt-4 text-[15px] text-white/65">{CALCULADORA.nota}</p>
      </div>
    </div>
  );
}
