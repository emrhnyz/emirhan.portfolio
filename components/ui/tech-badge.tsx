type TechBadgeProps = {
  label: string;
  variant?: "default" | "emerald" | "blue";
};

const variants = {
  default: "bg-white/5 text-zinc-300 border-white/10",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

export function TechBadge({ label, variant = "default" }: TechBadgeProps) {
  return (
    <span
      className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold border ${variants[variant]}`}
    >
      {label}
    </span>
  );
}
