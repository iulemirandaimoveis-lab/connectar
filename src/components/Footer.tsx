import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { cases } from "@/data/cases";
import { contact } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div className="max-w-sm">
          <Wordmark className="text-[2rem]" />
          <p className="mt-4 text-ash">
            Engenharia de produto digital. Controladora da Connecta Pay.
          </p>
        </div>
        <div>
          <h2 className="text-sm text-ash">Produtos que construímos</h2>
          <ul className="mt-4 space-y-2">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link href={`/cases/${c.slug}`} className="hover:text-amber">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm text-ash">Fale com a gente</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-amber">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-4 px-5 pb-10 text-sm text-ash md:px-10">
        <p>© {new Date().getFullYear()} CONNECTAR. Todos os direitos reservados.</p>
        <p>Feito por nós, em Next.js, no servidor de São Paulo da Vercel.</p>
      </div>
    </footer>
  );
}
