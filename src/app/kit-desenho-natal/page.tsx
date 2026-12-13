import type { Metadata } from "next";
import MetaPixel from "@/components/venda/MetaPixel";
import { metadadosDePagina } from "@/lib/metadados";
import BotaoVenda from "@/components/venda/BotaoVenda";
import BarraVenda from "@/components/venda/BarraVenda";
import PerguntasKit from "@/components/kit/PerguntasKit";
import {
  AMOSTRA,
  BONUS,
  CHECKOUT,
  COMO_FUNCIONA,
  DOBRA,
  DORES,
  FAIXA,
  FECHO,
  GARANTIA,
  KIT,
  KITS,
  OFERTA,
  PARA_QUEM,
  PERGUNTAS,
} from "@/data/kit-desenho-natal";

// Página de venda direta dos Kits de desenho de Natal. Mesmo molde da
// /preco-certo-2027 (padrão das páginas low ticket), com cores de Natal.
// Só fatos: sem depoimento, sem contador de tempo, sem preço "de".
// Fora do sitemap e sem indexação enquanto o produto está em teste.
export const metadata: Metadata = {
  ...metadadosDePagina({
    titulo: "Kits de desenho de Natal para colorir",
    descricao:
      "3 kits de desenhos de Natal para imprimir e colorir, separados por idade (3 a 5, 6 a 8 e 9 a 12 anos). 45 desenhos em PDF A4 e bônus.",
    caminho: "/kit-desenho-natal",
  }),
  robots: { index: false, follow: false },
};

const ESCURO = "bg-[#7f1d1d] text-white";
const AMARELO = "text-[#facc15]";

type Kit = (typeof KITS)[number];

// Folha A4 do kit. Sem arte ainda, mostra o nome, a idade e alguns desenhos.
// `pequena`: versão da dobra, com letra menor e só 3 desenhos, pra caber na folha estreita.
function Folha({ kit, prioridade = false, pequena = false }: { kit: Kit; prioridade?: boolean; pequena?: boolean }) {
  const exemplos = pequena ? kit.exemplos.slice(0, 3) : kit.exemplos;
  // string comum: com as 3 capas preenchidas, o ramo sem arte não vira `never` no TypeScript.
  const capa: string = kit.capa;
  return (
    <div className="relative mx-auto aspect-[1/1.414] w-full max-w-[300px] rounded-lg bg-white p-4 text-[#111827] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
      {capa ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={pequena ? capa.replace(".webp", "-300.webp") : capa}
          alt={`Desenho do kit ${kit.nome} para colorir`}
          width={600}
          height={848}
          className="h-full w-full object-contain"
          fetchPriority={prioridade ? "high" : undefined}
          loading={prioridade ? undefined : "lazy"}
        />
      ) : (
        <div className={`flex h-full flex-col rounded-md border-[3px] border-dashed border-[#111827]/80 ${pequena ? "p-2.5" : "p-4"}`}>
          <p className="text-[12px] font-black uppercase tracking-[0.12em] text-[#b91c1c]">Kit {kit.numero}</p>
          <p className={`mt-1 font-black leading-[1.05] ${pequena ? "text-[16px]" : "text-[24px]"}`}>{kit.nome}</p>
          <p className={`mt-1 font-bold text-black/60 ${pequena ? "text-[11px]" : "text-[14px]"}`}>
            {kit.idade} • {kit.paginas} desenhos
          </p>
          <ul className={`flex flex-col leading-snug text-black/75 ${pequena ? "mt-2 gap-1 text-[11px]" : "mt-4 gap-1.5 text-[14px]"}`}>
            {exemplos.map((e) => (
              <li key={e} className="flex gap-2">
                <span aria-hidden className="text-[#16a34a]">★</span>
                {e}
              </li>
            ))}
          </ul>
          <p className={`mt-auto font-bold text-black/50 ${pequena ? "text-[10px]" : "text-[12px]"}`}>PDF A4 para imprimir</p>
        </div>
      )}
    </div>
  );
}

