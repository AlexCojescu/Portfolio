import { ImageResponse } from "next/og";

export const alt = "Alexandru Cojescu — AI, software engineering, and business projects";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#000", color: "#fff", padding: 90 }}>
      <div style={{ fontSize: 30, color: "#a1a1aa", marginBottom: 40 }}>PORTFOLIO</div>
      <div style={{ fontSize: 76, fontWeight: 700 }}>Alexandru Cojescu</div>
      <div style={{ fontSize: 30, color: "#d4d4d8", marginTop: 30 }}>AI · Software Engineering · Business</div>
      <div style={{ fontSize: 24, color: "#a1a1aa", marginTop: 60 }}>www.alexandrucojescu.com</div>
    </div>,
    size,
  );
}
