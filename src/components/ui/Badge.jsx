import { getCategoryMeta } from "../../utils/categoryMeta";

const colorMap = {
  cars:      "bg-cars-subtle text-cars border-cars/20",
  bikes:     "bg-bikes-subtle text-bikes border-bikes/20",
  phones:    "bg-phones-subtle text-phones border-phones/20",
  computers: "bg-computers-subtle text-computers border-computers/20",
  accent:    "bg-accent-subtle text-accent border-accent/20",
};

export default function Badge({ category, className = "" }) {
  const meta = getCategoryMeta(category);
  const colorClass = colorMap[meta.color] ?? colorMap.accent;

  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2.5 py-0.5
        text-2xs font-semibold tracking-wide uppercase
        border rounded-full
        ${colorClass} ${className}
      `}
    >
      <span>{meta.emoji}</span>
      <span>{meta.label}</span>
    </span>
  );
}