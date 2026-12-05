import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#faf8f2", // warm-ivory
        borderRadius: 7,
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top-left */}
        <path
          d="M3 5.5C3 4.67157 3.67157 4 4.5 4H12.5V12.5H3V5.5Z"
          fill="#174c4f"
          stroke="#174c4f"
          strokeWidth="1.2"
        />
        {/* Top-right */}
        <path
          d="M15.5 3.5L24.5 2C25.0523 1.90795 25.5 2.33379 25.5 2.89375V12.5H15.5V3.5Z"
          fill="#8ed8b8"
          stroke="#174c4f"
          strokeWidth="1.2"
        />
        {/* Bottom-right */}
        <path
          d="M15.5 15.5H25.5V22.5C25.5 23.3284 24.8284 24 24 24H15.5V15.5Z"
          fill="#207178"
          stroke="#174c4f"
          strokeWidth="1.2"
        />
        {/* Bottom-left */}
        <path
          d="M3 15.5H12.5V24L4 25.5C3.44772 25.5921 3 25.1662 3 24.6062V15.5Z"
          fill="#e4efe9"
          stroke="#174c4f"
          strokeWidth="1.2"
        />
      </svg>
    </div>,
    {
      ...size,
    },
  );
}
