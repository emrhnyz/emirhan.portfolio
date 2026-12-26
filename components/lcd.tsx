import { lcdFont } from "@/lib/lcd-font";

const COLS = 16;
const PITCH_X = 6;
const PITCH_Y = 9;
const PAD = 5;

type LcdProps = {
  /** Two lines of up to 16 characters, like the module on the car. */
  lines: [string, string];
  label?: string;
  className?: string;
};

function dots(lines: [string, string], lit: boolean) {
  let d = "";
  lines.forEach((line, row) => {
    const chars = Array.from(line.padEnd(COLS)).slice(0, COLS);
    chars.forEach((char, col) => {
      const glyph = lcdFont[char];
      for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 5; x++) {
          const on = glyph ? ((glyph[y] >> (4 - x)) & 1) === 1 : false;
          if (on === lit) {
            d += `M${PAD + col * PITCH_X + x + 0.03} ${PAD + row * PITCH_Y + y + 0.03}h.94v.94h-.94z`;
          }
        }
      }
    });
  });
  return d;
}

export function Lcd({ lines, label, className = "" }: LcdProps) {
  const w = COLS * PITCH_X - 1 + PAD * 2;
  const h = PITCH_Y + 8 + PAD * 2;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
    >
      <rect width={w} height={h} fill="#0a1445" />
      <rect x="2" y="2" width={w - 4} height={h - 4} fill="#1a2fc0" />
      <path d={dots(lines, false)} fill="#fff" opacity=".05" />
      <path d={dots(lines, true)} fill="#fff" />
    </svg>
  );
}
