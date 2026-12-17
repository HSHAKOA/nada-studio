import type { Metadata } from "next";
import MetaPixel from "@/components/venda/MetaPixel";
import { metadadosDePagina } from "@/lib/metadados";
import BotaoVenda from "@/components/venda/BotaoVenda";
import BarraVenda from "@/components/venda/BarraVenda";
import PerguntasKit from "@/components/kit/PerguntasKit";
import {
  AVISO,
  BONUS,
  CHECKOUT,
  CUSTO,
  DECLARACAO,
  DOBRA,
  DORES,
  FAIXA,
  FECHO,
  GARANTIA,
  KIT,
  OFERTA,
  PARA_QUEM,
  PASSOS,
  PERGUNTAS,
  PRINTS,
  SOLUCAO,
} from "@/data/planilha-mei";

// Página de venda direta da Planilha do MEI 2027. Mesmo padrão da planilha do
// consultório: faixa no topo, dor na manchete, prints reais, preço grande,
// botão repetido, bônus, garantia, perguntas. Preço e botão na primeira tela do
// celular. Só fatos: sem depoimento, sem número de clientes, sem contagem
// regressiva. Fora do sitemap e sem indexação enquanto o produto está em teste.
export const metadata: Metadata = {
  ...metadadosDePagina({
    titulo: "Planilha do MEI 2027 com o teto novo de R$ 110 mil",
    descricao:
      "Planilha do MEI 2027: acompanha o teto novo de R$ 110 mil, separa empresa e pessoal, controla o DAS e deixa prontos os números da declaração anual.",
    caminho: "/planilha-mei",
  }),
  robots: { index: false, follow: false },
};

const ESCURO = "bg-[#0b2e2f] text-white";
const AMARELO = "text-[#facc15]";

type Img = typeof PRINTS.painel;

function Print({ img, prioridade = false, className = "" }: { img: Img; prioridade?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      srcSet={`${img.srcPequena} 480w, ${img.src} 960w`}
      sizes="(min-width: 1024px) 45vw, 92vw"
      width={img.largura}
      height={img.altura}
      alt={img.alt}
      fetchPriority={prioridade ? "high" : undefined}
      loading={prioridade ? undefined : "lazy"}
      className={`block h-auto w-full ${className}`}
    />
  );
}

// Moldura de notebook só em CSS, com o print real dentro.
function Notebook({ img, prioridade = false }: { img: Img; prioridade?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-xl px-[5%]">
      <div className="rounded-t-xl border-[6px] border-b-0 border-[#1f2937] bg-[#1f2937] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
        <Print img={img} prioridade={prioridade} className="rounded-t-md" />
      </div>
      <div className="mx-[-6%] h-3 rounded-b-xl bg-[#6b7280]" />
    </div>
  );
}

function Preco({ centro = false }: { centro?: boolean }) {
  return (
    <div className={centro ? "text-center" : ""}>
      <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-white/70">Preço de lançamento</p>
      <p className="mt-1 text-[17px] font-semibold text-white/80">
        De <s className="opacity-80">{KIT.precoDe}</s> por apenas
      </p>
      <p className={`text-[clamp(64px,14vw,104px)] font-black leading-none tracking-[-0.04em] ${AMARELO}`}>{KIT.preco}</p>
      <p className="mt-2 text-[15px] text-white/75">{OFERTA.rotuloPreco}</p>
    </div>
  );
}

// Versão curta do preço pra primeira tela do celular: tudo em duas linhas.
function PrecoCurto() {
  return (
    <div className="flex items-end justify-center gap-4 lg:justify-start">
      <p className="pb-2 text-left text-[14px] font-bold uppercase leading-tight tracking-[0.06em] text-white/75">
        Lançamento
        <br />
        de <s className="text-white/60">{KIT.precoDe}</s> por
      </p>
      <p className={`text-[clamp(60px,16vw,88px)] font-black leading-none tracking-[-0.04em] ${AMARELO}`}>{KIT.preco}</p>
    </div>
  );
}

