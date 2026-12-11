// Gorro de Natal desenhado à parte e pousado no último A do logotipo, dentro do
// mesmo viewBox da marca (0 0 2569 1285). Os paths da marca não mudam: o gorro
// é uma camada por cima, com o corpo na cor herdada e a barra e o pompom em
// branco com contorno. Some sozinho quando NATAL_ATIVO for false.
export default function GorroNatal() {
  return (
    <g data-gorro="" aria-hidden="true" transform="translate(2372 118) rotate(17) scale(0.78)">
      <path d="M -262 10 C -240 -250 -130 -515 35 -560 C 205 -600 338 -470 372 -322 C 318 -392 214 -430 158 -382 C 205 -252 242 -128 262 10 Z" />
      <path
        d="M -312 -58 C -230 -84 -60 -70 40 -86 C 150 -98 250 -78 316 -60 C 362 -46 366 54 324 70 C 240 92 120 78 10 96 C -100 110 -230 92 -320 74 C -368 62 -358 -46 -312 -58 Z"
        fill="#fff"
        stroke="currentColor"
        strokeWidth={30}
        strokeLinejoin="round"
      />
      <path
        d="M 372 -398 C 430 -400 462 -350 458 -304 C 454 -250 412 -222 366 -226 C 316 -230 284 -272 288 -318 C 292 -366 326 -396 372 -398 Z"
        fill="#fff"
        stroke="currentColor"
        strokeWidth={30}
        strokeLinejoin="round"
      />
    </g>
  );
}
