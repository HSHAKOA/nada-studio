import type { Metadata } from "next";
import Script from "next/script";
import { ViewTransition } from "react";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import MotionRoot from "@/components/MotionRoot";
import { faqItems } from "@/data/content";
import NeveNatal from "@/components/natal/NeveNatal";

// Reserva de fonte própria (@font-face "Archivo Reserva" e "Inter Reserva" em
// globals.css) no lugar da automática do next/font: aquela é uma só, medida no
// peso regular, e os títulos em 700/900 mudavam de quebra quando a fonte
// chegava (CLS de 0,15 na página de IA no 4G lento). A reserva tem um ajuste
// por peso, medido nos textos do site.
// Archivo servida do próprio repo (src/app/fonts), como a Inter: o build da
// Cloudflare falhava ao baixar a fonte do Google no Turbopack. Arquivo variável
// recortado em latin, pesos 600 a 900, largura 100, licença OFL ao lado.
const archivo = localFont({
  src: [{ path: "./fonts/archivo-latin.woff2", weight: "600 900", style: "normal" }],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Archivo Reserva"],
});

// Inter servida do próprio repo (src/app/fonts): o build não depende de baixar
// a fonte do Google, que falhava no Turbopack. É o mesmo arquivo que o Google
// entrega (Inter v20, variável, recorte latin), com a licença OFL ao lado.
const inter = localFont({
  src: [{ path: "./fonts/inter-latin.woff2", weight: "400 500", style: "normal" }],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Inter Reserva"],
});

// Roda antes da primeira pintura, uma vez por carga de documento (navegação
// interna não passa por aqui):
// - intro: toda carga nova da home (entrada, nova aba, F5) toca. Voltar e
//   avançar não tocam: a página volta como estava. Nada fica guardado no
//   navegador; o "nada-intro" de versões antigas é apagado. ?intro força.
//   Sem o atributo "tocar", a tela preta nem chega a aparecer. Se o JS não
//   começar a intro em 4 s (rede muito lenta, script bloqueado), a página
//   abre sem ela: a tela preta não prende ninguém esperando;
// - rolagem: fora voltar/avançar, a restauração do navegador fica desligada
//   já aqui, e a página nasce no topo (sem pintar no meio e pular depois). A
//   posição de cada página é do SmoothScroll;
// - movimento liberado: classe `motion` (estados iniciais das animações).
//   Se o JS não montar em 4 s, a classe sai e tudo aparece parado.
const SCRIPT_INICIAL = `(function(){var d=document.documentElement,t="";try{var n=performance.getEntriesByType("navigation")[0];t=n?n.type:"";if(t!=="back_forward")history.scrollRestoration="manual";localStorage.removeItem("nada-intro");sessionStorage.removeItem("nada-intro")}catch(e){}if(/[?&]intro\\b/.test(location.search)||(location.pathname==="/"&&t!=="back_forward"))d.setAttribute("data-intro","tocar");setTimeout(function(){if(d.getAttribute("data-intro")==="tocar"&&!document.querySelector(".intro[data-viva]"))d.setAttribute("data-intro","vista")},4000);if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){if(!window.__nadaMotion)d.classList.remove("motion")},4000)}})()`;

const siteUrl = "https://www.nadastudio.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NADA Studio · Sites e automação sob medida | Jundiaí SP",
    template: "%s · NADA Studio",
  },
  description:
    "Criação de sites, automação de atendimento e aplicações sob medida pra pequenos negócios e profissionais autônomos. Menos tarefa manual, mais tempo livre.",
  authors: [{ name: "NADA Studio" }],
  creator: "NADA Studio",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "NADA Studio",
    title: "NADA Studio · Do nada nasce tudo",
    description:
      "A gente cria seu site, tira o repetitivo das suas costas e cuida de tudo por você. Você foca no que importa: vender.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NADA Studio · Do nada nasce tudo",
    description:
      "A gente cria seu site, tira o repetitivo das suas costas e cuida de tudo por você. Você foca no que importa: vender.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "NADA Studio",
  description:
    "Criação de sites, automação de atendimento e processos com n8n, e aplicações sob medida para pequenos negócios e profissionais autônomos.",
  url: siteUrl,
  sameAs: ["https://www.instagram.com/nada.studio.br/"],
  telephone: "+5511932159328",
  areaServed: "BR",
  slogan: "Do nada nasce tudo",
  knowsAbout: [
    "criação de sites",
    "automação com n8n",
    "automação de WhatsApp",
    "automação de agendamento",
    "cobrança automática via Pix",
    "desenvolvimento de aplicações sob medida",
    "inteligência artificial aplicada a negócios",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Criação de sites" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Automação de processos e atendimento" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aplicações sob medida" } },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INICIAL }} />
        {/* Analytics depois do load: com afterInteractive o Next punha um
            preload de 174 KB no <head>, disputando banda com fontes e CSS no
            4G. A fila do dataLayer (abaixo) começa cedo; nada se perde. */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-BGYNR7JBZW"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-BGYNR7JBZW');
              document.addEventListener('click', function(e){
                var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
                if (!a) return;
                var msg = '';
                try { msg = new URL(a.href).searchParams.get('text') || ''; } catch(_) {}
                gtag('event', 'generate_lead', {
                  method: 'whatsapp',
                  cta_mensagem: msg.slice(0, 100),
                  cta_texto: (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 100),
                  pagina: location.pathname
                });
              }, { capture: true });
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body>
        <SmoothScroll />
        <MotionRoot />
        {/* Temporada de Natal (src/lib/natal.ts): neve nas páginas institucionais. */}
        <NeveNatal />
        {/* Troca de página: conteúdo sai em 150 ms e entra em 250 ms. */}
        <ViewTransition update="pagina" default="none">
          {children}
        </ViewTransition>
      </body>
    </html>
  );
}

