import { getCategoryMeta } from "../../utils/categoryMeta";

const colorMap = {
  cars:      "text-cars",
  bikes:     "text-bikes",
  phones:    "text-phones",
  computers: "text-computers",
  accent:    "text-accent",
};

export default function SectionHeader({ category, itemCount }) {
  const meta = getCategoryMeta(category);
  const textColor = colorMap[meta.color] ?? colorMap.accent;

  return (
    <div className="flex items-end justify-between mb-5">
      {/* Left — icon + title + description */}
      <div className="flex items-center gap-3">
        <div
          className={`
            w-10 h-10 sm:w-11 sm:h-11
            rounded-xl flex items-center justify-center text-xl
            bg-${meta.color}-subtle border border-${meta.color}/20
          `}
        >
          {meta.emoji}
        </div>

        <div>
          <h2 className={`text-lg sm:text-xl font-bold leading-tight ${textColor}`}>
            {meta.label}
          </h2>
          <p className="text-2xs sm:text-xs text-ink-muted mt-0.5 hidden sm:block">
            {meta.description}
          </p>
        </div>
      </div>

      {/* Right — item count pill */}
      <span className="text-xs font-medium text-ink-muted bg-border px-2.5 py-1 rounded-full">
        {itemCount} {itemCount === 1 ? "item" : "items"}
      </span>
    </div>
  );
}