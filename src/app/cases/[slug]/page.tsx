import { ViewTransition } from "react";
import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CaseShots, shots } from "@/components/CaseShots";
import { cases, formatLaunch, getCase } from "@/data/cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return {
    title: c.name,
    description: c.summary,
    alternates: { canonical: `/cases/${c.slug}` },
    openGraph: { title: `${c.name} — case CONNECTAR`, description: c.summary },
  };
}

export default async function CasePage({ params }: PageProps<"/cases/[slug]">) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  const i = cases.indexOf(c);
  const next = cases[(i + 1) % cases.length];

  return (
    <article
      className="case-plate min-h-dvh pt-16"
      style={
        {
          "--ground": c.palette.ground,
          "--ink": c.palette.ink,
          "--accent": c.palette.accent,
        } as React.CSSProperties
      }
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <nav aria-label="Navegação do case" className="flex justify-between py-6 text-sm">
          <Link href="/#cases" className="opacity-75 hover:opacity-100">
            Todos os cases
          </Link>
          <span className="tabular-nums opacity-60">
            {i + 1} de {cases.length}
          </span>
        </nav>

        <header className="grid gap-10 pb-16 md:grid-cols-12 md:pb-24">
          <div className="md:col-span-7">
            <p className="flex flex-wrap gap-x-4 text-sm opacity-70">
              <span>{c.sector}</span>
              <span>{c.place}</span>
              <span>
                Lançado em <time dateTime={c.launched}>{formatLaunch(c.launched)}</time>
              </span>
            </p>
            <h1 className="display-l mt-6">
              <ViewTransition name={`title-${c.slug}`} share="morph" default="none">
                <span className="inline-block">{c.name}</span>
              </ViewTransition>
            </h1>
          </div>
          <ViewTransition enter="rise-in" default="none">
            <p className="text-xl opacity-85 md:col-span-5 md:self-end">{c.summary}</p>
          </ViewTransition>
        </header>

        <ViewTransition name={`art-${c.slug}`} share="morph" default="none">
          <div className="relative aspect-[16/11] md:aspect-[16/10]">
            <CaseShots c={c} priority showMobile={false} sizes="(min-width: 1440px) 1360px, 100vw" />
          </div>
        </ViewTransition>

        <ViewTransition enter="rise-in" default="none">
          <div className="grid gap-16 py-20 md:grid-cols-12 md:py-28">
            <section aria-labelledby="desafio" className="md:col-span-5">
              <h2 id="desafio" className="text-sm opacity-60">O desafio</h2>
              <p className="display-m mt-4 text-[clamp(1.5rem,2.4vw,2.125rem)]">{c.challenge}</p>

              <div className="mt-12 w-[58%] max-w-[260px] overflow-hidden rounded-[1.6rem] bg-black p-[6px] shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-current/15">
                <Image
                  src={shots(c.slug).mobile}
                  alt={`${c.name} no celular`}
                  width={780}
                  height={1688}
                  sizes="260px"
                  className="h-auto w-full rounded-[1.25rem]"
                />
              </div>

              <p className="mt-12 flex items-baseline gap-4">
                <span
                  className="font-display text-7xl font-bold leading-none"
                  style={{ color: "var(--accent)", fontVariationSettings: '"wdth" 75' }}
                >
                  {c.fact.value}
                </span>
                <span className="max-w-[26ch] opacity-75">{c.fact.label}</span>
              </p>
            </section>

            <section aria-labelledby="entregamos" className="md:col-span-6 md:col-start-7">
              <h2 id="entregamos" className="text-sm opacity-60">O que construímos</h2>
              <ul className="mt-4">
                {c.built.map((b) => (
                  <li key={b} className="border-b border-current/15 py-4 text-lg">
                    {b}
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 text-sm opacity-60">Tecnologia</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.stack.map((s) => (
                  <li key={s} className="rounded-full border border-current/25 px-3.5 py-1.5 text-sm">
                    {s}
                  </li>
                ))}
              </ul>

              {c.url ? (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-14 inline-block rounded-full px-6 py-3.5 font-medium"
                  style={{ background: "var(--accent)", color: "var(--ground)" }}
                >
                  Visitar {c.domain}
                </a>
              ) : (
                <p className="mt-14 opacity-70">
                  Produto em operação com acesso restrito. Pedimos uma demonstração ao vivo pelo{" "}
                  <Link href="/#contato" className="underline underline-offset-4">
                    contato
                  </Link>
                  .
                </p>
              )}
            </section>
          </div>
        </ViewTransition>

        <Link
          href={`/cases/${next.slug}` as Route}
          className="group mb-16 flex flex-wrap items-end justify-between gap-4 border-t border-current/15 pt-10"
        >
          <span className="text-sm opacity-60">Próximo case</span>
          <span className="display-m transition-colors group-hover:text-[var(--accent)]">{next.name}</span>
        </Link>
      </div>
    </article>
  );
}
