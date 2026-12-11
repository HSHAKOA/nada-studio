"use client";

import { useEffect, useRef } from "react";
import { movimentoLiberado } from "@/lib/motion";

// Neve do Mistério da Ceia: um canvas 2D atrás do conteúdo, sem biblioteca.
// Three.js foi avaliado e descartado: para flocos caindo, um canvas faz o mesmo
// com zero KB a mais de JavaScript.
//
// - Só anima com a classe `motion` (sem movimento reduzido). Sem ela, nada é desenhado.
// - Pausa fora da tela e com a aba oculta; DPR limitado a 2.
// - aria-hidden e pointer-events-none: não recebe foco nem clique.
// tipo "cristal": floco de seis pontas (lê bem sobre o papel claro).
// tipo "neve": ponto macio (lê bem sobre o verde escuro).

type Props = {
  cor?: string;
  tipo?: "neve" | "cristal";
  densidade?: number; // flocos por 100 000 px² de área
  alfa?: number; // multiplica a opacidade dos flocos (neve preta no papel da home: mais leve)
  className?: string;
};

type Floco = { x: number; y: number; r: number; vy: number; fase: number; giro: number; vg: number; a: number };

export default function NeveCeia({ cor = "#ffffff", tipo = "neve", densidade = 6, alfa = 1, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !movimentoLiberado()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let flocos: Floco[] = [];
    let raf = 0;
    let ultimo = 0;
    let visivel = false;

    const novo = (topo: boolean): Floco => {
      const r = tipo === "cristal" ? 5 + Math.random() * 7 : 1.2 + Math.random() * 2.6;
      return {
        x: Math.random() * W,
        y: topo ? -20 : Math.random() * H,
        r,
        vy: (tipo === "cristal" ? 14 : 22) + Math.random() * 26,
        fase: Math.random() * Math.PI * 2,
        giro: Math.random() * Math.PI,
        vg: (Math.random() - 0.5) * 0.6,
        a: (0.35 + Math.random() * 0.55) * alfa,
      };
    };

    const medir = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const alvo = Math.round(((W * H) / 100000) * densidade);
      while (flocos.length < alvo) flocos.push(novo(false));
      flocos = flocos.slice(0, alvo);
    };

    const cristal = (f: Floco) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.giro);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);
        ctx.moveTo(0, 0);
        ctx.lineTo(cx * f.r, sy * f.r);
        // ramos curtos a 60% do braço
        const bx = cx * f.r * 0.6;
        const by = sy * f.r * 0.6;
        const b = f.r * 0.3;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(ang + 0.7) * b, by + Math.sin(ang + 0.7) * b);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(ang - 0.7) * b, by + Math.sin(ang - 0.7) * b);
      }
      ctx.stroke();
      ctx.restore();
    };

    const desenhar = (dt: number, t: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = cor;
      ctx.strokeStyle = cor;
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";
      for (const f of flocos) {
        f.y += f.vy * dt;
        f.x += Math.sin(t * 0.6 + f.fase) * 12 * dt;
        f.giro += f.vg * dt;
        if (f.y > H + 20) Object.assign(f, novo(true));
        ctx.globalAlpha = f.a;
        if (tipo === "cristal") cristal(f);
        else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const passo = (agora: number) => {
      raf = 0;
      if (!visivel || document.hidden) return;
      const dt = ultimo ? Math.min(0.05, (agora - ultimo) / 1000) : 0.016;
      ultimo = agora;
      desenhar(dt, agora / 1000);
      raf = requestAnimationFrame(passo);
    };

    const retomar = () => {
      if (raf || !visivel || document.hidden) return;
      ultimo = 0;
      raf = requestAnimationFrame(passo);
    };

    const ro = new ResizeObserver(medir);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      retomar();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", retomar);
    medir();

    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", retomar);
      cancelAnimationFrame(raf);
      raf = 0;
    };
  }, [cor, tipo, densidade, alfa]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
