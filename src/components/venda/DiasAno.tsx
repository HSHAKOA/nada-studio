"use client";

import { useSyncExternalStore } from "react";

// Contagem real até o primeiro dia do ano que vem, calculada no aparelho de
// quem visita. Só aparece nos últimos 45 dias do ano e some em 1º de janeiro:
// nunca reinicia, nunca mostra urgência falsa.
type Props = { className?: string };

function nada() {
  return () => {};
}

function contagem(): { dias: number; ano: number } | null {
  const hoje = new Date();
  const ano = hoje.getFullYear() + 1;
  const inicio = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const dias = Math.round((new Date(ano, 0, 1).getTime() - inicio.getTime()) / 86400000);
  return dias >= 1 && dias <= 45 ? { dias, ano } : null;
}

let ultimo: ReturnType<typeof contagem> = null;
function ler() {
  const novo = contagem();
  if (novo?.dias !== ultimo?.dias || novo?.ano !== ultimo?.ano) ultimo = novo;
  return ultimo;
}

export default function DiasAno({ className = "" }: Props) {
  const c = useSyncExternalStore(nada, ler, () => null);
  if (c === null) return null;
  const falta = c.dias === 1 ? `Falta 1 dia pra ${c.ano}.` : `Faltam ${c.dias} dias pra ${c.ano}.`;
  return (
    <p className={`text-[15px] font-black ${className}`}>
      {falta} Comece o ano sabendo quanto sobra.
    </p>
  );
}
