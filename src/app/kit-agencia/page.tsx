import type { Metadata } from "next";
import { metadadosDePagina } from "@/lib/metadados";
import NadaWordmark from "@/components/NadaWordmark";
import SectionMarker from "@/components/SectionMarker";
import BotaoCheckout from "@/components/kit/BotaoCheckout";
import CalculadoraHora from "@/components/kit/CalculadoraHora";
import PerguntasKit from "@/components/kit/PerguntasKit";
import { DOBRA, FECHO, GARANTIA, GRUPOS, KIT, OFERTA, ORIGEM, PASSOS } from "@/data/kit-agencia";

// Página de venda que recebe anúncio: sem menu, sem WhatsApp fixo e sem link
// pra outra página (fora o rodapé legal). Fora do sitemap e sem indexação
// enquanto o produto está em teste.
export const metadata: Metadata = {
  ...metadadosDePagina({
    titulo: "Kit da agência pequena",
    descricao:
      "Tabela de preço, proposta, contrato, briefing e relatório pra social media e agência pequena. Baseados nos arquivos que a NADA Studio usa pra fechar contrato.",
    caminho: "/kit-agencia",
  }),
  robots: { index: false, follow: false },
};

function Preco({ escuro = false }: { escuro?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className={`text-lg ${escuro ? "text-white/55" : "text-black/55"}`}>
        de <del>{KIT.ancora}</del>
      </span>
      <span className="font-display text-[clamp(32px,4.2vw,52px)] font-black leading-none tracking-[-0.03em]">
        {KIT.preco}
      </span>
    </p>
  );
}

function Entrega({ escuro = false, extra = "" }: { escuro?: boolean; extra?: string }) {
  return (
    <p className={`mt-4 text-[15px] ${escuro ? "text-white/65" : "text-black/65"}`}>
      {KIT.entrega}
      {extra && ` ${extra}`}
    </p>
  );
}

