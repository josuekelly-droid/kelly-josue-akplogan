
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default async function AppleIcon() {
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
          background: "#F7F7F5",
          padding: 8,
          borderRadius: 38,
        }}
      >
        <img
          src={photoSrc}
          width="164"
          height="164"
          alt="Josue Kelly Akplogan"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            borderRadius: 32,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
