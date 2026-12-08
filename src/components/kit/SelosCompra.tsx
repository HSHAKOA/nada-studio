// Selos de confiança ao lado do botão de compra: pagamento, entrega e garantia.
// Só fatos verdadeiros do checkout da Ticto, nada inventado.
type Props = {
  escuro?: boolean;
  centro?: boolean;
  cor?: string;
  itens?: string[];
  className?: string;
};

const PADRAO = ["Pix ou cartão", "Acesso na hora", "Garantia de 7 dias"];

function Icone({ i, cor }: { i: number; cor: string }) {
  const comum = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: cor, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (i === 0)
    return (
      <svg {...comum}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
        <path d="M2.5 10h19" />
      </svg>
    );
  if (i === 1)
    return (
      <svg {...comum}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
      </svg>
    );
  return (
    <svg {...comum}>
      <path d="M12 2.5 4.5 5.5v6c0 4.7 3.2 8.4 7.5 10 4.3-1.6 7.5-5.3 7.5-10v-6z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </svg>
  );
}

export default function SelosCompra({ escuro = false, centro = false, cor, itens = PADRAO, className = "" }: Props) {
  const corIcone = cor ?? (escuro ? "#ffffff" : "#0a0a0a");
  return (
    <ul
      className={`mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold ${escuro ? "text-white/85" : "text-black/80"} ${centro ? "justify-center" : ""} ${className}`}
      aria-label="Compra segura"
    >
      {itens.map((t, i) => (
        <li key={t} className="flex items-center gap-1.5">
          <Icone i={i} cor={corIcone} />
          {t}
        </li>
      ))}
    </ul>
  );
}
