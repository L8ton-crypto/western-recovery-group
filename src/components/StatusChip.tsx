import clsx from "clsx";

type Props = {
  variant?: "light" | "dark";
  className?: string;
};

export function StatusChip({ variant = "dark", className }: Props) {
  const isDark = variant === "dark";
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold",
        isDark
          ? "border-white/15 bg-white/5 text-white/90 backdrop-blur"
          : "border-navy-800/10 bg-white text-navy-900 shadow-sm",
        className
      )}
    >
      <span className="relative inline-flex h-2 w-2 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full text-emerald-400 pulse-ring" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      Crews available now · Newport
    </span>
  );
}
