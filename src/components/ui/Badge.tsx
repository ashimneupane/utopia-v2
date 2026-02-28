interface BadgeProps {
  label: string;
  variant?: "difficulty" | "region";
  className?: string;
}

const difficultyColors: Record<string, string> = {
  Easy: "bg-emerald-600 text-white",
  Moderate: "bg-amber-500 text-navy-900",
  Hard: "bg-orange-600 text-white",
  Extreme: "bg-red-600 text-white",
};

export default function Badge({ label, variant = "region", className = "" }: BadgeProps) {
  const colors =
    variant === "difficulty"
      ? difficultyColors[label] || "bg-navy-700 text-navy-200"
      : "bg-gold-500/90 text-navy-900 backdrop-blur-sm";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${colors} ${className}`}
    >
      {label}
    </span>
  );
}
