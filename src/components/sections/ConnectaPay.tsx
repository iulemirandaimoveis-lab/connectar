import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { contact } from "@/data/site";

const integrations = [
  {
    what: "PIX, cartão e boleto com split de recebíveis e emissão de NFS-e",
    where: "Modular Swiss",
    slug: "modular-swiss",
  },
  {
    what: "Pagamentos em stablecoin (USDT) para clientes internacionais",
    where: "IMI",
    slug: "imi-inteligencia-imobiliaria",
  },
  {
    what: "Checkout com PagBank ligado a um clube de pontos e níveis",
    where: "Maromba Club",
    slug: "maromba-club",
  },
] as const;

export function ConnectaPay() {
  return (
    <section
      id="connecta-pay"
      aria-labelledby="pay-title"
      className="relative overflow-hidden border-y border-line bg-[#1a1011]"
    >
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-28 md:grid-cols-12 md:px-10 md:py-36">
        <div className="md:col-span-6">
          {/* O fundo da arte oficial é o mesmo grafite da página: o logo se funde ao layout. */}
          <Image
            src="/brand/connecta-pay.jpg"
            alt="Connecta Pay"
            width={1000}
            height={1000}
            priority={false}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="-my-[12%] w-full max-w-[640px] select-none"
          />
        </div>

        <div className="md:col-span-6 md:pt-10">
          <h2 id="pay-title" className="display-m max-w-[20ch]">
            A Connecta Pay é nossa. Nasceu do que já cobramos por aí.
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg text-bone/80">
            A CONNECTAR é controladora da Connecta Pay, a frente de pagamentos do grupo. Ela junta
            em um só lugar as integrações que já construímos dentro dos nossos produtos — para que o
            próximo cliente comece cobrando no primeiro dia.
          </p>

          <table className="mt-12 w-full text-left">
            <caption className="mb-4 text-left text-sm text-ash">
              Integrações de pagamento já em produção no portfólio
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Integração</th>
                <th scope="col">Produto</th>
              </tr>
            </thead>
            <tbody>
              {integrations.map((row) => (
                <tr key={row.slug} className="border-t border-line align-top">
                  <td className="py-5 pr-6">{row.what}</td>
                  <td className="whitespace-nowrap py-5 text-right">
                    <Link href={`/cases/${row.slug}` as Route} className="text-amber hover:underline">
                      {row.where}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <a
            href={`mailto:${contact.email}?subject=${encodeURIComponent("Connecta Pay")}`}
            className="mt-12 inline-block rounded-full bg-amber px-6 py-3.5 font-medium text-ground-deep transition-colors hover:bg-bone"
          >
            Falar sobre a Connecta Pay
          </a>
        </div>
      </div>
    </section>
  );
}
