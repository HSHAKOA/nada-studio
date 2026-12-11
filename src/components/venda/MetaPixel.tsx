import Script from "next/script";

// Pixel do Meta ("Nada Produtos") nas páginas de venda que recebem anúncio.
// Até 11/12/2026 nenhuma página do site disparava evento: o Meta só via o
// checkout da Ticto, contava 3 visitas em 31 cliques e as campanhas ficavam
// sem sinal. Aqui vão PageView e ViewContent; InitiateCheckout e Purchase
// continuam saindo da Ticto (pixel configurado no produto, no painel dela).
// O id do pixel é público (aparece no código de qualquer página com pixel).
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1199309656293954";

type Props = {
  conteudo: string; // nome do produto, igual ao da Ticto
  valor: number; // preço em reais
};

export default function MetaPixel({ conteudo, valor }: Props) {
  if (!PIXEL_ID) return null;
  const init = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(PIXEL_ID)});
fbq('track', 'PageView');
fbq('track', 'ViewContent', { content_name: ${JSON.stringify(conteudo)}, value: ${valor}, currency: 'BRL' });`;
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: init }} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
