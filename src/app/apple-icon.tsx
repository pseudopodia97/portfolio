import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the eyeless chomper on the night ground. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0B0D12" }}>
        <svg width="116" height="116" viewBox="-50 -50 100 100">
          <path d="M0 0L44.94 -21.92A50 50 0 1 0 44.94 21.92Z" fill="#FFC531" />
        </svg>
      </div>
    ),
    size,
  );
}
