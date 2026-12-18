/**
 * Portfólio da CONNECTAR — produtos projetados, construídos e operados pela casa.
 * Fonte: projetos em produção na conta Vercel da CONNECTAR (mapeados em dez/2026).
 *
 * `url` só é preenchida quando o produto tem domínio público próprio.
 * Os endereços *.vercel.app destes projetos estão atrás de Vercel Authentication
 * e mostrariam uma tela de login a visitantes; por isso não são linkados.
 */

export type Palette = {
  /** fundo dominante do produto */
  ground: string;
  /** cor de texto sobre o fundo */
  ink: string;
  /** acento principal da marca */
  accent: string;
  /** acento secundário */
  second: string;
};

export type Case = {
  slug: string;
  name: string;
  /** frase curta que diz o que o produto é */
  summary: string;
  sector: string;
  place: string;
  launched: string; // AAAA-MM
  url?: string;
  domain?: string;
  palette: Palette;
  /** o problema que o produto resolve, em uma frase */
  challenge: string;
  /** o que entregamos */
  built: string[];
  stack: string[];
  /** um número ou fato verificável do produto */
  fact: { value: string; label: string };
  /** forma usada na arte generativa */
  motif: "rings" | "grid" | "contours" | "tracks" | "lake" | "bars" | "orbit";
};