function Preco({ centro = false }: { centro?: boolean }) {
  return (
    <div className={centro ? "text-center" : ""}>
      <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-white/70">Os 3 kits por</p>
      <p className={`text-[clamp(64px,14vw,104px)] font-black leading-none tracking-[-0.04em] ${AMARELO}`}>{KIT.preco}</p>
      <p className="mt-2 text-[15px] text-white/75">{OFERTA.rotuloPreco}</p>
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

export default function KitDesenhoNatalPage() {
  const [antes, depois] = DOBRA.titulo.split(DOBRA.destaque);
  return (
    <div className="bg-white font-sans text-[#111827]">
      <MetaPixel conteudo={KIT.nome} valor={KIT.valor} />
      <p className="bg-[#facc15] px-4 py-2.5 text-center text-[12px] font-black uppercase tracking-[0.06em] text-black md:text-[14px]">
        {FAIXA}
      </p>

      <main>
        {/* 1. Dobra: dor na manchete, as folhas dos kits, preço e botão. */}
        <section className={`${ESCURO} px-5 pt-8 pb-14 md:pt-14 md:pb-20`}>
          <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="inline-block rounded-full bg-[#16a34a] px-4 py-1.5 text-[12px] font-black uppercase tracking-[0.1em] text-white md:text-[13px]">
                {DOBRA.selo}
              </p>
              <h1 className="mt-5 text-[clamp(36px,9vw,64px)] font-black leading-[1.02] tracking-[-0.03em]">
                {antes}
                <span className="text-[#facc15] underline decoration-[#facc15] decoration-4 underline-offset-[6px]">
                  {DOBRA.destaque}
                </span>
                {depois}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-[18px] leading-snug text-white/85 md:text-[20px] lg:mx-0">{DOBRA.sub}</p>
            </div>
            <div className="relative mx-auto mt-10 h-[420px] max-w-md lg:mt-0">
              <div className="absolute top-6 left-0 w-[50%] -rotate-6">
                <Folha kit={KITS[0]} prioridade pequena />
              </div>
              <div className="absolute top-0 right-0 w-[50%] rotate-6">
                <Folha kit={KITS[2]} pequena />
              </div>
              <div className="absolute top-14 left-1/2 w-[54%] -translate-x-1/2">
                <Folha kit={KITS[1]} pequena />
              </div>
            </div>
            <div className="mx-auto mt-10 max-w-xl lg:col-span-2 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-12">
              <ul className="flex flex-col gap-3">
                {DOBRA.checks.map((c) => (
                  <Check key={c}>{c}</Check>
                ))}
              </ul>
              <div className="mt-10 text-center lg:mt-0">
                <Preco centro />
                <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="mt-6 w-full max-w-md" />
                <Selos />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Dor */}
        <section className="bg-[#fff7ed] px-5 py-14 md:py-20">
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
            <p className="mt-10 rounded-2xl bg-[#14532d] p-6 text-center text-[clamp(22px,4.5vw,30px)] font-black leading-tight text-white">
              {DORES.virada}
            </p>
            <Cta claro />
          </div>
        </section>

        {/* 3. Os 3 kits, um por idade. */}
        <section className="px-5 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#b91c1c]">Um kit pra cada idade</p>
              <h2 className="mx-auto mt-3 max-w-3xl text-[clamp(30px,6vw,50px)] font-black leading-[1.05] tracking-[-0.02em]">
                45 desenhos de Natal, do mais simples ao mais caprichado.
              </h2>
            </div>
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
              {KITS.map((k) => (
                <li key={k.nome} className="flex flex-col rounded-3xl bg-[#f0fdf4] p-6">
                  <Folha kit={k} />
                  <p className="mt-6 text-[13px] font-black uppercase tracking-[0.12em] text-[#16a34a]">
                    Kit {k.numero} • {k.idade}
                  </p>
                  <p className="mt-1 text-[24px] font-black leading-tight">{k.nome}</p>
                  <p className="mt-2 text-[16px] leading-snug text-black/70">{k.traco}</p>
                </li>
              ))}
            </ul>
            <Cta claro />
          </div>
        </section>

        {/* 3b. Amostra de páginas reais */}
        <section className="bg-[#fff7ed] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-[clamp(28px,5.5vw,42px)] font-black leading-[1.05] tracking-[-0.02em]">
              Veja algumas páginas
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              {AMOSTRA.map((a) => (
                <li key={a.src} className="rounded-xl bg-white p-2 shadow-[0_10px_25px_-15px_rgba(0,0,0,0.5)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.src} alt={a.alt} width={400} height={566} loading="lazy" className="block h-auto w-full" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Como funciona */}
        <section className="bg-[#f3f4f6] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black uppercase leading-none tracking-[-0.02em]">
              É simples assim
            </h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {COMO_FUNCIONA.map((p, i) => (
                <li key={p.titulo} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                  <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#7f1d1d] text-[22px] font-black text-[#facc15]">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-[22px] font-black">{p.titulo}</p>
                  <p className="mt-1 text-[16px] text-black/70">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Bônus */}
        <section className="px-5 py-14 md:py-20">
          <div className="mx-auto max-w-3xl rounded-3xl border-4 border-dashed border-[#facc15] bg-[#fffbeb] p-6 text-center md:p-10">
            <p className="inline-block rounded-full bg-[#facc15] px-4 py-1.5 text-[13px] font-black uppercase tracking-[0.1em] text-black">
              {BONUS.selo}
            </p>
            <h2 className="mt-4 text-[clamp(28px,5.5vw,42px)] font-black leading-[1.05] tracking-[-0.02em]">{BONUS.titulo}</h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-snug text-black/75">{BONUS.texto}</p>
            <p className="mt-4 text-[17px] font-black text-[#16a34a]">Já vem junto com os kits, sem custo a mais.</p>
          </div>
        </section>

        {/* 6. Pra quem é */}
        <section className="bg-[#f0fdf4] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black leading-[1.05] tracking-[-0.02em]">Pra quem é</h2>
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
          <div className="mx-auto max-w-xl rounded-3xl border-2 border-[#facc15] bg-[#6b1717] p-6 md:p-10">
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
              <p className="mt-3 text-center text-[15px] font-bold text-[#fde68a]">{OFERTA.comparacao}</p>
              <BotaoVenda texto={KIT.botao} checkout={CHECKOUT} className="mt-6 w-full" />
              <Selos />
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
        </section>

        {/* 9. Perguntas */}
        <section className="bg-[#f3f4f6] px-5 py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-[clamp(30px,6vw,46px)] font-black leading-[1.05] tracking-[-0.02em]">Perguntas frequentes</h2>
            <PerguntasKit perguntas={PERGUNTAS} />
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
      <footer className="flex flex-col items-center gap-2 bg-[#7f1d1d] px-5 pt-6 pb-[calc(110px+env(safe-area-inset-bottom))] text-[13px] text-white/60 md:flex-row md:justify-between md:pb-6">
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

      <BarraVenda preco={KIT.preco} checkout={CHECKOUT} texto={KIT.botaoCurto} rotulo={KIT.nome} />
    </div>
  );
}
