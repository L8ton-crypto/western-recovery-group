import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Western Recovery Group — 24/7 Vehicle Recovery in Newport & South Wales";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background:
            "radial-gradient(ellipse at 80% 0%, rgba(255,193,7,.35), transparent 60%), #0A1A33",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="68" height="60" viewBox="0 0 64 56">
            <path
              d="M2 6 L14 6 L22 38 L26 22 L18 6 L30 6 L36 22 L40 6 L52 6 L62 6 L50 50 L40 50 L32 26 L24 50 L14 50 Z"
              fill="#FFFFFF"
            />
            <path
              d="M28 6 L36 6 L42 28 L40 38 L34 14 Z"
              fill="#FFC107"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>
              WESTERN
            </span>
            <span
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 4,
                color: "#FFC107",
              }}
            >
              RECOVERY GROUP
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span
            style={{
              fontSize: 18,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#FFC107",
              fontWeight: 700,
            }}
          >
            24/7 Emergency Dispatch · Newport, South Wales
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: 88,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            Reliable Recovery.{" "}
            <span style={{ color: "#FFC107" }}>Professional Response.</span>
          </h1>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,.18)",
          }}
        >
          <span style={{ fontSize: 22, color: "rgba(255,255,255,.75)" }}>
            On scene in under 45 minutes · westernrecovery.co.uk
          </span>
          <span
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              background: "#FFC107",
              color: "#0A1A33",
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: 0.4,
            }}
          >
            CALL 24/7
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
