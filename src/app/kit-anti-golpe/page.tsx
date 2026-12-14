import type { Metadata } from "next";
import MetaPixel from "@/components/venda/MetaPixel";
import { metadadosDePagina } from "@/lib/metadados";
import BotaoVenda from "@/components/venda/BotaoVenda";
import BarraVenda from "@/components/venda/BarraVenda";
import PerguntasKit from "@/components/kit/PerguntasKit";
import ChatAlerta from "@/components/antigolpe/ChatAlerta";
import QuizGolpe from "@/components/antigolpe/QuizGolpe";
import RastreioCompra from "@/components/antigolpe/RastreioCompra";
import {
  BENEFICIOS,
  CHECKOUT,
  COMPARACAO,
  FECHO,
  GARANTIA,
  HERO,
  KIT,
  OBJECOES,
  OFERTA,
  PARA_QUEM,
  PASSOS,
  PERGUNTAS,
  PREVIA,
  PRINTS,
  PROBLEMA,
  RISCOS,
  SOLUCAO,
} from "@/data/kit-anti-golpe";

// Página de venda do Kit Anti-Golpe da Família, feita pra tráfego pago e
// celular. Continua a cena do anúncio (conversa do falso parente com o
// carimbo GOLPE) e leva à compra em poucas rolagens. Só fatos: sem
// depoimento, contador, preço "de" nem nome de série, emissora ou banco.
// Fora do sitemap e sem indexação: a página existe pra receber anúncio.
export const metadata: Metadata = {
  ...metadadosDePagina({
    titulo: "Kit Anti-Golpe da Família",
    descricao:
      "Os 10 golpes que mais pegam famílias no Brasil, o sinal de alerta de cada um e o que fazer nos primeiros 30 minutos. PDF para imprimir e ler com seus pais e avós.",
    caminho: "/kit-anti-golpe",
  }),
  robots: { index: false, follow: false },
};

const NAVY = "bg-[#0b1b2b] text-white";
const PAPEL = "bg-[#f6f3ec] text-[#0b1b2b]";

type Img = typeof PRINTS.golpes;

function Pagina({ img, prioridade = false, className = "" }: { img: Img; prioridade?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      srcSet={`${img.srcPequena} 480w, ${img.src} 960w`}
      sizes="(min-width: 1024px) 30vw, 80vw"
      width={img.largura}
      height={img.altura}
      alt={img.alt}
      fetchPriority={prioridade ? "high" : undefined}
      loading={prioridade ? undefined : "lazy"}
      className={`block h-auto w-full rounded-md bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] ${className}`}
    />
  );
}

function Faixa() {
  return <div aria-hidden className="h-3 bg-[repeating-linear-gradient(-45deg,#0b1b2b_0_14px,#ffd400_14px_28px)]" />;
}

function Selo({ children, cor = "bg-[#ffd400] text-[#0b1b2b]" }: { children: React.ReactNode; cor?: string }) {
  return (
    <p className={`inline-block rounded-full px-4 py-1.5 text-[12px] font-black uppercase tracking-[0.12em] md:text-[13px] ${cor}`}>{children}</p>
  );
}

