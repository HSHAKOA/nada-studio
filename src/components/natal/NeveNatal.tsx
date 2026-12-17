"use client";

import { usePathname } from "next/navigation";
import NeveCeia from "@/components/misterio/NeveCeia";
import { COR_NATAL, NATAL } from "@/lib/natal";

// Neve da temporada nas páginas institucionais: cristais vermelhos e pretos,
// poucos e leves, numa camada fixa por cima do conteúdo (sem clique, abaixo
// do cabeçalho e do menu). A home tem a neve própria do hero; as páginas de
// venda têm o desenho delas e ficam de fora. Sem movimento: nada é desenhado.
const FORA = ["/", "/misterio-da-ceia", "/kit-confeiteira", "/kit-agencia", "/planilha-consultorio", "/kit-desenho-natal", "/kit-anti-golpe", "/planilha-mei"];

export default function NeveNatal() {
  const caminho = usePathname();
  if (!NATAL) return null;
  const limpo = caminho.replace(/\/+$/, "") || "/";
  if (FORA.includes(limpo)) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30">
      <NeveCeia tipo="cristal" cor={COR_NATAL.vermelho} densidade={0.6} alfa={0.55} />
      <NeveCeia tipo="cristal" cor="#000" densidade={0.45} alfa={0.35} />
    </div>
  );
}
