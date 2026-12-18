import { contact } from "@/data/site";

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative overflow-hidden border-t border-line">
      <svg aria-hidden="true" viewBox="0 0 1600 400" className="absolute inset-x-0 top-0 -z-10 h-[60%] w-full" preserveAspectRatio="none">
        <path
          d="M-20 330 C 300 330, 420 80, 760 120 S 1260 360, 1620 60"
          fill="none"
          stroke="#fbbc00"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mx-auto max-w-[1440px] px-5 py-32 md:px-10 md:py-44">
        <h2 id="contato-title" className="display-xl max-w-[12ch]">
          Qual é o próximo produto?
        </h2>
        <p className="mt-10 max-w-[50ch] text-lg text-bone/80">
          Conte o que você quer colocar no ar. Respondemos com perguntas, um caminho e uma estimativa —
          não com um PDF genérico.
        </p>
        <a
          href={`mailto:${contact.email}?subject=${encodeURIComponent("Novo projeto")}`}
          className="mt-12 inline-block font-display text-[clamp(1.5rem,4.5vw,3.5rem)] font-semibold tracking-tight text-amber underline decoration-amber/30 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-amber"
        >
          {contact.email}
        </a>
      </div>
    </section>
  );
}
