
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const size = {
  width: 512,
  height: 512,
};
export const contentType = "image/png";

export default async function Icon() {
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
          justifyContent: "center",
          background: "#F7F7F5",
          padding: 20,
          borderRadius: 100,
        }}
      >
        <img
          src={photoSrc}
          width="472"
          height="472"
          alt="JK"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            borderRadius: 90,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
