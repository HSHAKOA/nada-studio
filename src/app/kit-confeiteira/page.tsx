import type { Metadata } from "next";
import { metadadosDePagina } from "@/lib/metadados";
import NadaWordmark from "@/components/NadaWordmark";
import SectionMarker from "@/components/SectionMarker";
import BarraCompra from "@/components/kit/BarraCompra";
import BotaoCheckout from "@/components/kit/BotaoCheckout";
import CalculadoraPreco from "@/components/kit/CalculadoraPreco";
import PerguntasKit from "@/components/kit/PerguntasKit";
import {
  AMOSTRA,
  CHECKOUT,
  DOBRA,
  FECHO,
  GARANTIA,
  GRUPOS,
  KIT,
  OFERTA,
  ORIGEM,
  PASSOS,
  PERGUNTAS,
} from "@/data/kit-confeiteira";

// Página de venda de Natal que recebe anúncio, no molde do /kit-agencia: sem
// menu, sem WhatsApp fixo e sem link pra outra página (fora o rodapé legal).
// Fora do sitemap e sem indexação enquanto o produto está em teste.
//
// Produto montado depois da 1ª venda: a página promete entrega em até 24 h,
// nunca acesso na hora. Sem foto: a amostra do cardápio é desenhada em HTML.
// O vermelho é só do selo de Natal e da amostra; dobra, oferta e chamada final
// não animam (áreas de decisão).
export const metadata: Metadata = {
  ...metadadosDePagina({
    titulo: "Kit encomendas de Natal da confeiteira",
    descricao:
      "Cardápio de Natal editável no Canva e planilha que calcula o preço de panetone, chocotone, pavê e cesta. Pra confeiteira abrir as encomendas de Natal.",
    caminho: "/kit-confeiteira",
  }),
  robots: { index: false, follow: false },
};

const VERMELHO = "#c8102e";

