import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "MeridianGrid, IT company in Vadodara, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#06bfa3", color: "#071f4d" }}>
        <div style={{ display: "flex", background: "#fff", padding: "36px 70px" }}>
          <img src={`data:image/png;base64,${logo}`} width={429} height={100} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center", padding: "0 70px" }}>
          <div style={{ fontSize: 84, lineHeight: 1.08, letterSpacing: "-0.03em" }}>Whatever your IT problem is, hand it to us</div>
          <div style={{ fontSize: 34, marginTop: 32 }}>Websites, software, email, cloud and support. India and worldwide.</div>
        </div>
      </div>
    ),
    size,
  );
}
