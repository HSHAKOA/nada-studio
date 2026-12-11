import type { Metadata } from "next";
import MetaPixel from "@/components/venda/MetaPixel";
import { metadadosDePagina } from "@/lib/metadados";
import { buildWhatsAppLink } from "@/data/content";
import NadaWordmark from "@/components/NadaWordmark";
import SectionMarker from "@/components/SectionMarker";
import BarraCompra from "@/components/kit/BarraCompra";
import SelosCompra from "@/components/kit/SelosCompra";
import DiasNatal from "@/components/kit/DiasNatal";
import BotaoCheckout from "@/components/kit/BotaoCheckout";
import PerguntasKit from "@/components/kit/PerguntasKit";
import EnvelopeCeia from "@/components/misterio/EnvelopeCeia";
import NeveCeia from "@/components/misterio/NeveCeia";
import PreviasCeia from "@/components/misterio/PreviasCeia";
import { SantaHatLogo } from "@/components/ui/santa-hat-logo";
import {
  ARQUIVOS,
  CHECKOUT,
  DOBRA,
  FECHO,
  JOGO,
  OFERTA,
  PASSOS,
  PERGUNTAS,
  PREPARO,
  PREVIAS,
  VIDEO,
} from "@/data/misterio-da-ceia";

// Página de venda de Natal que recebe anúncio, no molde do /kit-confeiteira:
// sem menu, sem WhatsApp fixo e sem link pra outra página (fora o rodapé legal).
// Fora do sitemap e sem indexação enquanto o produto está em teste.
//
// Exceção ao P&B do site, pedida no briefing do produto: a paleta da campanha
// (papel, pinheiro, vinho, dourado) fica só nesta página, nas constantes abaixo,
// como o vermelho do /kit-confeiteira.
//
// Movimento de Natal pedido pelo dono do site (05/12/2026), exceção registrada:
// envelope 3D na dobra, flocos dourados atrás da dobra, estrelas que piscam no
// cabeçalho, neve e o gorro caindo no logo da chamada final. Título, preço e
// botões nunca se movem, e a caixa da oferta fica parada. Tudo some com
// movimento reduzido (NeveCeia e .brilha dependem da classe `motion`).
export const metadata: Metadata = {
  ...metadadosDePagina({
    titulo: "Mistério da Ceia: O Presente Desaparecido",
    descricao:
      "Jogo de investigação de Natal em PDF para imprimir e jogar em casa. De 6 a 8 pessoas, com personagens, nove pistas em três rodadas e a revelação final.",
    caminho: "/misterio-da-ceia",
  }),
  robots: { index: false, follow: false },
};

const PAPEL = "#F7F2E9";
const TINTA = "#181818";
const PINHEIRO = "#173E35";
const VINHO = "#9C2638";
const DOURADO = "#BE9A56";
const CREME = "#FFFDF8";

// Botão de compra em vinho (contraste 7,6:1 com o branco).
const BOTAO_VINHO = "whitespace-nowrap [--btn-fg:#fff] [--btn-bg:#9C2638] [--btn-borda:#9C2638] [--btn-fill:#181818] [--btn-fill-fg:#fff]";

const SUPORTE = buildWhatsAppLink("Oi! Comprei (ou vou comprar) o Mistério da Ceia e tenho uma dúvida.");

const CARTAS: [{ src: string; alt: string }, { src: string; alt: string }, { src: string; alt: string }] = [
  { src: "/misterio/carta-personagem.webp", alt: "Parte pública da ficha da personagem Aline" },
  { src: "/misterio/carta-pista.webp", alt: "Separador da Rodada 1 e a Pista 01" },
  { src: "/misterio/carta-capa.webp", alt: "Capa do arquivo Comece aqui" },
];

function Preco({ escuro = false }: { escuro?: boolean }) {
  return (
    <p className={`font-display text-[clamp(32px,4.2vw,52px)] font-black leading-none tracking-[-0.03em] ${escuro ? "text-white" : ""}`}>
      <s className="mb-1.5 block font-sans text-[17px] font-semibold tracking-normal opacity-55">de {JOGO.precoDe}</s>
      <span className="sr-only">por </span>
      {JOGO.preco}
    </p>
  );
}