function Preco({ escuro = false }: { escuro?: boolean }) {
  return (
    <p
      className={`font-display text-[clamp(32px,4.2vw,52px)] font-black leading-none tracking-[-0.03em] ${escuro ? "text-white" : ""}`}
    >
      {KIT.preco}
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

function AmostraCardapio() {
  return (
    <figure className="mx-auto max-w-sm">
      <div className="border-4 p-7 md:p-9" style={{ borderColor: VERMELHO }}>
        <p className="text-[13px] font-medium uppercase tracking-[0.14em]" style={{ color: VERMELHO }}>
          Cardápio
        </p>
        <p className="mt-2 font-display text-[clamp(28px,3.4vw,40px)] font-black leading-[1.02] tracking-[-0.03em]">
          {AMOSTRA.titulo}
        </p>
        <p className="mt-3 text-[14px] text-black/60">{AMOSTRA.prazo}</p>
        <ul className="mt-6 border-t border-black/15">
          {AMOSTRA.itens.map(([nome, preco]) => (
            <li key={nome} className="flex items-baseline justify-between gap-4 border-b border-black/15 py-3.5">
              <span className="text-[16px]">{nome}</span>
              <span className="shrink-0 font-medium tabular-nums">{preco}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[13px] text-black/50">{AMOSTRA.rodape}</p>
      </div>
      <figcaption className="mt-3 text-[13px] text-black/55">
        Exemplo de página do cardápio. No Canva você troca itens, fotos, preços e cores.
      </figcaption>
    </figure>
  );
}

export default function KitConfeiteiraPage() {
  return (
    <>
      <header className="wrap flex h-16 items-center">
        <NadaWordmark className="w-[96px]" />
      </header>

      <main>
        {/* 1. Dobra: selo de Natal, gancho do anúncio e botão visível no celular sem rolar. */}
        <section className="wrap pt-6 pb-[clamp(72px,12vw,180px)] md:pt-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-7">
            <p
              className="inline-block px-3 py-1 text-[13px] font-bold uppercase tracking-[0.14em] text-white"
              style={{ backgroundColor: VERMELHO }}
            >
              {DOBRA.selo}
            </p>
            <p className="mt-5 max-w-2xl text-[18px] font-medium text-black/70 md:text-[20px]">{DOBRA.gancho}</p>
            <h1 className="mt-4 max-w-4xl text-[clamp(42px,6.5vw,78px)] font-black leading-[1.02] tracking-[-0.035em] lg:text-[clamp(52px,5vw,70px)]">
              {DOBRA.titulo}
            </h1>
            <p className="prose-measure mt-6 text-[18px] text-black/70 md:text-[20px]">{DOBRA.sub}</p>
            <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
              <Preco />
              <BotaoCheckout checkout={CHECKOUT} texto={KIT.botao} className="self-start" />
            </div>
            <Entrega />
          </div>
          <div className="mt-12 lg:col-span-5 lg:mt-0">
            <AmostraCardapio />
          </div>
        </section>

        {/* 2. Como funciona */}
        <section className="section section-encosta border-t border-black/10">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="Como funciona" number="002" estatico />
            <h2 className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">Três passos, nenhum programa pago.</h2>
            <ol className="regua-topo mt-12 grid md:grid-cols-3 md:divide-x md:divide-black/15">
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

        {/* 3. Entregáveis e a conta da planilha funcionando. */}
        <section className="section pt-0">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="O que vem" number="003" estatico />
            <h2 className="max-w-3xl text-[clamp(32px,4.2vw,52px)]">Do cardápio ao último pedido do dia 24.</h2>
            <div className="mt-12 flex flex-col gap-14">
              {GRUPOS.map((grupo) => (
                <div key={grupo.nome} className="md:grid md:grid-cols-12 md:gap-6">
                  <h3 className="mb-4 text-[clamp(22px,2.6vw,32px)] md:col-span-3 md:mb-0">{grupo.nome}</h3>
                  <ul className="regua-topo md:col-span-9">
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
            <CalculadoraPreco />
          </div>
        </section>

        {/* 4. Como é feito. Sem depoimento inventado. */}
        <section className="section pt-0">
          <div className="wrap md:grid md:grid-cols-12 md:gap-6" data-entra="fade">
            <div className="md:col-span-5">
              <SectionMarker label="Como é feito" number="004" estatico />
              <h2 className="text-[clamp(32px,4.2vw,52px)]">{ORIGEM.titulo}</h2>
            </div>
            <div className="mt-8 md:col-span-6 md:col-start-7 md:mt-0">
              <p className="text-[17px] text-black/75">{ORIGEM.texto}</p>
              <ul className="regua-topo mt-6">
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
            <div className="border-2 p-8 md:grid md:grid-cols-12 md:gap-6 md:p-12" style={{ borderColor: VERMELHO }}>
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
                <BotaoCheckout checkout={CHECKOUT} texto={KIT.botao} className="mt-8 w-full" />
                <Entrega />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Garantia */}
        <section className="section pt-0">
          <div className="wrap md:grid md:grid-cols-12 md:gap-6" data-entra="fade">
            <div className="md:col-span-7">
              <SectionMarker label="Garantia" number="006" estatico />
              <h2 className="text-[clamp(32px,4.2vw,52px)]">{GARANTIA.titulo}</h2>
              <p className="prose-measure mt-4 text-[18px] text-black/70">{GARANTIA.texto}</p>
            </div>
          </div>
        </section>

        {/* 7. Perguntas e chamada final */}
        <section className="section pt-0">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="Perguntas" number="007" estatico />
            <h2 className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">O que toda confeiteira pergunta antes de comprar.</h2>
            <PerguntasKit perguntas={PERGUNTAS} />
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
              <BotaoCheckout checkout={CHECKOUT} texto={KIT.botao} />
            </div>
            <div className="mx-auto max-w-xl">
              <Entrega escuro extra="Garantia de 7 dias." />
            </div>
          </div>
        </section>
      </main>

      {/* No celular, o espaço de baixo deixa o rodapé à vista acima da barra de compra fixa. */}
      <footer className="wrap flex flex-col gap-2 pt-8 pb-[calc(104px+env(safe-area-inset-bottom))] text-[13px] text-black/60 md:flex-row md:items-center md:justify-between md:pb-8">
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

      <BarraCompra nome={KIT.nome} preco={KIT.preco} checkout={CHECKOUT} />
    </>
  );
}
