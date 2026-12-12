import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const alt = "NineTon9 Community — Engineer the Extraordinary.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/nineton9-original.jpg"));
  const source = `data:image/jpeg;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#090f1c",
        color: "#edf2fc",
        padding: "80px",
        fontFamily: "sans-serif",
        border: "2px solid #304b76",
      }}
    >
      {/* The original artwork is embedded unchanged in the social card. */}
      <img src={source} alt="" width={280} height={280} style={{ position: "absolute", right: 35, top: 160, borderRadius: 12 }} />
      <div
        style={{
          display: "flex",
          color: "#86acff",
          fontSize: 24,
          letterSpacing: 5,
          marginBottom: 45,
        }}
      >
        NINETON9 / ENGINEERING COMMUNITY
      </div>
      <div style={{ fontSize: 68, letterSpacing: -4 }}>Engineer the</div>
      <div style={{ fontSize: 68, letterSpacing: -4, color: "#8fb1ff" }}>
        Extraordinary.
      </div>
      <div style={{ fontSize: 22, color: "#a1b1c9", marginTop: 50 }}>
        SRI LANKA · EST. 2026 · BUILT TOGETHER
      </div>
    </div>,
    size,
  );
}
