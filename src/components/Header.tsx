import Link from "next/link";
import { Wordmark } from "./Wordmark";

const nav = [
  { href: "/#cases", label: "Cases" },
  { href: "/#connecta-pay", label: "Connecta Pay" },
  { href: "/#metodo", label: "Como trabalhamos" },
] as const;

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link href="/" aria-label="CONNECTAR, página inicial" className="rounded-sm">
          <Wordmark />
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-1 text-[0.9375rem]">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="hidden rounded-full px-3.5 py-2 text-bone/70 transition-colors hover:text-bone sm:inline-block"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/#contato"
            className="ml-2 rounded-full bg-bone px-4 py-2 font-medium text-ground-deep transition-colors hover:bg-amber"
          >
            Iniciar projeto
          </Link>
        </nav>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-ground/70 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />
    </header>
  );
}
