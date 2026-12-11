import { GORRO_NATAL } from "@/lib/natal";

// Gorro de Natal pousado na ponta do N do logotipo. Imagem e posição em
// src/lib/natal.ts (GORRO_NATAL): pra trocar o desenho, só a imagem muda.
// Decorativo: alt vazio, aria-hidden e sem clique. <img> simples porque o
// export estático não otimiza imagem e o arquivo já vem no tamanho de uso.
export default function GorroNatal({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={GORRO_NATAL.src}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      className={`pointer-events-none absolute h-auto select-none ${className}`}
      style={{
        left: GORRO_NATAL.esquerda,
        top: GORRO_NATAL.topo,
        width: GORRO_NATAL.largura,
        transform: `rotate(${GORRO_NATAL.giro})`,
      }}
    />
  );
}
