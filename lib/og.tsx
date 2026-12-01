import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

function OwlMark() {
  return (
    <svg width="220" height="220" viewBox="0 0 40 40">
      <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#14213d" />
      <path d="M10 15 8 6.5l6.5 5.5Z M30 15l2-8.5-6.5 5.5Z" fill="#d9c2a0" />
      <ellipse cx="20" cy="22" rx="12" ry="10.5" fill="#d9c2a0" />
      <circle cx="15.2" cy="21" r="5" fill="#fffaf0" />
      <circle cx="24.8" cy="21" r="5" fill="#fffaf0" />
      <circle cx="15.6" cy="21" r="1.9" fill="#14213d" />
      <circle cx="24.4" cy="21" r="1.9" fill="#14213d" />
      <path d="M18.4 26.2h3.2l-1.6 2.8z" fill="#f2c94c" />
    </svg>
  );
}

export function renderOgImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f6f1e7",
          backgroundImage:
            "linear-gradient(to right, rgba(20,33,61,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,33,61,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          padding: "64px 72px",
          fontFamily: "serif",
          color: "#14213d",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#3f3fb0",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: title.length > 70 ? 56 : 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", marginTop: "auto", alignItems: "center", fontSize: 26, color: "#3d4a66" }}>
            <div style={{ display: "flex", width: 18, height: 18, background: "#5b5bd6", marginRight: 14, transform: "rotate(45deg)" }} />
            {footer}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <OwlMark />
        </div>
      </div>
    ),
    ogSize,
  );
}
