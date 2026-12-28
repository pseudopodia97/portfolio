import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Sarthak Chitade, frontend engineer. I find what's slowing a team down, fix it, then go after the next thing.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NIGHT = "#0B0D12";
const PAPER = "#F2EFE6";
const DIM = "#A9AFBC";
const CHOMP = "#FFC531";
const PELLET = "#566078";

/** The chomper as one outline: a disc with a 52 degree mouth, facing right. */
const Chomper = ({ size: s }: { size: number }) => (
  <svg width={s} height={s} viewBox="-50 -50 100 100">
    <path d="M0 0L44.94 -21.92A50 50 0 1 0 44.94 21.92Z" fill={CHOMP} />
  </svg>
);

/** The card shown when the site is shared: the name lockup, the thesis, and a stretch of track. */
export default async function OpenGraphImage() {
  const fonts = join(process.cwd(), "src/app/fonts");
  const [display, body] = await Promise.all([readFile(join(fonts, "Unbounded-Black.ttf")), readFile(join(fonts, "AtkinsonHyperlegible-Regular.ttf"))]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: NIGHT, color: PAPER, padding: "72px 80px 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Unbounded", fontSize: 148, lineHeight: 0.94, letterSpacing: "-0.03em" }}>
          <div style={{ display: "flex" }}>sarthak</div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", marginRight: 8, marginTop: 10 }}>
              <Chomper size={110} />
            </div>
            hitade
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Atkinson Hyperlegible", fontSize: 38, lineHeight: 1.3, maxWidth: 900 }}>
            Frontend engineer. I find what&apos;s slowing a team down, fix it, then go after the next thing.
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 40 }}>
            <div style={{ display: "flex", width: 180, height: 9, borderRadius: 9, background: CHOMP }} />
            <div style={{ display: "flex", marginLeft: -10 }}>
              <Chomper size={56} />
            </div>
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} style={{ display: "flex", width: 10, height: 10, borderRadius: 10, background: PELLET, marginLeft: 28, opacity: i < 5 ? 1 : 1 - (i - 4) * 0.18 }} />
            ))}
            <div style={{ display: "flex", marginLeft: "auto", fontFamily: "Atkinson Hyperlegible", fontSize: 28, color: DIM }}>sarthakchitade.in</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Unbounded", data: display, weight: 900, style: "normal" },
        { name: "Atkinson Hyperlegible", data: body, weight: 400, style: "normal" },
      ],
    },
  );
}
