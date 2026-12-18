import Link from "next/link";
import { Filament } from "@/components/Filament";
import { cases } from "@/data/cases";

const nodes = [
  { slug: "imi-inteligencia-imobiliaria", label: "IMI" },
  { slug: "modular-swiss", label: "Modular Swiss" },
  { slug: "mano-imoveis", label: "Mano Imóveis" },
  { slug: "tracktor-green", label: "Tracktor Green" },
  { slug: "fazenda-lago-sao-francisco", label: "Lago São Francisco" },
  { slug: "maromba-club", label: "Maromba Club" },
  { slug: "imi-atlantis", label: "IMI Atlantis" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden">
      <div className="hero-canvas absolute inset-0 -z-10 origin-top">
        <Filament nodes={nodes} />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
        <h1 id="hero-title" className="hero-title display-xl max-w-[11ch]">
          Nós projetamos o que conecta.
        </h1>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-[46ch] text-lg text-bone/80 md:text-xl">
            A CONNECTAR é a casa de engenharia por trás de {cases.length} produtos em produção —
            de avaliação imobiliária a máquinas autônomas — e controladora da Connecta Pay.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#cases"
              className="rounded-full bg-amber px-6 py-3.5 font-medium text-ground-deep transition-colors hover:bg-bone"
            >
              Ver os {cases.length} cases
            </Link>
            <Link
              href="/#contato"
              className="rounded-full border border-bone/25 px-6 py-3.5 font-medium transition-colors hover:border-bone"
            >
              Iniciar projeto
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
