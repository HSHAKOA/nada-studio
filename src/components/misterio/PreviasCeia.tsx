"use client";

import { useRef, useState } from "react";

// Prévias públicas dos PDFs com ampliação num <dialog> nativo:
// abre com clique ou Enter, fecha com Esc, com o botão Fechar ou com um toque
// em qualquer lugar, e o foco volta para a miniatura que abriu.
// Só carrega as mesmas imagens públicas já listadas: nada de segredo no DOM.

type Previa = { src: string; largura: number; altura: number; alt: string; legenda: string };

export default function PreviasCeia({ previas, fundo }: { previas: Previa[]; fundo: string }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const origem = useRef<HTMLButtonElement | null>(null);
  const [aberta, setAberta] = useState<Previa | null>(null);

  const abrir = (p: Previa, botao: HTMLButtonElement) => {
    origem.current = botao;
    setAberta(p);
    dialogo.current?.showModal();
  };

  const fechar = () => dialogo.current?.close();

  return (
    <>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {previas.map((p) => (
          <li key={p.src}>
            <figure>
              <button
                type="button"
                onClick={(e) => abrir(p, e.currentTarget)}
                aria-label={`Ampliar: ${p.legenda}`}
                className="group block w-full cursor-zoom-in"
              >
                <span
                  className="flex aspect-[4/5] items-center justify-center p-4 transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1"
                  style={{ backgroundColor: fundo, boxShadow: "0 0 0 1px #e4d9c6" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- export estático, imagem já otimizada em webp */}
                  <img src={p.src} alt={p.alt} width={p.largura} height={p.altura} loading="lazy" className="max-h-full w-auto object-contain" />
                </span>
              </button>
              <figcaption className="mt-3 text-[14px] text-black/60">{p.legenda}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogo}
        aria-label={aberta ? aberta.legenda : "Prévia ampliada"}
        onClose={() => {
          setAberta(null);
          origem.current?.focus();
        }}
        onClick={fechar}
        className="m-auto max-h-[92svh] w-[min(92vw,900px)] bg-transparent p-0 backdrop:bg-black/80"
      >
        {aberta && (
          <div className="flex flex-col items-end gap-3">
            <button
              type="button"
              onClick={fechar}
              autoFocus
              className="inline-flex min-h-11 items-center px-4 text-[15px] font-medium text-white underline underline-offset-4"
            >
              Fechar
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element -- mesma imagem pública da miniatura */}
            <img
              src={aberta.src}
              alt={aberta.alt}
              width={aberta.largura}
              height={aberta.altura}
              className="mx-auto max-h-[80svh] w-auto max-w-full object-contain"
            />
            <p className="w-full text-center text-[14px] text-white/80">{aberta.legenda}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
