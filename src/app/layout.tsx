import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/data/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  axes: ["wdth", "opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CONNECTAR — Engenharia de produto digital",
    template: "%s · CONNECTAR",
  },
  description:
    "A CONNECTAR projeta, constrói e opera produtos digitais: IMI, Mano Imóveis, Modular Swiss, Tracktor Green, Fazenda Lago São Francisco, Maromba Club — e é dona da Connecta Pay.",
  keywords: [
    "CONNECTAR",
    "Connecta Pay",
    "engenharia de produto",
    "desenvolvimento Next.js",
    "CTO as a Service",
    "proptech",
    "fintech",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "CONNECTAR",
    title: "CONNECTAR — Nós projetamos o que conecta.",
    description:
      "Seis produtos em produção, cinco setores, uma fintech própria.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1a1011",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${geist.variable}`}>
      <body className="grain min-h-dvh">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-amber focus:px-4 focus:py-2 focus:text-ground-deep"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
