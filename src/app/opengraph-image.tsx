import { ImageResponse } from "next/og";
import { cases } from "@/data/cases";

export const alt = "CONNECTAR — Nós projetamos o que conecta.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "#1a1011",
          color: "#f3eee7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          <span style={{ color: "#fbbc00" }}>co</span>
          <span>nnectar</span>
        </div>
        <div style={{ fontSize: 110, fontWeight: 800, letterSpacing: -4, lineHeight: 0.95, maxWidth: 900 }}>
          Nós projetamos o que conecta.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a39890" }}>
          {`${cases.length} produtos em produção · controladora da Connecta Pay`}
        </div>
      </div>
    ),
    size,
  );
}
