import { ImageResponse } from "next/og";

export const alt =
  "Vasper Energy — solar procurement, made simpler. B2B solar equipment sourcing for India.";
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
          background: "#111C3B",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -120,
            width: 420,
            height: 420,
            borderRadius: 9999,
            border: "2px solid rgba(231,163,48,0.35)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 120,
            bottom: -160,
            width: 360,
            height: 360,
            borderRadius: 9999,
            background: "rgba(231,163,48,0.10)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 9999,
                background: "#E7A330",
                display: "flex",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                color: "#FFFFFF",
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: -0.4,
              }}
            >
              Vasper
            </span>
            <span
              style={{
                color: "#F2C66F",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 5,
                textTransform: "uppercase",
              }}
            >
              Energy
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#F2C66F",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 36,
                height: 3,
                background: "#E7A330",
                display: "flex",
              }}
            />
            B2B solar sourcing
          </div>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 900,
              display: "flex",
            }}
          >
            Solar procurement, made simpler.
          </div>
          <div
            style={{
              color: "rgba(232,236,245,0.72)",
              fontSize: 26,
              lineHeight: 1.4,
              maxWidth: 820,
              display: "flex",
            }}
          >
            PV modules · on-grid kits · agricultural pump kits · accessories
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 22,
            color: "rgba(232,236,245,0.55)",
            fontSize: 18,
          }}
        >
          <span>Quotations for dealers, installers, EPCs &amp; contractors</span>
          <span style={{ color: "#E7A330" }}>India</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
