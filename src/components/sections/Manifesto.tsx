import { cases } from "@/data/cases";

export function Manifesto() {
  const sectors = new Set(cases.map((c) => c.sector.split(" & ")[0])).size;

  return (
    <section aria-labelledby="casa-title" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-12 md:grid-cols-12">
        <h2 id="casa-title" className="display-l md:col-span-7">
          Uma casa de produto, não uma agência.
        </h2>
        <div className="space-y-6 text-lg text-bone/80 md:col-span-5 md:pt-3">
          <p>
            Não entregamos um site e vamos embora. Projetamos, escrevemos o código, colocamos no ar e
            continuamos operando. Cada produto deste portfólio roda hoje na infraestrutura que nós
            mantemos.
          </p>
          <p>
            Por isso o front-end importa tanto para nós: é onde o cliente do nosso cliente decide se
            confia. Configurador 3D, mapa de lotes em tempo real, painel de telemetria, clube com
            níveis — interface é produto.
          </p>
        </div>
      </div>

      <dl className="mt-24 grid grid-cols-2 gap-y-12 border-t border-line pt-10 md:grid-cols-4">
        {[
          { v: String(cases.length), l: "produtos em produção" },
          { v: String(sectors), l: "setores, do imobiliário ao agro" },
          { v: "5", l: "idiomas no maior deles" },
          { v: "1", l: "fintech própria: Connecta Pay" },
        ].map((s) => (
          <div key={s.l} className="flex flex-col-reverse pr-6">
            <dt className="mt-2 text-ash">{s.l}</dt>
            <dd className="display-l text-amber">{s.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
