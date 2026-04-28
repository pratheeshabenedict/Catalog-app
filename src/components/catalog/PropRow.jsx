export default function PropRow({ label, value, index = 0 }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`
        flex items-center justify-between gap-4
        px-4 py-3 sm:px-5 sm:py-3.5
        rounded-xl
        ${isEven ? "bg-surface" : "bg-surface-raised border border-border"}
      `}
    >
      <span className="text-xs sm:text-sm font-medium text-ink-secondary flex-shrink-0">
        {label}
      </span>
      <span className="text-xs sm:text-sm font-semibold text-ink text-right">
        {value}
      </span>
    </div>
  );
}