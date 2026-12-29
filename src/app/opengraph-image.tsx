import { ImageResponse } from "next/og";

export const alt = "QuadraLoom — Engineering the Future of Business";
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
          backgroundColor: "#080A0D",
          color: "#FFFFFF",
          padding: "64px 72px",
          border: "1px solid rgba(199, 205, 212, 0.2)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
            </svg>
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
              QuadraLoom
            </span>
          </div>
          <span
            style={{
              fontSize: 14,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#C7CDD4",
              border: "1px solid rgba(199, 205, 212, 0.35)",
              padding: "8px 16px",
            }}
          >
            Enterprise Technology
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Engineering the future of business.
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C7CDD4",
            }}
          >
            Intelligent systems. Meaningful experiences. Measurable impact.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(199, 205, 212, 0.2)",
            paddingTop: "24px",
            fontSize: 16,
            color: "#E8EBEF",
          }}
        >
          <span>Custom Software • Applied AI • Business Systems &amp; ERP</span>
          <span style={{ color: "#C7CDD4" }}>hello@quadraloom.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
