// Regra: página de venda nunca fica sem o pixel do Meta.
// Roda antes de todo build (prebuild): se alguma página em src/app que leva a
// um checkout (botão ou barra de compra, ou o link da Ticto) não tiver o
// <MetaPixel />, o build falha e nada é publicado.
//
//   node scripts/qa/pixel-venda.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const APP = join(RAIZ, "src", "app");
// Sinais de página de venda: componentes de compra ou checkout da Ticto.
const VENDA = /\b(BotaoCheckout|BotaoVenda|BarraCompra|BarraVenda)\b|checkout\.ticto\.app/;
const PIXEL = /<MetaPixel\b/;

function paginas(dir) {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) return paginas(caminho);
    return /^page\.(tsx|jsx|ts|js|mdx)$/.test(nome) ? [caminho] : [];
  });
}

const semPixel = paginas(APP).filter((arquivo) => {
  const codigo = readFileSync(arquivo, "utf8");
  return VENDA.test(codigo) && !PIXEL.test(codigo);
});

if (semPixel.length) {
  console.error("\n✗ Página de venda sem pixel do Meta:");
  for (const arquivo of semPixel) console.error(`  - ${relative(RAIZ, arquivo)}`);
  console.error(
    '\nToda página de venda leva <MetaPixel conteudo="Nome do produto" valor={preço} />' +
      " (src/components/venda/MetaPixel.tsx). Ver a regra em AGENTS.md.\n"
  );
  process.exit(1);
}
console.log("✓ Pixel do Meta presente em todas as páginas de venda.");
