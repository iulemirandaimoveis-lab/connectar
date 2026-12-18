import type { Case } from "@/data/cases";

/**
 * Arte generativa por produto, desenhada só com a paleta real de cada marca.
 * O filamento âmbar da CONNECTAR atravessa todas as composições.
 * Determinística (sem aleatoriedade) para render estável no servidor.
 */
export function CaseArt({ c, className = "" }: { c: Case; className?: string }) {
  const { ground, accent, second, ink } = c.palette;
  const id = c.slug;

  return (
    <svg
      viewBox="0 0 800 600"
      role="img"
      aria-label={`Composição gráfica com as cores de ${c.name}`}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`v-${id}`} cx="70%" cy="30%" r="80%">
          <stop offset="0" stopColor={second} stopOpacity="0.55" />
          <stop offset="1" stopColor={ground} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={ground} />
      <rect width="800" height="600" fill={`url(#v-${id})`} />
      <Motif kind={c.motif} accent={accent} second={second} ink={ink} />
      {/* fio CONNECTAR */}
      <path
        d="M-20 470 C 140 380, 220 520, 380 430 S 620 180, 820 250"
        fill="none"
        stroke="#fbbc00"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="380" cy="430" r="5" fill="#fbbc00" />
    </svg>
  );
}

function Motif({
  kind,
  accent,
  second,
  ink,
}: {
  kind: Case["motif"];
  accent: string;
  second: string;
  ink: string;
}) {
  const range = (n: number) => Array.from({ length: n }, (_, i) => i);

  switch (kind) {
    case "rings":
      // avaliação: mira concêntrica, deslocada como um valor sendo calibrado
      return (
        <g fill="none">
          {range(9).map((i) => (
            <circle
              key={i}
              cx={520 - i * 6}
              cy={250 + i * 3}
              r={30 + i * 34}
              stroke={i === 4 ? accent : ink}
              strokeOpacity={i === 4 ? 0.95 : 0.12 + i * 0.01}
              strokeWidth={i === 4 ? 2 : 1}
            />
          ))}
          <line x1="520" y1="0" x2="520" y2="600" stroke={accent} strokeOpacity="0.35" />
          <line x1="0" y1="250" x2="800" y2="250" stroke={accent} strokeOpacity="0.35" />
        </g>
      );

    case "grid": {
      // portal: quadras urbanas com alguns imóveis em destaque
      const lit = new Set([3, 8, 14, 17, 22, 27, 31]);
      return (
        <g>
          {range(40).map((i) => {
            const col = i % 8;
            const row = Math.floor(i / 8);
            return (
              <rect
                key={i}
                x={70 + col * 86}
                y={70 + row * 94}
                width={70}
                height={76}
                rx={3}
                fill={lit.has(i) ? accent : second}
                fillOpacity={lit.has(i) ? 0.9 : 0.75}
              />
            );
          })}
        </g>
      );
    }

    case "contours":
      // loteamento: curvas de nível + lotes numa encosta
      return (
        <g fill="none">
          {range(12).map((i) => (
            <path
              key={i}
              d={`M -20 ${120 + i * 40} C 200 ${60 + i * 44}, 420 ${200 + i * 30}, 820 ${90 + i * 42}`}
              stroke={i % 4 === 0 ? accent : ink}
              strokeOpacity={i % 4 === 0 ? 0.7 : 0.14}
            />
          ))}
          {range(6).map((i) => (
            <rect
              key={`l${i}`}
              x={440 + (i % 3) * 64}
              y={110 + Math.floor(i / 3) * 70}
              width={52}
              height={52}
              fill={i === 4 ? accent : second}
              stroke={accent}
              strokeOpacity="0.6"
            />
          ))}
        </g>
      );

    case "tracks": {
      // máquinas: rastro de esteira + linha de telemetria
      const tele = range(17)
        .map((i) => `${i === 0 ? "M" : "L"} ${i * 50} ${170 + Math.sin(i * 1.3) * 40 + (i % 3) * 14}`)
        .join(" ");
      return (
        <g>
          {range(26).map((i) => (
            <rect
              key={i}
              x={-60 + i * 36}
              y={330}
              width={18}
              height={120}
              transform={`skewX(-24)`}
              fill={second}
              fillOpacity={0.25 + (i % 5) * 0.06}
            />
          ))}
          <path d={tele} fill="none" stroke={accent} strokeWidth="2.5" />
          {range(17).map((i) =>
            i % 4 === 2 ? (
              <circle key={`p${i}`} cx={i * 50} cy={170 + Math.sin(i * 1.3) * 40 + (i % 3) * 14} r="5" fill={second} />
            ) : null,
          )}
        </g>
      );
    }

    case "lake":
      // refúgio: sol baixo sobre o lago, reflexos em linhas
      return (
        <g>
          <circle cx="560" cy="250" r="110" fill={accent} fillOpacity="0.9" />
          <rect x="0" y="300" width="800" height="300" fill={second} fillOpacity="0.55" />
          {range(14).map((i) => (
            <line
              key={i}
              x1={560 - (90 - i * 5)}
              x2={560 + (90 - i * 5)}
              y1={320 + i * 18}
              y2={320 + i * 18}
              stroke={accent}
              strokeOpacity={0.75 - i * 0.05}
              strokeWidth="3"
            />
          ))}
          <path d="M0 300 L 160 210 L 260 260 L 380 180 L 520 300 Z" fill={second} />
        </g>
      );

    case "bars":
      // clube: cinco níveis em progressão
      return (
        <g>
          {range(5).map((i) => (
            <rect
              key={i}
              x={150 + i * 110}
              y={460 - (i + 1) * 70}
              width={72}
              height={(i + 1) * 70}
              fill={i === 4 ? accent : ink}
              fillOpacity={i === 4 ? 1 : 0.1 + i * 0.08}
            />
          ))}
          <rect x="150" y="470" width="512" height="4" fill={second} />
        </g>
      );

    case "orbit":
      // redesenho: órbitas ao redor do mesmo núcleo
      return (
        <g fill="none">
          {range(5).map((i) => (
            <ellipse
              key={i}
              cx="460"
              cy="280"
              rx={90 + i * 60}
              ry={40 + i * 26}
              transform={`rotate(${-18 + i * 6} 460 280)`}
              stroke={i === 2 ? accent : ink}
              strokeOpacity={i === 2 ? 0.9 : 0.16}
            />
          ))}
          <circle cx="460" cy="280" r="26" fill={accent} />
        </g>
      );
  }
}
