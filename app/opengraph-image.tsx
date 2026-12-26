import { ImageResponse } from "next/og";

export const alt =
  "Perioxia Technology | AI Software & Data Infrastructure";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0B0C0E",
          color: "#F4F3EF",
          fontFamily: "sans-serif",
          border: "1px solid rgba(244, 243, 239, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(244, 243, 239, 0.12)",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "6px",
                backgroundColor: "#4B6BFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "9999px",
                  backgroundColor: "#F4F3EF",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                PERIOXIA TECHNOLOGY
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "15px",
              letterSpacing: "0.14em",
              color: "#A1A1AA",
            }}
          >
            NEW DELHI · GURUGRAM · NOIDA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              maxWidth: "960px",
            }}
          >
            Software systems built for clarity and scale.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#A1A1AA",
              maxWidth: "860px",
            }}
          >
            Visiblo AI visibility analytics, Perioxia CRM, and custom data
            platforms engineered for long-term reliability.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 243, 239, 0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <span>Visiblo</span>
            <span>·</span>
            <span>Perioxia CRM</span>
            <span>·</span>
            <span>Data Platforms</span>
          </div>
          <span style={{ color: "#4B6BFF", fontWeight: 600 }}>perioxia.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
