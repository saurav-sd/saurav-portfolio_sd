import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

// The preview card shown when the site link is shared on LinkedIn, WhatsApp, Slack, etc.
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 80% 10%, #2a2860 0%, #08080b 55%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
          SD<span style={{ color: "#8b8cf8" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#a5a6ff", marginTop: 12 }}>{profile.role}</div>
          <div style={{ fontSize: 28, color: "#a1a1aa", marginTop: 24 }}>
            React · Next.js · TypeScript · Multi-agent AI · 5+ years
          </div>
        </div>
      </div>
    ),
    size,
  );
}
