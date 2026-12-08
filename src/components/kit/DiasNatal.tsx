"use client";

import { useSyncExternalStore } from "react";

// Contagem real até o Natal, calculada no aparelho de quem visita. Some depois
// da data, pra nunca mostrar urgência falsa.
type Props = {
  dia?: 24 | 25;
  depois: string;
  cor?: string;
  className?: string;
};

function nada() {
  return () => {};
}

function diasAte(dia: number): number | null {
  const hoje = new Date();
  const alvo = new Date(hoje.getFullYear(), 11, dia);
  const inicio = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const d = Math.round((alvo.getTime() - inicio.getTime()) / 86400000);
  return d >= 1 && d <= 60 ? d : null;
}

export default function DiasNatal({ dia = 25, depois, cor, className = "" }: Props) {
  const faltam = useSyncExternalStore(
    nada,
    () => diasAte(dia),
    () => null,
  );

  if (faltam === null) return null;
  const quando = dia === 24 ? "pra ceia" : "pro Natal";
  const conta = faltam === 1 ? `Falta 1 dia ${quando}.` : `Faltam ${faltam} dias ${quando}.`;
  return (
    <p className={`mt-4 text-[16px] font-bold ${className}`} style={cor ? { color: cor } : undefined}>
      {conta} {depois}
    </p>
  );
}
