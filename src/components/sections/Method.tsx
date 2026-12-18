import { cases } from "@/data/cases";

const steps = [
  {
    title: "Diagnóstico",
    body: "Entendemos o negócio, os números e o que já existe. Sai daqui um escopo com prazo e custo — ou a recomendação honesta de não construir.",
  },
  {
    title: "Desenho",
    body: "Produto, interface e arquitetura decididos juntos. Você navega no protótipo antes da primeira linha de código de produção.",
  },
  {
    title: "Construção",
    body: "Ciclos curtos com uma URL de pré-visualização a cada mudança. Você acompanha pelo link, não por relatório.",
  },
  {
    title: "Operação",
    body: "Depois do lançamento continuamos: monitoramento, evolução e, quando faz sentido, a CONNECTAR como seu time de tecnologia.",
  },
];

const capabilities = [
  { title: "Produtos web e PWA", body: "Portais, áreas logadas e apps instaláveis com Next.js e React." },
  { title: "Interfaces 3D e interativas", body: "Configuradores, mapas e painéis em tempo real com WebGL." },
  { title: "Dados e back-office", body: "Postgres via Supabase, autenticação, dashboards e sistemas internos." },
  { title: "Pagamentos", body: "PIX, cartão, boleto, split, cripto e fidelidade — via Connecta Pay." },
  { title: "IA aplicada", body: "Automação de atendimento, extração de documentos e busca sobre a base do cliente." },
  { title: "CTO as a Service", body: "Liderança técnica sênior sem o custo de um C-level em tempo integral." },
];

/** Normaliza variações (ex.: “i18n · 5 idiomas” → “i18n”). */
const norm = (s: string) => s.split(" ·")[0];

export function Method() {
  const counts = new Map<string, number>();
  cases.forEach((c) => new Set(c.stack.map(norm)).forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
  const stack = [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  return (
    <section id="metodo" aria-labelledby="metodo-title" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
      <h2 id="metodo-title" className="display-l max-w-[16ch]">
        Como um produto sai do papel com a gente.
      </h2>

      <ol className="mt-20 grid gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-ground p-7 md:p-8">
            <span className="font-display text-sm tabular-nums text-amber">Etapa {i + 1}</span>
            <h3 className="display-m mt-10 text-[1.75rem]">{s.title}</h3>
            <p className="mt-4 text-bone/75">{s.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-32 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h3 className="display-m">O que fazemos</h3>
          <dl className="mt-10 space-y-7">
            {capabilities.map((c) => (
              <div key={c.title}>
                <dt className="font-medium">{c.title}</dt>
                <dd className="mt-1 text-ash">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="md:col-span-6 md:col-start-7">
          <h3 className="display-m">Nosso stack, medido no portfólio</h3>
          <figcaption className="mt-4 max-w-[48ch] text-ash">
            Quantos dos {cases.length} produtos usam cada tecnologia. Contado a partir do que está em
            produção, não de uma lista de desejos.
          </figcaption>
          <ul className="mt-10 space-y-4">
            {stack.map(([name, n]) => (
              <li key={name} className="grid grid-cols-[8.5rem_1fr_2.5rem] items-center gap-4">
                <span>{name}</span>
                <span className="h-2 overflow-hidden rounded-full bg-ground-lift" aria-hidden="true">
                  <span
                    className="block h-full rounded-full bg-amber"
                    style={{ width: `${(n / cases.length) * 100}%` }}
                  />
                </span>
                <span className="text-right tabular-nums text-ash">
                  {n}/{cases.length}
                </span>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </section>
  );
}
