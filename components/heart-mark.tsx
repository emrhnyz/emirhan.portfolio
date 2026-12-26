import { lcdFont } from "@/lib/lcd-font";

/** The heart character from the car's display, used as the site mark. */
export function HeartMark({ className = "" }: { className?: string }) {
  const rows = lcdFont["\u2665"];
  let d = "";
  rows.forEach((bits, y) => {
    for (let x = 0; x < 5; x++) {
      if ((bits >> (4 - x)) & 1) d += `M${x + 0.05} ${y - 0.95}h.9v.9h-.9z`;
    }
  });

  return (
    <svg viewBox="0 0 5 6" className={className} fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