export const cases: Case[] = [
  {
    slug: "imi-inteligencia-imobiliaria",
    name: "IMI — Inteligência Imobiliária",
    summary:
      "Plataforma de avaliação, consultoria patrimonial e corretagem de alto padrão com braço internacional.",
    sector: "Real estate & patrimônio",
    place: "Recife · Miami · Dubai",
    launched: "2026-03",
    url: "https://www.iulemirandaimoveis.com.br",
    domain: "iulemirandaimoveis.com.br",
    palette: { ground: "#060E18", ink: "#EDE6D6", accent: "#C8A44A", second: "#0B1928" },
    challenge:
      "Transformar uma consultoria imobiliária boutique em uma plataforma que avalia, aconselha e transaciona em três continentes.",
    built: [
      "Avaliações técnicas NBR 14653 com fluxo digital",
      "Portal de empreendimentos e curadoria de alto padrão",
      "Inteligência de mercado: dashboard, Índices IMI e mapa interativo",
      "Crédito e planejamento: consórcio, simuladores e planejador de aposentadoria",
      "IMI Pay em USDT e área do cliente “Minha IMI”",
      "Site em 5 idiomas, do português ao árabe",
    ],
    stack: ["Next.js", "Supabase", "PWA", "i18n · 5 idiomas", "Vercel"],
    fact: { value: "5", label: "idiomas, incluindo árabe (RTL) e japonês" },
    motif: "rings",
  },
  {
    slug: "mano-imoveis",
    name: "Mano Imóveis",
    summary:
      "Portal imobiliário com sistema operacional próprio para venda, locação e temporada.",
    sector: "Real estate",
    place: "Garanhuns · Jaboatão",
    launched: "2026-06",
    url: "https://manoimoveis.app.br",
    domain: "manoimoveis.app.br",
    palette: { ground: "#F8F9FB", ink: "#121722", accent: "#1F3A5F", second: "#D9DEE7" },
    challenge:
      "Dar a uma imobiliária regional a mesma infraestrutura digital dos grandes portais — e um back-office que a equipe usa todos os dias.",
    built: [
      "Busca por compra, locação, temporada e por mapa",
      "Páginas de lançamentos, loteamentos e plantões",
      "Serviços de avaliação e perícia",
      "Área do cliente e área do corretor",
      "Mano Imóveis OS: o sistema que opera a imobiliária",
    ],
    stack: ["Next.js", "Supabase", "PWA", "Vercel"],
    fact: { value: "OS", label: "sistema operacional próprio por trás do portal" },
    motif: "grid",
  },
  {
    slug: "modular-swiss",
    name: "Modular Swiss",
    summary:
      "Casas modulares de alto desempenho, configuradas em 3D e produzidas em fábrica.",
    sector: "Construtech",
    place: "Garanhuns",
    launched: "2026-12",
    palette: { ground: "#1A1D1F", ink: "#E9EEE9", accent: "#7FA892", second: "#2E4B3F" },
    challenge:
      "Vender uma casa industrializada antes de ela existir: o cliente escolhe o lote, monta a casa e vê o preço na hora.",
    built: [
      "Configurador 3D de modelo, acabamentos, piscina e paisagismo",
      "Mapa de lotes com status de venda em tempo real",
      "Processo em 5 etapas, do BIM à montagem por guindaste",
      "Módulo de gestão de short-stay com channel manager",
      "Gateway próprio: PIX, cartão e boleto com split e NFS-e",
    ],
    stack: ["React", "Vite", "Three.js", "Motion", "Lenis"],
    fact: { value: "383", label: "lotes mapeados no Alto Bellevue" },
    motif: "contours",
  },
  {
    slug: "tracktor-green",
    name: "Tracktor Green",
    summary:
      "Máquinas autônomas e híbridas com telemetria e controle remoto para operações territoriais.",
    sector: "Indústria & agro",
    place: "Brasil",
    launched: "2026-05",
    palette: { ground: "#0A0A0A", ink: "#EAF2E9", accent: "#4CAF50", second: "#FF8A00" },
    challenge:
      "Apresentar uma frota de máquinas pesadas como uma plataforma de software: dados, alertas e controle à distância.",
    built: [
      "Catálogo de 10 plataformas com fichas técnicas",
      "Painel de frota com telemetria e alertas simulados",
      "Controle remoto até 1 km e modos semi-autônomos",
      "Páginas por setor: solar, rodovias, agro, municípios",
      "Cotação com número de protocolo e tema claro/escuro",
    ],
    stack: ["React", "Vite", "Motion", "Charts", "Lenis"],
    fact: { value: "10", label: "plataformas de máquinas no catálogo" },
    motif: "tracks",
  },
  {
    slug: "fazenda-lago-sao-francisco",
    name: "Fazenda Lago São Francisco",
    summary:
      "Refúgio de altitude à beira do lago: hospedagem, gastronomia autoral, casamentos e museu.",
    sector: "Hospitalidade",
    place: "Garanhuns · Agreste",
    launched: "2026-07",
    palette: { ground: "#0C1310", ink: "#EFE8DA", accent: "#C9A86A", second: "#4D7359" },
    challenge:
      "Fazer o hóspede desenhar a viagem inteira antes de chegar: quarto, mesa, passeios e até o casamento.",
    built: [
      "4 tipos de acomodação com tarifas",
      "Restaurante Dom Dina com reserva de mesa",
      "Experiências filtráveis por idade, duração e intensidade",
      "Simulador de orçamento para casamentos",
      "Planejador de roteiro “Desenhe seus dias”",
    ],
    stack: ["Next.js", "OG dinâmico", "SEO técnico", "Vercel"],
    fact: { value: "4", label: "frentes num só site: estadia, mesa, eventos e museu" },
    motif: "lake",
  },
  {
    slug: "maromba-club",
    name: "Maromba Club",
    summary:
      "E-commerce de suplementos com clube de fidelidade gamificado: cada compra vira pontos.",
    sector: "Varejo & fitness",
    place: "Online + lojas físicas",
    launched: "2026-05",
    palette: { ground: "#0B0A08", ink: "#F4F1E8", accent: "#FACC15", second: "#D97706" },
    challenge:
      "Fazer o cliente voltar: transformar a recompra de suplementos em progressão de nível.",
    built: [
      "Loja com 8 categorias e checkout via PagBank",
      "Pontos por real gasto, inclusive nas lojas físicas",
      "5 níveis de Bronze a Beast Mode",
      "Resgate de recompensas e programa de indicação",
      "Painel administrativo",
    ],
    stack: ["Next.js", "PagBank", "Auth", "PWA"],
    fact: { value: "5", label: "níveis no clube, de Bronze a Beast Mode" },
    motif: "bars",
  },
  {
    slug: "imi-atlantis",
    name: "IMI Atlantis",
    summary:
      "Redesenho da experiência IMI: navegação enxuta, portfólio em destaque e USDT Pay no menu principal.",
    sector: "Real estate & patrimônio",
    place: "Recife · Dubai · EUA",
    launched: "2026-01",
    palette: { ground: "#0B1928", ink: "#EDE6D6", accent: "#C8A44A", second: "#060E18" },
    challenge:
      "Testar uma nova arquitetura de informação para a IMI sem tocar no produto em produção.",
    built: [
      "Menu reduzido com pagamento em USDT em primeiro nível",
      "Carrossel de portfólio em tela cheia",
      "Mesma base de serviços NBR, consultoria e curadoria",
      "Infraestrutura compartilhada com a IMI principal",
    ],
    stack: ["Next.js", "Supabase", "PWA", "i18n"],
    fact: { value: "2", label: "versões da IMI rodando em paralelo" },
    motif: "orbit",
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);

export const formatLaunch = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { month: "short", year: "numeric" })
    .format(new Date(y, m - 1, 1))
    .replace(".", "");
};
