
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Josue Kelly Akplogan — Full-Stack TypeScript Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function TwitterImage() {
  const photo = await readFile(
    path.join(process.cwd(), "public/images/kelly-josue-akplogan.jpeg")
  );

  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "65px",
          background: "#171918",
          color: "#F0F1ED",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "65%",
          }}
        >
          <div
            style={{
              color: "#91B697",
              fontSize: 21,
              letterSpacing: "5px",
              marginBottom: 35,
            }}
          >
            PORTFOLIO · 2026
          </div>

          <div
            style={{
              fontSize: 65,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-3px",
            }}
          >
            Josue Kelly
          </div>

          <div
            style={{
              fontSize: 65,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-3px",
              marginBottom: 30,
            }}
          >
            AKPLOGAN.
          </div>

          <div
            style={{
              color: "#91B697",
              fontSize: 25,
              marginBottom: 18,
            }}
          >
            Full-Stack TypeScript Engineer
          </div>

          <div
            style={{
              color: "#929B93",
              fontSize: 19,
            }}
          >
            Product Engineering · Platform Development
          </div>

          <div
            style={{
              color: "#929B93",
              fontSize: 17,
              marginTop: 45,
            }}
          >
            Remote · Benin · GMT+1
          </div>
        </div>

        <div
          style={{
            width: 310,
            height: 440,
            borderRadius: "155px 155px 12px 12px",
            overflow: "hidden",
            display: "flex",
            border: "7px solid #222724",
          }}
        >
          <img
            src={photoSrc}
            width="310"
            height="440"
            alt="Josue Kelly Akplogan"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
