import { ImageResponse } from "next/og";
import { cases, getCase } from "@/data/cases";

export const alt = "Case CONNECTAR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug) ?? cases[0];
  const { ground, ink, accent } = c.palette;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: ground,
          color: ink,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
          <span style={{ color: "#fbbc00" }}>co</span>
          <span>nnectar</span>
          <span style={{ marginLeft: 24, opacity: 0.6, fontWeight: 400 }}>case</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{c.name}</div>
          <div style={{ marginTop: 28, fontSize: 32, opacity: 0.8, maxWidth: 900 }}>{c.summary}</div>
        </div>
        <div style={{ display: "flex", height: 10, width: "100%", background: accent, borderRadius: 5 }} />
      </div>
    ),
    size,
  );
}