function Selos({ claro = false }: { claro?: boolean }) {
  const cor = claro ? "text-black/60" : "text-white/70";
  return (
    <p className={`mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[13px] font-semibold ${cor}`}>
      <span>Compra segura</span>
      <span aria-hidden>•</span>
      <span>Acesso na hora</span>
      <span aria-hidden>•</span>
      <span>7 dias de garantia</span>
    </p>
  );
}

function Check({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <li className="flex items-start gap-3 text-left text-[17px] leading-snug">
      <span
        aria-hidden
        className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#16a34a] text-[14px] font-black text-white"
      >
        ✓
      </span>
      <span className={claro ? "text-black/80" : "text-white/90"}>{children}</span>
    </li>
  );
}

function Cta({ claro = false }: { claro?: boolean }) {
  return (
    <div className="mx-auto mt-10 max-w-md text-center">
      <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="w-full" />
      <Selos claro={claro} />
    </div>
  );
}

export default function PlanilhaMeiPage() {
  const [antes, depois] = DOBRA.titulo.split(DOBRA.destaque);
  return (
    <div className="bg-white font-sans text-[#111827]">
      <MetaPixel conteudo="Planilha do MEI 2027" valor={37} />
      <p className="bg-[#facc15] px-4 py-2.5 text-center text-[12px] font-black uppercase tracking-[0.06em] text-black md:text-[14px]">
        {FAIXA}
      </p>

      <main>
        {/* 1. Dobra: dor na manchete, preço e botão antes de qualquer rolagem no celular. */}
        <section className={`${ESCURO} px-5 pt-6 pb-14 md:pt-14 md:pb-20`}>
          <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="inline-block rounded-full bg-[#16a34a] px-4 py-1.5 text-[12px] font-black uppercase tracking-[0.1em] text-white md:text-[13px]">
                {DOBRA.selo}
              </p>
              <h1 className="mt-4 text-[clamp(34px,8.8vw,64px)] font-black leading-[1.02] tracking-[-0.03em]">
                {antes}
                <span className="text-[#f87171] underline decoration-[#f87171] decoration-4 underline-offset-[6px]">
                  {DOBRA.destaque}
                </span>
                {depois}
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-[17px] leading-snug text-white/85 md:text-[20px] lg:mx-0">{DOBRA.sub}</p>
              <div className="mx-auto mt-5 max-w-md lg:mx-0">
                <PrecoCurto />
                <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="mt-4 w-full" />
                <Selos />
              </div>
            </div>
            <div className="mt-10 lg:mt-0">
              <Notebook img={PRINTS.painel} prioridade />
              <p className="mt-3 text-center text-[12px] text-white/50">Print real da planilha, com dados de exemplo.</p>
            </div>
            <ul className="mx-auto mt-10 flex max-w-xl flex-col gap-3 lg:col-span-2 lg:mt-14 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-x-12">
              {DOBRA.checks.map((c) => (
                <Check key={c}>{c}</Check>
              ))}
            </ul>
          </div>
        </section>

        {/* 2. Dor */}
        <section className="bg-[#fef2f2] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black leading-[1.05] tracking-[-0.02em]">{DORES.titulo}</h2>
            <ul className="mt-10 flex flex-col gap-3">
              {DORES.itens.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-xl bg-white p-4 text-[17px] leading-snug shadow-sm">
                  <span
                    aria-hidden
                    className="grid size-7 shrink-0 place-items-center rounded-full bg-[#dc2626] text-[15px] font-black text-white"
                  >
                    ✕
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 rounded-2xl bg-[#0b2e2f] p-6 text-center text-[clamp(22px,4.5vw,30px)] font-black leading-tight text-white">
              {DORES.virada}
            </p>
            <p className="mt-5 text-center text-[18px] font-bold leading-snug text-[#991b1b]">{DORES.custo}</p>
          </div>
        </section>

        {/* 2b. Âncora: o custo de continuar sem controle. */}
        <section className={`${ESCURO} px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black leading-[1.05] tracking-[-0.02em]">{CUSTO.titulo}</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {CUSTO.itens.map((c) => (
                <li key={c.quanto} className="rounded-2xl border-2 border-[#f87171]/60 bg-[#0f3d3e] p-6 text-center">
                  <p className="text-[26px] font-black leading-tight text-[#f87171]">{c.quanto}</p>
                  <p className="mt-2 text-[16px] leading-snug text-white/80">{c.texto}</p>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-10 max-w-2xl text-center text-[clamp(22px,4.5vw,32px)] font-black leading-tight">
              <span className={AMARELO}>{CUSTO.fecho}</span>
            </p>
            <Cta />
          </div>
        </section>

        {/* 3. Solução e recursos, com print real. */}
        <section className="px-5 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#16a34a]">{SOLUCAO.selo}</p>
              <h2 className="mx-auto mt-3 max-w-3xl text-[clamp(30px,6vw,50px)] font-black leading-[1.05] tracking-[-0.02em]">
                {SOLUCAO.titulo}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[18px] text-black/70">{SOLUCAO.texto}</p>
            </div>
            <div className="mt-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
              <div className="overflow-hidden rounded-2xl border border-black/10 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]">
                <Print img={PRINTS.lancamentos} />
              </div>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-0">
                {SOLUCAO.recursos.map((r) => (
                  <li key={r.titulo} className="rounded-xl border-l-4 border-[#16a34a] bg-[#f0fdf4] p-4">
                    <p className="text-[17px] font-black">{r.titulo}</p>
                    <p className="mt-1 text-[15px] leading-snug text-black/70">{r.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Passo a passo e a conta funcionando. */}
        <section className="bg-[#f3f4f6] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black uppercase leading-none tracking-[-0.02em]">
              É simples assim
            </h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {PASSOS.map((p, i) => (
                <li key={p.titulo} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                  <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#0b2e2f] text-[22px] font-black text-[#facc15]">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-[22px] font-black">{p.titulo}</p>
                  <p className="mt-1 text-[16px] text-black/70">{p.texto}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
              <div className="text-center lg:text-left">
                <h3 className="text-[clamp(26px,5vw,38px)] font-black leading-[1.05] tracking-[-0.02em]">{DECLARACAO.titulo}</h3>
                <p className="mx-auto mt-4 max-w-xl text-[17px] leading-snug text-black/70 lg:mx-0">{DECLARACAO.texto}</p>
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-md lg:mt-0">
                <Print img={PRINTS.declaracao} />
              </div>
            </div>
            <Cta claro />
          </div>
        </section>

        {/* 5. Bônus real, com print da aba. */}
        <section className="px-5 py-14 md:py-20">
          <div className="mx-auto max-w-5xl rounded-3xl border-4 border-dashed border-[#facc15] bg-[#fffbeb] p-6 md:p-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10">
            <div>
              <p className="inline-block rounded-full bg-[#facc15] px-4 py-1.5 text-[13px] font-black uppercase tracking-[0.1em] text-black">
                {BONUS.selo}
              </p>
              <h2 className="mt-4 text-[clamp(28px,5.5vw,42px)] font-black leading-[1.05] tracking-[-0.02em]">{BONUS.titulo}</h2>
              <ul className="mt-5 flex flex-col gap-4">
                {BONUS.itens.map((b) => (
                  <li key={b.titulo}>
                    <p className="text-[18px] font-black">{b.titulo}</p>
                    <p className="mt-1 text-[16px] leading-snug text-black/75">{b.texto}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[17px] font-black text-[#16a34a]">Vêm junto com a planilha, sem custo a mais.</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-xl border border-black/10 bg-white shadow-md lg:mt-0">
              <Print img={PRINTS.das} />
            </div>
          </div>
        </section>

        {/* 6. Pra quem é */}
        <section className="bg-[#f0fdf4] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black leading-[1.05] tracking-[-0.02em]">
              Pra quem é a planilha
            </h2>
            <ul className="mt-10 flex flex-col gap-4">
              {PARA_QUEM.map((p) => (
                <Check key={p} claro>
                  {p}
                </Check>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Oferta: área de decisão, nada se move. */}
        <section id="oferta" className={`${ESCURO} scroll-mt-4 px-5 py-14 md:py-20`}>
          <div className="mx-auto max-w-xl rounded-3xl border-2 border-[#facc15] bg-[#0f3d3e] p-6 md:p-10">
            <h2 className="text-center text-[clamp(26px,5.5vw,38px)] font-black uppercase leading-[1.05] tracking-[-0.01em]">
              {OFERTA.titulo}
            </h2>
            <ul className="mt-8 flex flex-col gap-3">
              {OFERTA.inclui.map((item) => (
                <Check key={item}>{item}</Check>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/15 pt-8">
              <Preco centro />
              <p className="mt-3 text-center text-[15px] font-bold text-[#86efac]">{OFERTA.comparacao}</p>
              <p className="mt-2 text-center text-[15px] font-black uppercase tracking-[0.04em] text-[#f87171]">{OFERTA.urgencia}</p>
              <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="mt-6 w-full" />
              <Selos />
              <p className="mt-6 rounded-xl border border-[#16a34a] bg-[#16a34a]/15 p-4 text-center text-[15px] leading-snug text-white/90">
                <strong className="font-black text-[#86efac]">{GARANTIA.titulo}.</strong> Não gostou, pede o reembolso e recebe 100% de volta.
              </p>
              <p className="mt-4 text-center text-[13px] leading-snug text-white/60">{AVISO}</p>
            </div>
          </div>
        </section>

        {/* 8. Garantia */}
        <section className="px-5 py-14 md:py-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <div className="grid size-36 shrink-0 place-items-center rounded-full border-[6px] border-[#16a34a] bg-[#f0fdf4] text-[#16a34a]">
              <span className="text-center leading-none">
                <span className="block text-[52px] font-black">7</span>
                <span className="block text-[14px] font-black uppercase tracking-wide">dias</span>
              </span>
            </div>
            <div>
              <h2 className="text-[clamp(28px,5.5vw,40px)] font-black uppercase leading-[1.05] tracking-[-0.01em]">{GARANTIA.titulo}</h2>
              <p className="mt-3 text-[18px] leading-snug text-black/75">{GARANTIA.texto}</p>
            </div>
          </div>
          <Cta claro />
        </section>

        {/* 9. Perguntas */}
        <section className="bg-[#f3f4f6] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black leading-[1.05] tracking-[-0.02em]">Perguntas frequentes</h2>
            <PerguntasKit perguntas={PERGUNTAS} />
            <p className="mt-8 text-center text-[14px] leading-snug text-black/60">{AVISO}</p>
          </div>
        </section>

        {/* 10. Chamada final */}
        <section className={`${ESCURO} px-5 py-14 text-center md:py-20`}>
          <div className="mx-auto max-w-2xl">
            <h2 className="text-[clamp(32px,7vw,56px)] font-black leading-[1.02] tracking-[-0.03em]">{FECHO.titulo}</h2>
            <p className="mt-4 text-[19px] text-white/80">{FECHO.texto}</p>
            <div className="mt-8">
              <Preco centro />
            </div>
            <Cta />
          </div>
        </section>
      </main>

      {/* No celular, o espaço de baixo deixa o rodapé à vista acima da barra de compra fixa. */}
      <footer className="flex flex-col items-center gap-2 bg-[#0b2e2f] px-5 pt-6 pb-[calc(110px+env(safe-area-inset-bottom))] text-[13px] text-white/60 md:flex-row md:justify-between md:pb-6">
        <span>NADA Studio</span>
        <span className="flex gap-6">
          <a href="/politica-de-privacidade" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Política de privacidade
          </a>
          <a href="/termos-de-uso" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Termos de uso
          </a>
        </span>
      </footer>

      <BarraVenda preco={KIT.preco} checkout={CHECKOUT} texto={KIT.botaoCurto} rotulo="Planilha do MEI 2027" />
    </div>
  );
}
