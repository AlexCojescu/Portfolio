import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = `${SITE_CONFIG.name} — Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(20, 184, 166, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(99, 102, 241, 0.16), transparent 45%)",
          padding: "56px 64px",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "14px",
                border: "2px solid #27272a",
                backgroundColor: "#09090b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: "#ffffff",
              }}
            >
              AC
            </div>
            <span
              style={{
                fontSize: "22px",
                color: "#a1a1aa",
                fontWeight: 600,
              }}
            >
              alexandrucojescu.com
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "999px",
              border: "1px solid #27272a",
              backgroundColor: "#09090b",
              padding: "10px 20px",
              fontSize: "18px",
              color: "#2dd4bf",
              fontWeight: 600,
            }}
          >
            Los Angeles, California
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            borderRadius: "24px",
            border: "1px solid #27272a",
            backgroundColor: "rgba(9, 9, 11, 0.9)",
            padding: "44px 48px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#d4d4d8",
              maxWidth: "920px",
            }}
          >
            Computer Science at UC Merced — Deep Learning, AI Strategy
            Consulting, and Full-Stack Systems
          </div>
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "8px",
            }}
          >
            {["Deep Learning", "Agentic AI", "Next.js & TypeScript", "PyTorch & C++"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    borderRadius: "999px",
                    border: "1px solid #3f3f46",
                    backgroundColor: "#18181b",
                    padding: "8px 18px",
                    fontSize: "18px",
                    color: "#e4e4e7",
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>Programmatic.it • VetteClothing • TechLiberate</span>
          <span>github.com/AlexCojescu</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
