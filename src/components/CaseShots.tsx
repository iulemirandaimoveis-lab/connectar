import Image from "next/image";
import type { Case } from "@/data/cases";

export const shots = (slug: string) => ({
  desktop: `/cases/${slug}/desktop.webp`,
  mobile: `/cases/${slug}/mobile.webp`,
});

/**
 * Capturas reais do produto em produção: tela de desktop numa moldura de navegador
 * e a versão mobile sobreposta. Capturadas em dez/2026.
 */
export function CaseShots({
  c,
  priority = false,
  showMobile = true,
  sizes = "(min-width: 768px) 58vw, 100vw",
}: {
  c: Case;
  priority?: boolean;
  showMobile?: boolean;
  sizes?: string;
}) {
  const s = shots(c.slug);
  const host = c.domain ?? c.name;

  return (
    <div className="relative h-full w-full">
      <figure className="absolute inset-0 flex flex-col overflow-hidden rounded-[1rem] bg-[#0d0d0f] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
        <div aria-hidden="true" className="flex h-8 shrink-0 items-center gap-1.5 px-3.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-[0.6875rem] text-white/50">
            {host}
          </span>
        </div>
        <div className="relative flex-1">
          <Image
            src={s.desktop}
            alt={`Página inicial de ${c.name} em um navegador de desktop`}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-left-top"
          />
        </div>
      </figure>

      {showMobile && (
        <div className="absolute -bottom-4 right-4 hidden w-[22%] min-w-[110px] max-w-[190px] overflow-hidden rounded-[1.4rem] bg-black p-[5px] shadow-[0_24px_60px_-20px_rgb(0_0_0/0.75)] ring-1 ring-white/15 md:block">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[1.1rem]">
            <Image
              src={s.mobile}
              alt={`${c.name} no celular`}
              fill
              sizes="190px"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
