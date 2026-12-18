import { ImageResponse } from "next/og";

export const alt = "Nexus — Gaming, hardware and performance in one place.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const TAGS = [
  "PC BUILDER",
  "PC CHECKER",
  "BENCHMARKS",
  "GUIDES",
  "RIG GALLERY",
];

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
          padding: "56px 64px",
          backgroundColor: "#0b0c0b",
          backgroundImage:
            "radial-gradient(circle at 86% 24%, rgba(217, 255, 112, 0.22) 0%, rgba(217, 255, 112, 0) 46%), radial-gradient(circle at 12% 92%, rgba(217, 255, 112, 0.1) 0%, rgba(217, 255, 112, 0) 40%)",
          color: "#f5f5ed",
          fontFamily: "sans-serif",
          border: "1px solid rgba(217, 255, 112, 0.28)",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#d9ff70",
                color: "#0b0c0b",
                fontSize: "36px",
                fontWeight: 900,
              }}
            >
              N
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontSize: "38px",
                fontWeight: 900,
                letterSpacing: "-1.5px",
                color: "#f5f5ed",
              }}
            >
              <span>NEXUS</span>
              <span style={{ color: "#d9ff70" }}>.</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              border: "1px solid rgba(217, 255, 112, 0.45)",
              backgroundColor: "rgba(217, 255, 112, 0.1)",
              color: "#d9ff70",
              fontSize: "15px",
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#d9ff70",
              }}
            />
            <span>LIVE PC DATABASE</span>
          </div>
        </div>

        {/* Main headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "76px",
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-3px",
            }}
          >
            <span>GAMING. HARDWARE.</span>
            <span style={{ color: "#d9ff70" }}>PERFORMANCE.</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#c5cab9",
              maxWidth: "780px",
            }}
          >
            <span>
              Plan PC builds, check game compatibility, compare benchmarks, and
              explore community rigs — all in one place.
            </span>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {TAGS.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "7px 12px",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  color: "#f5f5ed",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "1.4px",
                }}
              >
                <span>{tag}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.5px",
              color: "#d9ff70",
            }}
          >
            <span>nexus-ecru-mu.vercel.app</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}