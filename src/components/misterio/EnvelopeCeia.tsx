"use client";

import { useEffect, useRef, useState } from "react";

// Envelope do Mistério da Ceia em planos CSS 3D (perspective + preserve-3d):
// fundo, aba articulada, três cartas, bolso frontal e selo, cada um num
// translateZ próprio. É o mesmo rig dos vídeos (motion/src/rig/Envelope.tsx),
// aqui com o relógio da página em vez do frame do Remotion.
//
// - Abre uma vez (900 ms) quando entra na tela; "Ver o kit abrir" repete.
// - Fora da tela ou com a aba oculta, a animação pausa e continua de onde parou.
// - Com movimento reduzido, mostra o envelope aberto e parado, sem botão.
// - O espaço é reservado pela proporção do palco: nada pula quando escala.
// As cartas são amostras públicas dos PDFs finais: nunca ficha secreta ou solução.

const PINHEIRO = "#173E35";
const DOURADO = "#BE9A56";
const CREME = "#FFFDF8";

const ENV_W = 520;
const ENV_H = 360;
const CARD_W = 250;
const CARD_H = 350;
const CARD_RISE = 190;
// Palco: envelope + subida das cartas + sombra. A cena é desenhada nesse
// tamanho e escalada para a largura da coluna.
const PALCO_W = 600;
const PALCO_H = 640;
const ENV_X = 40;
const ENV_Y = 236;
const DURACAO = 900;

type Carta = { src: string; alt: string };

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const grao = (opacity: number): React.CSSProperties => ({
  position: "absolute",
  inset: 0,
  backgroundImage: NOISE,
  opacity,
  mixBlendMode: "multiply",
  pointerEvents: "none",
});

// Coreografia: selo → aba → cartas (a da frente primeiro), com fim suave.
function coreografia(u: number) {
  const seg = (a: number, b: number) => {
    const x = Math.min(1, Math.max(0, (u - a) / (b - a)));
    return 1 - Math.pow(1 - x, 3);
  };
  return {
    selo: seg(0, 0.22),
    aba: seg(0.12, 0.5),
    cartas: [seg(0.45, 0.88), seg(0.5, 0.94), seg(0.4, 0.84)],
    tiltX: 10 - 3 * seg(0, 1),
    tiltY: -10 + 5 * seg(0, 1),
  };
}

function Estrela({ tamanho = 30, cor = "#d8b46e" }: { tamanho?: number; cor?: string }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0 59 34 85 15 66 41 100 50 66 59 85 85 59 66 50 100 41 66 15 85 34 59 0 50 34 41 15 15 41 34Z" fill={cor} />
    </svg>
  );
}

