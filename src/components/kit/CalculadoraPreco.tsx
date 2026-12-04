"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CALCULADORA } from "@/data/kit-confeiteira";
import { movimentoLiberado } from "@/lib/motion";

type Valores = Record<(typeof CALCULADORA.campos)[number]["id"], number>;

const INICIAIS = Object.fromEntries(CALCULADORA.campos.map((c) => [c.id, c.padrao])) as Valores;

// A conta da planilha do kit: (ingredientes + embalagem) com 15% de gastos da
// cozinha, dividido por (1 - margem). Devolve o preço e o lucro por unidade.
function precoSugerido({ ingredientes, embalagem, margem }: Valores): { preco: number; lucro: number } | null {
  const custo = (ingredientes + embalagem) * (1 + CALCULADORA.extras);
  const m = margem / 100;
  if (!(custo > 0) || !(m >= 0) || m >= 0.95) return null;
  const preco = custo / (1 - m);
  return { preco, lucro: preco - custo };
}

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const suave = (t: number) => 1 - Math.pow(1 - t, 3);

// O número do resultado conta até o valor na primeira vez que aparece na
// tela (0,9 s) e desliza até o novo valor quando um campo muda (0,35 s).
// requestAnimationFrame puro, sem biblioteca, escrevendo direto no texto do
// número: o React não renderiza de novo a cada quadro. O React continua dono
// do valor final (é ele que aparece sem JS e sem movimento liberado).
type Animacao = { quadro: number; atual: number | null; revelado: boolean };

function escrever(el: HTMLElement | null, v: number) {
  const texto = el?.firstChild;
  if (texto) texto.nodeValue = brl(v);
}

function animar(el: HTMLElement | null, estado: Animacao, de: number, ate: number, ms: number) {
  cancelAnimationFrame(estado.quadro);
  const inicio = performance.now();
  escrever(el, de);
  const passo = (agora: number) => {
    const t = Math.min(1, (agora - inicio) / ms);
    estado.atual = de + (ate - de) * suave(t);
    escrever(el, t < 1 ? estado.atual : ate);
    if (t < 1) estado.quadro = requestAnimationFrame(passo);
  };
  estado.quadro = requestAnimationFrame(passo);
}

function useNumeroAnimado(alvo: number | null) {
  const ref = useRef<HTMLParagraphElement>(null);
  const estado = useRef<Animacao>({ quadro: 0, atual: alvo, revelado: false });

  // Primeira aparição.
  useEffect(() => {
    const el = ref.current;
    const s = estado.current;
    if (!el || !movimentoLiberado()) {
      s.revelado = true;
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        s.revelado = true;
        if (s.atual !== null) animar(el, s, 0, s.atual, 900);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(s.quadro);
    };
  }, []);

  // Campo mudou. Antes da pintura, pra não piscar o valor final.
  useLayoutEffect(() => {
    const s = estado.current;
    const de = s.atual;
    cancelAnimationFrame(s.quadro);
    s.atual = alvo;
    if (alvo === null || de === null || !s.revelado || !movimentoLiberado()) return;
    animar(ref.current, s, de, alvo, 350);
  }, [alvo]);

  return ref;
}

// Área de decisão: nada se move. Campos um por linha no celular, três lado a
// lado a partir de 768. O resultado é texto vivo (aria-live) pra leitor de tela.
export default function CalculadoraPreco() {
  const [valores, setValores] = useState<Valores>(INICIAIS);
  const conta = precoSugerido(valores);
  const resultado = conta?.preco ?? null;
  const numeroRef = useNumeroAnimado(resultado);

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
                aria-label={campo.rotulo}
                className="min-h-11 w-full bg-transparent text-lg font-medium text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              {campo.sufixo && <span className="text-white/55">{campo.sufixo}</span>}
            </span>
          </label>
        ))}
      </div>

      <div className="mt-10 border-t border-white/15 pt-8">
        <p className="text-[13px] uppercase tracking-[0.14em] text-white/60">Preço sugerido por unidade</p>
        <p
          ref={numeroRef}
          aria-hidden
          className="mt-2 font-display text-[clamp(44px,8vw,112px)] font-black leading-[0.95] tracking-[-0.04em] tabular-nums"
        >
          {resultado === null ? "Confira os números" : brl(resultado)}
        </p>
        <p aria-live="polite" className="sr-only">
          {conta === null ? "Confira os números" : `Preço sugerido: ${brl(conta.preco)}. Lucro por unidade: ${brl(conta.lucro)}.`}
        </p>
        {conta && (
          <p className="mt-3 text-[17px] text-white/80">
            Lucro por unidade: <span className="font-medium tabular-nums">{brl(conta.lucro)}</span>
          </p>
        )}
        <p className="prose-measure mt-4 text-[15px] text-white/65">{CALCULADORA.nota}</p>
      </div>
    </div>
  );
}