export default function KitAgenciaPage() {
  return (
    <>
      <header className="wrap flex h-16 items-center">
        <NadaWordmark className="w-[96px]" />
      </header>

      <main>
        {/* 1. Dobra: o gancho do anúncio, o resultado e o botão visível no celular sem rolar. */}
        <section className="wrap pt-6 pb-[clamp(72px,12vw,180px)] md:pt-16">
          <p className="max-w-2xl text-[18px] font-medium text-black/70 md:text-[20px]">{DOBRA.gancho}</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(42px,6.5vw,78px)] font-black leading-[1.02] tracking-[-0.035em]">
            {DOBRA.titulo}
          </h1>
          <p className="prose-measure mt-6 text-[18px] text-black/70 md:text-[20px]">{DOBRA.sub}</p>
          <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
            <Preco />
            <BotaoCheckout className="self-start" />
          </div>
          <Entrega />
        </section>

        {/* 2. Como funciona */}
        <section className="section section-encosta border-t border-black/10">
          <div className="wrap">
            <SectionMarker label="Como funciona" number="002" />
            <h2 data-entra="titulo" className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">
              Três passos, nenhum programa novo.
            </h2>
            <ol className="regua-topo mt-12 grid md:grid-cols-3 md:divide-x md:divide-black/15" data-entra="linha">
              {PASSOS.map((passo, i) => (
                <li key={passo.titulo} className="regua py-8 md:px-6 md:first:pl-0 md:last:pr-0 md:after:hidden">
                  <span className="text-[13px] tabular-nums text-black/45">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 text-[clamp(22px,2.6vw,32px)] font-display font-bold leading-[1.05] tracking-[-0.02em]">
                    {passo.titulo}
                  </p>
                  <p className="mt-2 text-[17px] text-black/70">{passo.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Entregáveis, com a conta da planilha funcionando (peça de destaque). */}
        <section className="section pt-0">
          <div className="wrap">
            <SectionMarker label="O que vem" number="003" />
            <h2 data-entra="titulo" className="max-w-3xl text-[clamp(32px,4.2vw,52px)]">
              15 arquivos, na ordem em que o cliente chega.
            </h2>
            <div className="mt-12 flex flex-col gap-12">
              {GRUPOS.map((grupo) => (
                <div key={grupo.nome} className="md:grid md:grid-cols-12 md:gap-6">
                  <h3 className="mb-4 text-[clamp(22px,2.6vw,32px)] md:col-span-3 md:mb-0">{grupo.nome}</h3>
                  <ul className="regua-topo md:col-span-9" data-entra="linha">
                    {grupo.itens.map(([numero, nome, ganho]) => (
                      <li key={nome} className="regua grid grid-cols-[4.5rem_1fr] gap-4 py-5 last:after:hidden">
                        <span className="pt-1 text-[13px] tabular-nums text-black/45">{numero}</span>
                        <span>
                          <span className="block text-[17px] font-medium">{nome}</span>
                          <span className="mt-1 block text-[15px] text-black/65">{ganho}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <CalculadoraHora />
          </div>
        </section>

        {/* 4. Prova: de onde vem cada peça. Sem depoimento inventado. */}
        <section className="section pt-0">
          <div className="wrap md:grid md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5">
              <SectionMarker label="De onde vem" number="004" />
              <h2 data-entra="titulo" className="text-[clamp(32px,4.2vw,52px)]">
                {ORIGEM.titulo}
              </h2>
            </div>
            <div className="mt-8 md:col-span-6 md:col-start-7 md:mt-0">
              <p className="text-[17px] text-black/75">{ORIGEM.texto}</p>
              <ul className="regua-topo mt-6" data-entra="linha">
                {ORIGEM.itens.map((item) => (
                  <li key={item} className="regua py-4 text-[17px] text-black/70">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Oferta: área de decisão, nada se move. */}
        <section id="oferta" className="section pt-0 scroll-mt-8">
          <div className="wrap">
            <div className="border border-black p-8 md:grid md:grid-cols-12 md:gap-6 md:p-12">
              <div className="md:col-span-6">
                <SectionMarker label="Oferta" number="005" estatico />
                <h2 className="text-[clamp(32px,4.2vw,52px)]">{OFERTA.titulo}</h2>
                <ul className="mt-8 flex flex-col gap-3">
                  {OFERTA.inclui.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[17px]">
                      <span aria-hidden className="font-bold">✓</span>
                      <span className="text-black/75">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:col-span-6 md:mt-0 md:border-l md:border-black/15 md:pl-10">
                <Preco />
                <p className="mt-2 text-[15px] text-black/60">{OFERTA.rotuloPreco}</p>
                <BotaoCheckout className="mt-8 w-full" />
                <Entrega />
                <p className="mt-6 border-t border-black/10 pt-6 text-[15px] text-black/70">
                  No checkout dá pra levar junto o <strong className="font-medium text-black">{OFERTA.bump.nome}</strong> por{" "}
                  {OFERTA.bump.preco}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Garantia */}
        <section className="section pt-0">
          <div className="wrap md:grid md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <SectionMarker label="Garantia" number="006" />
              <h2 data-entra="titulo" className="text-[clamp(32px,4.2vw,52px)]">
                {GARANTIA.titulo}
              </h2>
              <p className="prose-measure mt-4 text-[18px] text-black/70">{GARANTIA.texto}</p>
            </div>
          </div>
        </section>

        {/* 7. Perguntas e chamada final */}
        <section className="section pt-0">
          <div className="wrap">
            <SectionMarker label="Perguntas" number="007" />
            <h2 data-entra="titulo" className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">
              O que todo mundo pergunta antes de comprar.
            </h2>
            <PerguntasKit />
          </div>
        </section>

        <section className="section section-invert">
          <div className="wrap text-center">
            <h2 className="mx-auto max-w-4xl text-[clamp(44px,8vw,112px)] font-black leading-[0.95] tracking-[-0.04em]">
              {FECHO.titulo}
            </h2>
            <div className="mt-10 flex justify-center">
              <Preco escuro />
            </div>
            <div className="mt-8">
              <BotaoCheckout />
            </div>
            <div className="mx-auto max-w-xl">
              <Entrega escuro extra="Garantia de 7 dias." />
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap flex flex-col gap-2 py-8 text-[13px] text-black/60 md:flex-row md:items-center md:justify-between">
        <span>NADA Studio</span>
        <span className="flex gap-6">
          <a href="/politica-de-privacidade" className="link-u inline-flex min-h-11 items-center">
            Política de privacidade
          </a>
          <a href="/termos-de-uso" className="link-u inline-flex min-h-11 items-center">
            Termos de uso
          </a>
        </span>
      </footer>
    </>
  );
}