function Cena({ u, cartas }: { u: number; cartas: [Carta, Carta, Carta] }) {
  const s = coreografia(u);
  const abaGraus = 180 * s.aba;
  const cosAba = Math.cos((abaGraus * Math.PI) / 180);
  const abaNaFrente = s.aba < 0.5; // troca de profundidade quando a aba fica de perfil
  const abaH = ENV_H * 0.58;
  return (
    <div style={{ position: "absolute", left: ENV_X, top: ENV_Y, width: ENV_W, height: ENV_H, perspective: 1500 }}>
      {/* sombra de contato no chão */}
      <div
        style={{
          position: "absolute",
          left: 20,
          right: 0,
          top: ENV_H - 18,
          height: 54,
          borderRadius: "50%",
          background: "rgba(24,24,24,.42)",
          filter: "blur(18px)",
          opacity: 0.8,
          transform: "translate(14px, 10px) rotateZ(-4deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `rotateX(${s.tiltX}deg) rotateY(${s.tiltY}deg) rotateZ(-4deg)`,
        }}
      >
        {/* fundo interno */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 6,
            background: "linear-gradient(180deg,#0b2a23,#123a31 55%,#174538)",
            transform: "translateZ(0px)",
          }}
        />
        {/* aba: gira no eixo de cima; na frente fechada, atrás das cartas aberta */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: ENV_W,
            height: abaH,
            transformOrigin: "50% 0%",
            transform: `translateZ(${abaNaFrente ? 14 : 1}px) scaleY(${cosAba})`,
            filter: `brightness(${0.78 + 0.22 * Math.abs(cosAba)})`,
            clipPath: "polygon(0 0,100% 0,50% 100%)",
            // frente: papel verde do envelope; verso (aba aberta): forro com riscas douradas
            background: abaNaFrente
              ? "linear-gradient(170deg,#2b6252,#1c4b3e 70%,#163f34)"
              : "repeating-linear-gradient(135deg,rgba(190,154,86,.22) 0 2px,transparent 2px 14px),linear-gradient(10deg,#e9dcc0,#d8c7a3)",
          }}
        >
          <div style={grao(0.18)} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 3, background: "rgba(190,154,86,.55)" }} />
        </div>
        {/* cartas: [esquerda, direita, frente] */}
        {cartas.map((c, i) => {
          const r = s.cartas[i];
          const lado = i === 0 ? -1 : i === 1 ? 1 : 0;
          return (
            <div
              key={c.src}
              style={{
                position: "absolute",
                width: CARD_W,
                height: CARD_H,
                left: (ENV_W - CARD_W) / 2 + lado * 82 * r,
                top: 6 - CARD_RISE * r * (lado === 0 ? 1 : 0.84),
                background: CREME,
                borderRadius: 3,
                overflow: "hidden",
                // borda em degraus dá espessura de papel grosso
                boxShadow: "1px 1px 0 #ece2cf, 2px 2px 0 #e1d5bf, 3px 3px 0 #d3c5ab, 8px 12px 20px rgba(0,0,0,.28), 0 0 0 1px #d7cab6",
                transform: `translateZ(${lado === 0 ? 8 : lado < 0 ? 4 : 6}px) rotateZ(${lado * 9 * r}deg)`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- plano da cena 3D, tamanho fixo */}
              <img
                src={c.src}
                alt={c.alt}
                width={CARD_W}
                height={CARD_H}
                draggable={false}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
          );
        })}
        {/* bolso frontal com corte em V */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 6,
            transform: "translateZ(12px)",
            clipPath: "polygon(0 0,50% 52%,100% 0,100% 100%,0 100%)",
            background: `linear-gradient(160deg,#25594a,${PINHEIRO} 60%,#123329)`,
            boxShadow: "inset 0 -2px 0 rgba(0,0,0,.25)",
          }}
        >
          <svg width={ENV_W} height={ENV_H} style={{ position: "absolute", inset: 0 }} aria-hidden="true">
            <path d={`M0 ${ENV_H} L${ENV_W / 2} ${ENV_H * 0.5} L${ENV_W} ${ENV_H}`} fill="none" stroke="rgba(0,0,0,.22)" strokeWidth="2" />
            <path d={`M0 ${ENV_H - 2} L${ENV_W / 2} ${ENV_H * 0.5 - 2} L${ENV_W} ${ENV_H - 2}`} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="1.5" />
          </svg>
          <div style={grao(0.2)} />
          <div
            style={{
              position: "absolute",
              left: 30,
              bottom: 26,
              fontFamily: "var(--font-display), sans-serif",
              fontWeight: 900,
              fontSize: 19,
              letterSpacing: 3,
              color: "#efe3c8",
            }}
          >
            MISTÉRIO DA CEIA
          </div>
          <div style={{ position: "absolute", right: 30, bottom: 29, fontWeight: 700, fontSize: 13, letterSpacing: 3, color: DOURADO }}>
            CASO 001
          </div>
        </div>
        {/* selo vinho em relevo: sai do caminho antes da aba abrir */}
        <div
          style={{
            position: "absolute",
            width: 86,
            height: 86,
            borderRadius: "50%",
            left: ENV_W / 2 - 43 + 165 * s.selo,
            top: abaH - 50 + 22 * s.selo,
            background: "radial-gradient(circle at 36% 30%,#c4505f,#9c2638 45%,#6d1525)",
            boxShadow: "inset 0 2px 3px rgba(255,255,255,.25), inset 0 -4px 6px rgba(0,0,0,.35), 4px 7px 10px rgba(0,0,0,.35)",
            display: "grid",
            placeItems: "center",
            transform: `translateZ(16px) rotateZ(${-8 + 32 * s.selo}deg)`,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              border: "2px solid rgba(232,170,170,.45)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <Estrela />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EnvelopeCeia({ cartas }: { cartas: [Carta, Carta, Carta] }) {
  const palco = useRef<HTMLDivElement>(null);
  // Sem JavaScript, o envelope aparece fechado e a página segue inteira.
  const [u, setU] = useState(0);
  const [escala, setEscala] = useState<number | null>(null);
  const progresso = useRef(0);
  const tocando = useRef(false);
  const visivel = useRef(false);
  const raf = useRef(0);
  const ultimo = useRef(0);

  // Avança o relógio só enquanto a cena está na tela e a aba está visível.
  const passo = (agora: number) => {
    if (!tocando.current || !visivel.current || document.hidden) {
      raf.current = 0;
      return;
    }
    const dt = ultimo.current ? agora - ultimo.current : 16;
    ultimo.current = agora;
    progresso.current = Math.min(1, progresso.current + dt / DURACAO);
    setU(progresso.current);
    if (progresso.current >= 1) {
      tocando.current = false;
      raf.current = 0;
      return;
    }
    raf.current = requestAnimationFrame(passo);
  };

  const retomar = () => {
    if (raf.current || !tocando.current) return;
    ultimo.current = 0;
    raf.current = requestAnimationFrame(passo);
  };

  const tocar = () => {
    progresso.current = 0;
    tocando.current = true;
    setU(0);
    retomar();
  };

  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");

    const ro = new ResizeObserver(([e]) => setEscala(e.contentRect.width / PALCO_W));
    ro.observe(el);

    let jaAbriu = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visivel.current = e.isIntersecting;
        if (!e.isIntersecting) return;
        if (reduzido.matches) {
          progresso.current = 1;
          setU(1);
          return;
        }
        if (!jaAbriu) {
          jaAbriu = true;
          tocar();
        } else retomar();
      },
      { threshold: 0.25 },
    );
    io.observe(el);

    const aoTrocarAba = () => {
      if (!document.hidden) retomar();
    };
    document.addEventListener("visibilitychange", aoTrocarAba);
    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", aoTrocarAba);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- liga uma vez; as funções leem só refs
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[560px]">
      <div
        ref={palco}
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${PALCO_W} / ${PALCO_H}` }}
        role="img"
        aria-label="Envelope verde com selo vinho se abrindo e mostrando três folhas do jogo: a capa do Comece aqui, a parte pública da ficha da personagem Aline e a primeira pista."
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: PALCO_W,
            height: PALCO_H,
            transformOrigin: "0 0",
            transform: `scale(${escala ?? 0.8})`,
            opacity: escala === null ? 0 : 1,
          }}
        >
          <Cena u={u} cartas={cartas} />
        </div>
      </div>
      <figcaption className="mt-2 flex justify-center motion-reduce:hidden">
        <button
          type="button"
          onClick={tocar}
          className="link-u inline-flex min-h-11 items-center gap-2 text-[15px] text-black/70"
        >
          <span aria-hidden>↻</span> Ver o kit abrir
        </button>
      </figcaption>
    </figure>
  );
}
