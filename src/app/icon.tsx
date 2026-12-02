import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Tab icon: a small neon planet on deep space. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0A0A0C", borderRadius: 14 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 34,
            background: "linear-gradient(135deg, #FF4FB0, #A855F7 45%, #3B6BFF 80%, #FF8A00)",
            boxShadow: "0 0 14px #A855F7",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
