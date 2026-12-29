import { CONTENT, SITE } from "@/data/content";
import { ImageResponse } from "next/og";

export const alt = CONTENT.es.meta.title;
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
          justifyContent: "flex-end",
          padding: 80,
          background: "#1b2327",
          color: "#eef2f2",
        }}
      >
        <div style={{ display: "flex", gap: 10, marginBottom: "auto", alignItems: "flex-end" }}>
          {[60, 100, 160, 210, 150, 90, 50].map((h, i) => (
            <div key={i} style={{ width: 44, height: h, background: h > 140 ? "#ff9a4d" : "#5f9aa0" }} />
          ))}
        </div>
        <div style={{ fontSize: 88, letterSpacing: -2 }}>{SITE.name}</div>
        <div style={{ fontSize: 40, color: "#a5b3b9", marginTop: 12 }}>
          Desarrollador Full Stack. Next.js, React, Supabase.
        </div>
      </div>
    ),
    size,
  );
}
