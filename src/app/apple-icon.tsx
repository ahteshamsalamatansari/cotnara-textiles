import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F7F3E9",
        }}
      >
        <svg
          width="136"
          height="136"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="11" y="23" width="10" height="31" fill="#49303E" />
          <rect x="11" y="10" width="10" height="4" fill="#49303E" />
          <rect x="9" y="14" width="44" height="9" fill="#49303E" />
          <rect x="44" y="21" width="9" height="6" fill="#49303E" />
          <rect x="24" y="42" width="29" height="9" fill="#B18A50" />
          <rect x="44" y="37" width="9" height="6" fill="#B18A50" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
