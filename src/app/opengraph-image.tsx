import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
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
          padding: "72px",
          background: "#F7F2E8",
          color: "#141312",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ fontSize: 28, color: "#262220" }}>{site.name}</div>
          <div
            style={{
              fontSize: 20,
              color: "#6F675C",
              fontFamily: "monospace",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Software and articles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 92,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              color: "#141312",
              maxWidth: 900,
            }}
          >
            Dictation that reads the page first.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              color: "#6F675C",
            }}
          >
            GlyphVoice for Mac, plus articles and small useful things.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            color: "#4F7A48",
            fontFamily: "monospace",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#4F7A48",
            }}
          />
          github.com/iLittleSheep
        </div>
      </div>
    ),
    { ...size }
  );
}
