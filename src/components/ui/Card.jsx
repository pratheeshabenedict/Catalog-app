export default function Card({
  children,
  className = "",
  onClick,
  role,
  tabIndex,
}) {
  const isInteractive = !!onClick;

  return (
    <div
      role={role ?? (isInteractive ? "button" : undefined)}
      tabIndex={tabIndex ?? (isInteractive ? 0 : undefined)}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isInteractive && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick(e);
        }
      }}
      className={`
        card-base
        ${isInteractive
          ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}