function Estrela({ cor = DOURADO, tamanho = 14, className = "" }: { cor?: string; tamanho?: number; className?: string }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 100 100" aria-hidden="true" className={`inline-block shrink-0 ${className}`}>
      <path d="M50 0 59 34 85 15 66 41 100 50 66 59 85 85 59 66 50 100 41 66 15 85 34 59 0 50 34 41 15 15 41 34Z" fill={cor} />
    </svg>
  );
}

export default function MisterioDaCeiaPage() {
  return (
    <div style={{ backgroundColor: PAPEL, color: TINTA }}>
      <MetaPixel conteudo="Mistério da Ceia — O Presente Desaparecido" valor={37} />
      <header className="wrap flex h-16 items-center justify-between">
        <NadaWordmark className="w-[96px]" />
        <span className="flex items-center gap-1.5" aria-hidden>
          <Estrela className="brilha" />
          <Estrela tamanho={10} className="brilha" />
        </span>
      </header>

      <main>
        {/* 1. Dobra: título, preço e botão na primeira pintura; o envelope é o único movimento. */}
        <section className="wrap relative pt-4 pb-[clamp(64px,10vw,150px)] md:pt-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
          <NeveCeia tipo="cristal" cor={DOURADO} densidade={1.6} />
          <div className="relative lg:col-span-7">
            <p
              className="inline-block px-3 py-1 text-[13px] font-bold uppercase tracking-[0.14em] text-white"
              style={{ backgroundColor: PINHEIRO }}
            >
              {DOBRA.etiqueta}
            </p>
            <h1 className="mt-4 max-w-3xl text-[clamp(38px,7vw,84px)] font-black leading-[1.0] tracking-[-0.035em] lg:text-[clamp(52px,5.4vw,76px)]">
              {DOBRA.titulo}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-8 md:gap-10">
              <div>
                <Preco />
                <p className="mt-1 text-[14px] text-black/60">{JOGO.rotuloPreco}</p>
              </div>
              <BotaoCheckout checkout={CHECKOUT} texto={JOGO.botao} className={BOTAO_VINHO} />
            </div>
            <SelosCompra cor={PINHEIRO} />
            <DiasNatal dia={24} depois={JOGO.apoio} cor={VINHO} />
            <p className="prose-measure mt-6 text-[18px] text-black/75 md:text-[20px]">{DOBRA.descricao}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Para jogar">
              {DOBRA.requisitos.map((r) => (
                <li key={r} className="border px-3 py-1 text-[14px] font-medium" style={{ borderColor: `${PINHEIRO}55` }}>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mt-12 lg:col-span-5 lg:mt-0">
            <EnvelopeCeia cartas={CARTAS} />
          </div>
        </section>

        {/* 2. Como funciona */}
        <section className="section section-encosta border-t border-black/10">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="Como funciona" number="002" estatico />
            <h2 className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">Do PDF à mesa da ceia em três passos.</h2>
            <ol className="regua-topo mt-12 grid md:grid-cols-3 md:divide-x md:divide-black/15">
              {PASSOS.map((passo, i) => (
                <li key={passo.titulo} className="regua py-8 md:px-6 md:first:pl-0 md:last:pr-0 md:after:hidden">
                  <span className="text-[13px] font-bold tabular-nums" style={{ color: VINHO }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 font-display text-[clamp(22px,2.6vw,32px)] font-bold leading-[1.05] tracking-[-0.02em]">
                    {passo.titulo}
                  </p>
                  <p className="mt-2 text-[17px] text-black/70">{passo.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Vídeo: opcional, com narração, só toca no clique. A legenda fica desligada; liga no botão CC. */}
        <section className="section pt-0">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="Demonstração" number="003" estatico />
            <h2 className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">{VIDEO.titulo}</h2>
            <p className="prose-measure mt-4 text-[17px] text-black/70">{VIDEO.descricao}</p>
            <div className="mt-10 overflow-hidden" style={{ backgroundColor: PINHEIRO, aspectRatio: "16 / 9" }}>
              <video
                className="h-full w-full"
                src="/misterio/como-funciona-narrado-v2.mp4"
                poster="/misterio/como-funciona-poster.webp"
                width={1280}
                height={720}
                controls
                playsInline
                preload="none"
                aria-describedby="video-transcricao"
              >
                <track kind="captions" src="/misterio/como-funciona-narrado-v2.vtt" srcLang="pt-BR" label="Português" />
              </video>
            </div>
            <details className="mt-4 text-[15px] text-black/65">
              <summary className="inline-flex min-h-11 cursor-pointer items-center">O que aparece no vídeo</summary>
              <p id="video-transcricao" className="prose-measure pb-2">
                {VIDEO.transcricao}
              </p>
            </details>
          </div>
        </section>

        {/* 4. Prévia real dos PDFs, sem spoiler. */}
        <section className="section pt-0">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="Prévia" number="004" estatico />
            <h2 className="max-w-3xl text-[clamp(32px,4.2vw,52px)]">Páginas de verdade do jogo.</h2>
            <p className="prose-measure mt-4 text-[17px] text-black/70">
              Só o que pode ser visto por todos. A solução, a parte secreta das fichas e o guia do anfitrião ficam de fora. Toque numa página para ver maior.
            </p>
            <PreviasCeia previas={PREVIAS} fundo={CREME} />
          </div>
        </section>

        {/* 5. O que você recebe: os seis arquivos do pacote final. */}
        <section className="section pt-0">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="O que você recebe" number="005" estatico />
            <h2 className="max-w-3xl text-[clamp(32px,4.2vw,52px)]">Seis arquivos PDF, na ordem de uso.</h2>
            <ul className="regua-topo mt-12">
              {ARQUIVOS.map((a) => (
                <li key={a.numero} className="regua grid grid-cols-[64px_1fr] items-start gap-5 py-6 last:after:hidden md:grid-cols-[88px_1fr_220px] md:gap-8">
                  {a.miniatura ? (
                    // eslint-disable-next-line @next/next/no-img-element -- miniatura real da capa do arquivo
                    <img src={a.miniatura} alt={`Capa do arquivo ${a.numero}, ${a.nome}`} width={360} height={510} loading="lazy" className="w-full shadow-[0_0_0_1px_#e4d9c6]" />
                  ) : (
                    <div
                      className="flex aspect-[360/510] w-full items-center justify-center font-display text-[22px] font-black text-white"
                      style={{ backgroundColor: a.numero === "05" ? VINHO : PINHEIRO }}
                      aria-hidden
                    >
                      {a.numero}
                    </div>
                  )}
                  <div>
                    <p className="text-[13px] tabular-nums text-black/45">{a.numero}</p>
                    <p className="mt-1 font-display text-[clamp(20px,2.2vw,28px)] font-bold leading-[1.1] tracking-[-0.02em]">{a.nome}</p>
                    <p className="mt-2 text-[16px] text-black/70">{a.funcao}</p>
                    <p className="mt-1 text-[14px] tabular-nums text-black/50">{a.paginas}</p>
                    <p className="mt-3 text-[14px] font-medium md:hidden" style={{ color: a.quem.startsWith("Só") ? VINHO : PINHEIRO }}>
                      {a.quem}
                    </p>
                  </div>
                  <p className="hidden pt-6 text-[15px] font-medium md:block" style={{ color: a.quem.startsWith("Só") ? VINHO : PINHEIRO }}>
                    {a.quem}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-black/65">Os seis também vêm juntos num arquivo ZIP.</p>
          </div>
        </section>

        {/* 6. Para quem é e o que preparar: requisitos antes da oferta. */}
        <section className="section pt-0">
          <div className="wrap md:grid md:grid-cols-2 md:gap-12" data-entra="fade">
            <div>
              <SectionMarker label="Para quem é" number="006" estatico />
              <h2 className="text-[clamp(28px,3.4vw,44px)]">Um grupo e alguém para conduzir.</h2>
              <ul className="regua-topo mt-8">
                {PREPARO.grupo.map((item) => (
                  <li key={item} className="regua flex gap-3 py-4 text-[17px] text-black/75">
                    <Estrela />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-14 md:mt-0">
              <SectionMarker label="O que preparar" number="007" estatico />
              <h2 className="text-[clamp(28px,3.4vw,44px)]">Impressora, tesoura e caneta.</h2>
              <ul className="regua-topo mt-8">
                {PREPARO.material.map((item) => (
                  <li key={item} className="regua flex gap-3 py-4 text-[17px] text-black/75">
                    <Estrela />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Oferta: área de decisão, nada se move. */}
        <section id="oferta" className="section pt-0 scroll-mt-8">
          <div className="wrap">
            <div className="border-2 p-8 md:grid md:grid-cols-12 md:gap-6 md:p-12" style={{ borderColor: PINHEIRO, backgroundColor: CREME }}>
              <div className="md:col-span-6">
                <SectionMarker label="Oferta" number="008" estatico />
                <h2 className="text-[clamp(32px,4.2vw,52px)]">{OFERTA.titulo}</h2>
                <ul className="mt-8 flex flex-col gap-3">
                  {OFERTA.inclui.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[17px]">
                      <span aria-hidden className="font-bold" style={{ color: PINHEIRO }}>
                        ✓
                      </span>
                      <span className="text-black/75">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:col-span-6 md:mt-0 md:border-l md:border-black/15 md:pl-10">
                <Preco />
                <p className="mt-2 text-[15px] text-black/60">{JOGO.rotuloPreco}</p>
                <BotaoCheckout checkout={CHECKOUT} texto={JOGO.botao} className={`mt-8 w-full ${BOTAO_VINHO}`} />
                <SelosCompra cor={PINHEIRO} />
              </div>
            </div>
          </div>
        </section>

        {/* 8. Perguntas */}
        <section className="section pt-0">
          <div className="wrap" data-entra="fade">
            <SectionMarker label="Perguntas" number="009" estatico />
            <h2 className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">Antes de preparar a investigação.</h2>
            <PerguntasKit perguntas={PERGUNTAS} />
            <p className="mt-8 text-[15px] text-black/65">
              Dúvida sobre o acesso ou a compra?{" "}
              <a href={SUPORTE} className="link-u" target="_blank" rel="noopener noreferrer">
                Fale com a NADA Studio no WhatsApp
              </a>
              .
            </p>
          </div>
        </section>

        {/* 9. Chamada final */}
        <section className="section relative overflow-hidden text-white" style={{ backgroundColor: PINHEIRO }}>
          <NeveCeia cor="#F7F2E9" densidade={5} />
          <div className="wrap relative text-center" data-escuro>
            <div className="mx-auto h-[170px] w-full max-w-[340px] md:h-[210px] md:max-w-[420px]">
              <SantaHatLogo
                src="/misterio/nada-creme-v1.png"
                hat="/misterio/gorro-noel-v1.png"
                alt="Logo da NADA Studio com um gorro de Papai Noel"
                actionLabel="Jogar o gorro para cima"
                logoSize={0.5}
                logoBase={0.86}
                hatAnchor={[0.42, 0.93]}
                snow={0}
                ground={false}
                glint
              />
            </div>
            <h2 className="mx-auto mt-6 max-w-4xl text-[clamp(40px,7vw,96px)] font-black leading-[0.98] tracking-[-0.04em] text-white">
              {FECHO.titulo}
            </h2>
            <div className="mt-10 flex justify-center">
              <Preco escuro />
            </div>
            <p className="mt-2 text-[15px] text-white/70">{JOGO.rotuloPreco}</p>
            <div className="mt-8">
              <BotaoCheckout checkout={CHECKOUT} texto={JOGO.botao} className={BOTAO_VINHO} />
            </div>
            <SelosCompra escuro centro />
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

      <BarraCompra nome={JOGO.nome} preco={JOGO.preco} checkout={CHECKOUT} texto={JOGO.botaoCurto} classeBotao={BOTAO_VINHO} />
    </div>
  );
}
