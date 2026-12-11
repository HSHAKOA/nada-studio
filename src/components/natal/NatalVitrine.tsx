import Link from "next/link";
import SectionMarker from "@/components/SectionMarker";
import NadaWordmark from "@/components/NadaWordmark";
import NeveCeia from "@/components/misterio/NeveCeia";
import GorroNatal from "@/components/natal/GorroNatal";
import { NATAL_TEXTO, PRODUTOS_NATAL } from "@/lib/natal";

// Vitrine da temporada de Natal na home (#natal), logo depois dos serviços.
// Seção preta com neve branca e o logotipo de gorro; os dois produtos em
// lista editorial (fio, número, nome, texto, preço), sem cartão. Preço é área
// de decisão: nada nela se move além do fio de entrada.
export default function NatalVitrine() {
  return (
    <section id="natal" className="section section-invert relative overflow-hidden">
      <NeveCeia cor="#fff" densidade={3} alfa={0.8} />
      <div className="wrap relative">
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionMarker label={NATAL_TEXTO.marcador} number={NATAL_TEXTO.numero} />
            <h2 data-entra="titulo" className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">
              {NATAL_TEXTO.titulo}.
            </h2>
            <p className="prose-measure mt-6 text-[18px] text-white/70">{NATAL_TEXTO.lead}</p>
          </div>
          <div className="pt-10 md:col-span-5 md:flex md:justify-end">
            <span className="relative block w-[200px] text-white md:w-[300px]">
              <NadaWordmark className="w-full fill-white" />
              <GorroNatal papel="#000" />
            </span>
          </div>
        </div>

        <ol data-entra="linha" className="regua-topo mt-16">
          {PRODUTOS_NATAL.map((produto) => (
            <li key={produto.num} data-entra="linha" className="regua grid gap-3 py-10 md:grid-cols-12 md:gap-8">
              <span className="text-sm text-white/45 md:col-span-1">{produto.num}</span>
              <h3 className="text-[clamp(22px,2.6vw,32px)] md:col-span-5">{produto.nome}</h3>
              <div className="md:col-span-6 md:pt-1">
                <p className="text-[17px] text-white/70">{produto.texto}</p>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-[clamp(20px,2.4vw,26px)] font-bold">{produto.preco}</span>
                  <span className="text-[15px] text-white/55">
                    de <s>{produto.precoDe}</s>
                  </span>
                </p>
                <Link href={produto.href} className="link-u mt-2 block w-fit py-3 text-sm font-medium text-white">
                  {produto.rotulo} <span className="seta" aria-hidden>→</span>
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
