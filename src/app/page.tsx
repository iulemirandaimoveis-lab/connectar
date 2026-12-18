import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Cases } from "@/components/sections/Cases";
import { ConnectaPay } from "@/components/sections/ConnectaPay";
import { Method } from "@/components/sections/Method";
import { Contact } from "@/components/sections/Contact";
import { cases } from "@/data/cases";
import { SITE_URL, contact } from "@/data/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CONNECTAR",
    url: SITE_URL,
    email: contact.email,
    subOrganization: { "@type": "Organization", name: "Connecta Pay" },
    makesOffer: cases.map((c) => ({
      "@type": "Offer",
      itemOffered: { "@type": "CreativeWork", name: c.name, url: `${SITE_URL}/cases/${c.slug}` },
    })),
  };

  return (
    <>
      <Hero />
      <Manifesto />
      <Cases />
      <ConnectaPay />
      <Method />
      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