function Titulo({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-[clamp(32px,7vw,54px)] font-black leading-[1.02] tracking-[-0.02em] ${className}`}>{children}</h2>
  );
}

function Confianca({ claro = false }: { claro?: boolean }) {
  return (
    <ul className={`mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[14px] font-semibold ${claro ? "text-[#0b1b2b]/65" : "text-white/70"}`}>
      {HERO.confianca.map((t) => (
        <li key={t} className="flex items-center gap-1.5">
          <span aria-hidden className="text-[#4ade80]">✓</span>
          {t}
        </li>
      ))}
    </ul>
  );
}

function Preco({ claro = false }: { claro?: boolean }) {
  return (
    <div className="text-center">
      <p className={`text-[13px] font-bold uppercase tracking-[0.14em] ${claro ? "text-[#0b1b2b]/60" : "text-white/65"}`}>Preço único</p>
      <p className={`font-display text-[clamp(64px,15vw,104px)] font-black leading-none tracking-[-0.04em] ${claro ? "text-[#0b1b2b]" : "text-[#ffd400]"}`}>
        {KIT.preco}
      </p>
      <p className={`mt-1 text-[15px] ${claro ? "text-[#0b1b2b]/70" : "text-white/75"}`}>{OFERTA.rotuloPreco}</p>
    </div>
  );
}

function Cta({ claro = false, className = "" }: { claro?: boolean; className?: string }) {
  return (
    <div className={`mx-auto max-w-md text-center ${className}`}>
      <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="w-full" />
      <Confianca claro={claro} />
    </div>
  );
}

function Check({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <li className="flex items-start gap-3 text-left text-[17px] leading-snug">
      <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#16a34a] text-[13px] font-black text-white">
        ✓
      </span>
      <span className={claro ? "text-[#0b1b2b]/85" : "text-white/90"}>{children}</span>
    </li>
  );
}

export default function KitAntiGolpePage() {
  const [antes, depois] = HERO.titulo.split(HERO.destaque);
  return (
    <div className="bg-[#0b1b2b] font-sans text-white">
      <MetaPixel conteudo={KIT.nome} valor={KIT.valor} />
      <RastreioCompra produto={KIT.nome} valor={KIT.valor} />
      <Faixa />

      <main>
        {/* 1 a 4. Hero: a cena do anúncio, a promessa, o produto, preço e botão. */}
        <section className={`${NAVY} relative overflow-hidden px-5 pt-8 pb-14 md:pt-16 md:pb-20`}>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#ffd400_1px,transparent_1px)] [background-size:22px_22px]"
          />
          <div className="relative mx-auto max-w-6xl lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
            <div className="text-center lg:text-left">
              <Selo>{HERO.selo}</Selo>
              <h1 className="mt-5 font-display text-[clamp(38px,9.5vw,68px)] font-black leading-[1.0] tracking-[-0.03em]">
                {antes}
                <span className="text-[#ffd400]">{HERO.destaque}</span>
                {depois}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-[18px] leading-snug text-white/85 md:text-[20px] lg:mx-0">{HERO.sub}</p>
              <div className="mt-8 hidden lg:block">
                <div className="flex items-center gap-8">
                  <div className="text-left">
                    <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/65">Preço único</p>
                    <p className="font-display text-[84px] font-black leading-none tracking-[-0.04em] text-[#ffd400]">{KIT.preco}</p>
                  </div>
                  <div className="flex-1">
                    <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="w-full" />
                    <Confianca />
                  </div>
                </div>
              </div>
            </div>
            {/* No celular, preço e botão vêm antes da conversa, pra caber na primeira tela. */}
            <div className="mx-auto mt-7 max-w-md lg:hidden">
              <div className="flex items-center gap-4">
                <div className="shrink-0 text-left">
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/65">Preço único</p>
                  <p className="font-display text-[46px] font-black leading-none tracking-[-0.04em] text-[#ffd400]">{KIT.preco}</p>
                </div>
                <BotaoVenda texto={KIT.botaoCurto} checkout={CHECKOUT} className="flex-1 !px-4" />
              </div>
              <Confianca />
            </div>
            <div className="relative mt-10 lg:mt-0">
              <div className="absolute top-6 left-[2%] hidden w-[46%] rotate-[-8deg] sm:block">
                <Pagina img={PRINTS.capa} prioridade />
              </div>
              <ChatAlerta />
            </div>
          </div>
        </section>

        {/* 5. Situações de risco */}
        <section className={`${PAPEL} px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-5xl">
            <Titulo className="text-center">{RISCOS.titulo}</Titulo>
            <p className="mx-auto mt-4 max-w-2xl text-center text-[18px] text-[#0b1b2b]/75">{RISCOS.sub}</p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {RISCOS.itens.map((r) => (
                <li key={r.texto} className="relative rounded-2xl bg-white p-4 pt-3 shadow-sm ring-1 ring-black/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0b1b2b]/50">{r.canal}</span>
                    <span className="rounded-md border-2 border-[#e10600] px-2 py-0.5 text-[11px] font-black tracking-wide text-[#e10600]">GOLPE</span>
                  </div>
                  <p className="mt-2 text-[17px] leading-snug">&ldquo;{r.texto}&rdquo;</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. O problema, com número de fonte pública. */}
        <section className={`${NAVY} px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-5xl lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <div>
              <Titulo>{PROBLEMA.titulo}</Titulo>
              {PROBLEMA.texto.map((t) => (
                <p key={t} className="mt-5 text-[18px] leading-relaxed text-white/80">
                  {t}
                </p>
              ))}
            </div>
            <ul className="mt-10 grid gap-4 lg:mt-0">
              {PROBLEMA.numeros.map((n) => (
                <li key={n.numero} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <p className="font-display text-[clamp(44px,9vw,64px)] font-black leading-none text-[#ffd400]">{n.numero}</p>
                  <p className="mt-2 text-[17px] text-white/85">{n.texto}</p>
                  <p className="mt-2 text-[13px] text-white/50">Fonte: {n.fonte}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mx-auto mt-12 max-w-3xl rounded-2xl bg-[#ffd400] p-6 text-center font-display text-[clamp(22px,4.6vw,30px)] font-black leading-tight text-[#0b1b2b]">
            {PROBLEMA.virada}
          </p>
        </section>

        {/* 7 e 8. A solução e como funciona. */}
        <section className={`${PAPEL} px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
            <div className="mx-auto w-[70%] max-w-xs lg:w-full">
              <Pagina img={PRINTS.capa} />
            </div>
            <div className="mt-10 lg:mt-0">
              <Selo cor="bg-[#0b1b2b] text-[#ffd400]">{SOLUCAO.selo}</Selo>
              <Titulo className="mt-4">{SOLUCAO.titulo}</Titulo>
              <p className="mt-4 text-[18px] leading-relaxed text-[#0b1b2b]/80">{SOLUCAO.texto}</p>
              <ol className="mt-8 grid gap-3">
                {PASSOS.map((p, i) => (
                  <li key={p.titulo} className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#0b1b2b] font-display text-[20px] font-black text-[#ffd400]">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-[19px] font-black">{p.titulo}</span>
                      <span className="block text-[16px] leading-snug text-[#0b1b2b]/75">{p.texto}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 9. Prévia real do conteúdo. No celular, rola de lado. */}
        <section className={`${NAVY} py-14 md:py-20`}>
          <div className="mx-auto max-w-6xl px-5 text-center">
            <Titulo>{PREVIA.titulo}</Titulo>
            <p className="mt-3 text-[18px] text-white/75">{PREVIA.sub}</p>
          </div>
          <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-auto md:grid md:max-w-6xl md:grid-cols-3 md:overflow-visible">
            {[PRINTS.golpes, PRINTS.primeiros30, PRINTS.cartoes].map((img, i) => (
              <li key={img.src} className="w-[78%] shrink-0 snap-center md:w-auto">
                <Pagina img={img} />
                <p className="mt-3 text-center text-[15px] font-semibold text-white/80">{PREVIA.legendas[i]}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 10. Exemplos educativos: golpe ou seguro? */}
        <section className="bg-[#102a43] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <Selo>Teste rápido</Selo>
              <Titulo className="mt-4">Golpe ou seguro?</Titulo>
              <p className="mx-auto mt-3 max-w-xl text-[18px] text-white/75">Toque na resposta. O kit traz o sinal de alerta de cada caso.</p>
            </div>
            <QuizGolpe />
            <Cta className="mt-12" />
          </div>
        </section>

        {/* 11. Benefícios práticos */}
        <section className={`${PAPEL} px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-6xl">
            <Titulo className="text-center">O que muda depois de ler o kit</Titulo>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFICIOS.map((b) => (
                <li key={b.titulo} className="rounded-2xl border-l-[6px] border-[#ffd400] bg-white p-5 shadow-sm">
                  <p className="text-[19px] font-black leading-tight">{b.titulo}</p>
                  <p className="mt-2 text-[16px] leading-snug text-[#0b1b2b]/75">{b.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 12 e 13. Pra quem é, e preço x prejuízo. */}
        <section className={`${NAVY} px-5 py-14 md:py-20`}>
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
            <div>
              <Titulo>Pra quem é o kit</Titulo>
              <ul className="mt-8 flex flex-col gap-4">
                {PARA_QUEM.map((p) => (
                  <Check key={p}>{p}</Check>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border-2 border-[#e10600]/60 bg-[#e10600]/10 p-6 md:p-8">
              <p className="font-display text-[clamp(26px,5vw,34px)] font-black leading-tight">{COMPARACAO.titulo}</p>
              <p className="mt-4 text-[17px] leading-relaxed text-white/85">{COMPARACAO.texto}</p>
              <p className="mt-5 text-[19px] font-black text-[#ffd400]">{COMPARACAO.kit}</p>
            </div>
          </div>
        </section>

        {/* 14, 15 e 17. Oferta, ancoragem pelo conteúdo e garantia. Área de decisão: nada se move. */}
        <section id="oferta" className={`${PAPEL} scroll-mt-4 px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-xl overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgba(11,27,43,0.5)] ring-1 ring-black/5">
            <Faixa />
            <div className="p-6 md:p-10">
              <Titulo className="text-center text-[clamp(28px,6vw,40px)]">{OFERTA.titulo}</Titulo>
              <ul className="mt-8 flex flex-col gap-3">
                {OFERTA.inclui.map((item) => (
                  <Check key={item} claro>
                    {item}
                  </Check>
                ))}
              </ul>
              <ul className="mt-8 grid grid-cols-3 gap-2 text-center">
                {OFERTA.ancoragem.map((a) => (
                  <li key={a.texto} className="rounded-xl bg-[#f6f3ec] px-2 py-3">
                    <p className="font-display text-[34px] font-black leading-none">{a.numero}</p>
                    <p className="mt-1 text-[13px] leading-tight text-[#0b1b2b]/70">{a.texto}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-black/10 pt-8">
                <Preco claro />
                <p className="mt-2 text-center text-[15px] font-bold text-[#16a34a]">{OFERTA.porGolpe}</p>
                <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="mt-6 w-full" />
                <Confianca claro />
              </div>
            </div>
          </div>
          <div className="mx-auto mt-10 flex max-w-xl items-center gap-5">
            <div className="grid size-24 shrink-0 place-items-center rounded-full border-[5px] border-[#16a34a] bg-white text-[#16a34a]">
              <span className="text-center leading-none">
                <span className="block font-display text-[38px] font-black">7</span>
                <span className="block text-[12px] font-black uppercase">dias</span>
              </span>
            </div>
            <div>
              <p className="text-[21px] font-black">{GARANTIA.titulo}</p>
              <p className="mt-1 text-[16px] leading-snug text-[#0b1b2b]/75">{GARANTIA.texto}</p>
            </div>
          </div>
        </section>

        {/* 18. Objeções */}
        <section className={`${NAVY} px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-5xl">
            <Titulo className="text-center">Talvez você esteja pensando</Titulo>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {OBJECOES.map((o) => (
                <li key={o.q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-[19px] font-black text-[#ffd400]">{o.q}</p>
                  <p className="mt-2 text-[16px] leading-snug text-white/80">{o.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 19. Perguntas frequentes */}
        <section className={`${PAPEL} px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-3xl">
            <Titulo className="text-center">Perguntas frequentes</Titulo>
            <PerguntasKit perguntas={PERGUNTAS} />
          </div>
        </section>

        {/* 20. Chamada final */}
        <section className={`${NAVY} px-5 py-16 text-center md:py-24`}>
          <div className="mx-auto max-w-2xl">
            <Titulo>{FECHO.titulo}</Titulo>
            <p className="mt-4 text-[19px] text-white/80">{FECHO.texto}</p>
            <div className="mt-8">
              <Preco />
            </div>
            <Cta className="mt-6" />
          </div>
        </section>
      </main>

      {/* 21. Rodapé legal. No celular, o espaço de baixo deixa o rodapé acima da barra de compra fixa. */}
      <footer className="bg-[#07121d] px-5 pt-8 pb-[calc(110px+env(safe-area-inset-bottom))] text-[13px] text-white/60 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
          <p>
            NADA Studio · Material educativo de orientação. Não substitui o atendimento do seu banco, da polícia ou de um advogado.
          </p>
          <span className="flex gap-6">
            <a href="/politica-de-privacidade" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Política de privacidade
            </a>
            <a href="/termos-de-uso" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Termos de uso
            </a>
          </span>
        </div>
      </footer>

      <BarraVenda
        preco={KIT.preco}
        checkout={CHECKOUT}
        texto={KIT.botaoCurto}
        rotulo={KIT.nome}
        fundo="bg-[#0b1b2b]"
        destaque="text-[#ffd400]"
      />
    </div>
  );
}
