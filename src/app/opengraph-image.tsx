import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const runtime = "edge";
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
          padding: "72px",
          background:
            "linear-gradient(135deg, #06101e 0%, #0b192c 55%, #0f3a47 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            fontWeight: 600,
            color: "#5eead4",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              background: "#2dd4bf",
            }}
          />
          Open to Forensic Science &amp; DNA Opportunities
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            {PROFILE.fullName}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#cbd5e1",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            {PROFILE.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.3)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <div>{PROFILE.location}</div>
          <div style={{ color: "#2dd4bf", fontWeight: 600 }}>
            Forensic Genetics · Medical Genetics · DNA Extraction
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
