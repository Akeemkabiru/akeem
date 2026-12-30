import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const socialImageSize = { width: 1200, height: 630 };

const INK = "#12181a";
const PAPER = "#f4f6f6";
const ACCENT = "#c42a12";

const lattice = { columns: 8, rows: 3, spacing: 30 };

interface SocialImageOptions {
  title: string;
  label: string;
}

/** A share card: the page's title beneath a scrap of the homepage's crystal. */
export function createSocialImage({ title, label }: SocialImageOptions): ImageResponse {
  const sites = Array.from({ length: lattice.rows * lattice.columns }, (_, index) => {
    const row = Math.floor(index / lattice.columns);
    const column = index % lattice.columns;
    return {
      key: index,
      cx: 8 + (column + (row % 2) / 2) * lattice.spacing,
      cy: 8 + row * lattice.spacing * 0.866,
      tagged: row === 1 && column === lattice.columns - 1,
    };
  });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: PAPER,
        color: INK,
      }}
    >
      <svg width="260" height="70" viewBox="0 0 260 70">
        {sites.map(({ key, cx, cy, tagged }) => (
          <circle key={key} cx={cx} cy={cy} r={tagged ? 7 : 4} fill={tagged ? ACCENT : INK} />
        ))}
      </svg>
      <div
        style={{
          fontSize: title.length > 48 ? 64 : 80,
          lineHeight: 1.05,
          letterSpacing: "-0.035em",
          maxWidth: 1000,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
        <span>{site.name}</span>
        <span>{label}</span>
      </div>
    </div>,
    socialImageSize,
  );
}
