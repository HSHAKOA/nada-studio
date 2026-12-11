"use client";

import { urlDoCheckout } from "@/components/kit/BotaoCheckout";

// Botão de compra das páginas de venda diretas (fora do visual do site):
// verde, caixa alta, arredondado e grande. Mesma regra do BotaoCheckout:
// link comum, completa o endereço com os parâmetros do anúncio no clique e,
// sem checkout configurado, leva pra oferta da página.
type Props = {
  texto: string;
  checkout: string;
  className?: string;
  marcar?: boolean;
};

export default function BotaoVenda({ texto, checkout, className = "", marcar = true }: Props) {
  return (
    <a
      href={checkout || "#oferta"}
      data-cta={marcar ? "" : undefined}
      onClick={(e) => {
        if (checkout) e.currentTarget.href = urlDoCheckout(checkout);
      }}
      className={`inline-flex min-h-16 items-center justify-center rounded-full bg-[#16a34a] px-8 py-4 text-center text-[17px] font-black uppercase leading-tight tracking-[0.02em] text-white shadow-[0_6px_0_#0f6b31,0_18px_30px_-10px_rgba(22,163,74,0.7)] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#0f6b31] md:text-[19px] ${className}`}
    >
      {texto}
    </a>
  );
}
