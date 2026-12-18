import { ViewTransition } from "react";
import Link from "next/link";
import type { Route } from "next";
import { CaseShots } from "@/components/CaseShots";
import { cases, formatLaunch, type Case } from "@/data/cases";

export function Cases() {
  return (
    <section id="cases" aria-labelledby="cases-title" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <h2 id="cases-title" className="display-l max-w-[14ch]">
            Tudo o que está no ar, fomos nós.
          </h2>
          <p className="max-w-[38ch] text-ash">
            {cases.length} produtos, cada um com a própria marca. As telas são capturas reais de
            produção; as cores de cada painel são as do produto.
          </p>
        </div>

        <ol className="relative pb-[12vh]">
          {cases.map((c, i) => (
            <li
              key={c.slug}
              className="sticky mb-[8vh]"
              style={{ top: `calc(4.5rem + ${i * 0.85}rem)` }}
            >
              <Plate c={c} index={i} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Plate({ c, index }: { c: Case; index: number }) {
  const href = `/cases/${c.slug}` as Route;
  return (
    <article
      aria-labelledby={`case-${c.slug}`}
      className="case-plate grid min-h-[min(78svh,720px)] overflow-hidden rounded-[1.75rem] shadow-[0_-24px_60px_-30px_rgb(0_0_0/0.7)] md:grid-cols-12"
      style={
        {
          "--ground": c.palette.ground,
          "--ink": c.palette.ink,
          "--accent": c.palette.accent,
        } as React.CSSProperties
      }
    >
      <div className="order-2 flex flex-col p-7 md:order-1 md:col-span-5 md:p-12">
        <p className="flex flex-wrap gap-x-4 text-sm opacity-70">
          <span>{c.sector}</span>
          <span>{c.place}</span>
          <span>
            Lançado em <time dateTime={c.launched}>{formatLaunch(c.launched)}</time>
          </span>
        </p>

        <h3 id={`case-${c.slug}`} className="display-m mt-6">
          <ViewTransition name={`title-${c.slug}`} share="morph" default="none">
            <span className="inline-block">{c.name}</span>
          </ViewTransition>
        </h3>
        <p className="mt-4 max-w-[44ch] opacity-85">{c.summary}</p>

        <div className="mt-auto pt-10">
          <p className="flex items-baseline gap-3">
            <span
              className="font-display text-6xl font-bold leading-none tracking-tight"
              style={{ color: "var(--accent)", fontVariationSettings: '"wdth" 75' }}
            >
              {c.fact.value}
            </span>
            <span className="max-w-[24ch] text-sm opacity-75">{c.fact.label}</span>
          </p>

          <ul aria-label="Tecnologias" className="mt-8 flex flex-wrap gap-2 text-[0.8125rem]">
            {c.stack.map((s) => (
              <li key={s} className="rounded-full border border-current/20 px-3 py-1 opacity-80">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={href}
              className="rounded-full px-5 py-3 font-medium transition-[filter] hover:brightness-110"
              style={{ background: "var(--accent)", color: "var(--ground)" }}
            >
              Ler o case
              <span className="sr-only"> {c.name}</span>
            </Link>
            {c.url ? (
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-current/30 underline-offset-4 hover:decoration-current"
              >
                {c.domain}
              </a>
            ) : (
              <span className="text-sm opacity-60">Demonstração sob agendamento</span>
            )}
          </div>
        </div>
      </div>

      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative order-1 block min-h-[38svh] md:order-2 md:col-span-7 md:min-h-0"
      >
        <ViewTransition name={`art-${c.slug}`} share="morph" default="none">
          <div className="absolute inset-3 md:inset-5 md:bottom-8">
            <CaseShots c={c} priority={index === 0} />
          </div>
        </ViewTransition>
        <span className="absolute right-8 top-6 z-10 hidden font-display text-sm tabular-nums opacity-60">
          {String(index + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}
        </span>
      </Link>
    </article>
  );
}
