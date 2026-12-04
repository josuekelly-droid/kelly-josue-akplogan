
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "Josue Kelly Akplogan — Full-Stack TypeScript Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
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
          background: "#F7F7F5",
          color: "#252525",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "65%",
            height: "100%",
          }}
        >
          <div
            style={{
              fontSize: 21,
              color: "#6B8F71",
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
              fontSize: 25,
              color: "#6B8F71",
              marginBottom: 18,
            }}
          >
            Full-Stack TypeScript Engineer
          </div>

          <div
            style={{
              fontSize: 19,
              color: "#777970",
            }}
          >
            Product Engineering · Platform Development
          </div>

          <div
            style={{
              fontSize: 17,
              color: "#92938B",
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
            border: "7px solid #E9E9E5",
          }}
        >
          <img
            src={photoSrc}
            alt="Josue Kelly Akplogan"
            width="310"
            height="440"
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
