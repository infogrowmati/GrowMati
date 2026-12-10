import { ImageResponse } from "next/og";

export const alt = "growমাটি — regenerative intelligence for orchards";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        color: "#f7f2e8",
        background: "linear-gradient(135deg, #1c3027 0%, #48684e 55%, #c38c4f 100%)",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 34, letterSpacing: 5 }}>GROWMATI</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
          <span>Regenerative intelligence</span>
          <span>for orchards</span>
        </div>
        <div style={{ fontSize: 28, opacity: 0.9 }}>
          Rooted in the land. Built for what comes next.
        </div>
      </div>
    </div>,
    size,
  );
}
