import type { CSSProperties } from "react";

// Gorro de Natal em preto e branco, desenhado pra pousar na ponta direita do
// N do logotipo. Tinta = currentColor (preto no claro, branco no escuro);
// papel = a cor do fundo, na barra e no pompom. Decorativo: aria-hidden e sem
// clique. Posição em % da caixa do logotipo (viewBox 2569 × 1285, ponta do N
// em x ≈ 31%, y ≈ 0).
type Props = { papel?: string; className?: string; style?: CSSProperties };

export default function GorroNatal({ papel = "#fff", className = "", style }: Props) {
  return (
    <svg
      viewBox="0 0 100 86"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute ${className}`}
      style={{ left: "18%", top: "-30%", width: "27%", transform: "rotate(-14deg)", ...style }}
    >
      <path
        d="M15 64 C 18 40, 32 14, 56 10 C 71 8, 82 15, 87 29 C 80 24, 71 24, 67 30 C 63 38, 66 52, 71 64 Z"
        fill="currentColor"
      />
      <rect x="7" y="58" width="72" height="19" rx="9.5" fill={papel} stroke="currentColor" strokeWidth="3.5" />
      <circle cx="87" cy="30" r="9" fill={papel} stroke="currentColor" strokeWidth="3.5" />
    </svg>
  );
}
