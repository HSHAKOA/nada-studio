import Link from "next/link";
import SectionMarker from "@/components/SectionMarker";

// Vitrine de Natal da home (temporada 2026). Seção preta, sem animação: é
// área de decisão. Cada linha leva à página de venda do produto, que segue
// fora do menu e do sitemap. Os preços repetem os das páginas de venda; se
// mudar lá, muda aqui.
const PRESENTES = [
  {
    nome: "Mistério da Ceia",
    texto: "Um jogo de investigação pra jogar na ceia, em PDF pra imprimir. De 6 a 8 pessoas, com personagens, pistas e a revelação no fim.",
    preco: "R$ 37",
    href: "/misterio-da-ceia",
    botao: "Ver o jogo",
  },
  {
    nome: "Kit encomendas de Natal da confeiteira",
    texto: "Cardápio de Natal editável e a planilha que calcula o preço do panetone, do pavê e da cesta antes de você aceitar o pedido.",
    preco: "R$ 27",
    href: "/kit-confeiteira",
    botao: "Ver o kit",
  },
] as const;

export default function VitrineNatal() {
  return (
    <section id="natal" aria-labelledby="natal-titulo" className="section section-invert">
      <div className="wrap">
        <SectionMarker label="natal" />
        <h2 id="natal-titulo" className="max-w-2xl text-[clamp(32px,4.2vw,52px)]">
          Feito pra este Natal<span className="ponto-final" aria-hidden="true" />
        </h2>
        <p className="prose-measure mt-5 text-white/70">
          Dois arquivos prontos, pagamento único e acesso na hora do pagamento.
        </p>
        <ul className="mt-12 border-t border-white/15">
          {PRESENTES.map((p) => (
            <li
              key={p.href}
              className="flex flex-col gap-5 border-b border-white/15 py-8 md:flex-row md:items-center md:justify-between md:gap-10"
            >
              <div className="max-w-xl">
                <h3 className="text-[clamp(24px,2.8vw,34px)]">{p.nome}</h3>
                <p className="mt-3 text-white/70">{p.texto}</p>
              </div>
              <div className="flex shrink-0 items-center gap-6">
                <span className="font-display text-[28px] font-black leading-none">{p.preco}</span>
                <Link href={p.href} className="btn btn-primary">
                  {p.botao}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
