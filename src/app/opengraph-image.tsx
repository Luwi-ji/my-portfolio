import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "#0b0c0e",
          color: "#ececee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontFamily: "monospace", color: "#a9adb5" }}>
          <span style={{ color: "#5ee3a1" }}>&gt;_</span>
          <span>{profile.handle}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 24, fontSize: 40, color: "#a9adb5" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#80858e" }}>
          Full-stack engineering · AI/ML · Cybersecurity · {profile.location}
        </div>
      </div>
    ),
    size,
  );
}
