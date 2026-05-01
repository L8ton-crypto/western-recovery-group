import clsx from "clsx";

type Props = {
  className?: string;
  variant?: "light" | "dark";
  showWordmark?: boolean;
};

export function Logo({ className, variant = "light", showWordmark = true }: Props) {
  const navy = variant === "light" ? "#0A1A33" : "#FFFFFF";
  const yellow = "#FFC107";
  const text = variant === "light" ? "#0A1A33" : "#FFFFFF";

  return (
    <span className={clsx("inline-flex items-center gap-3", className)} aria-label="Western Recovery Group">
      <svg
        viewBox="0 0 64 56"
        className="h-9 w-auto shrink-0"
        aria-hidden="true"
      >
        {/* W mark — navy outer Vs with yellow inner V */}
        <path
          d="M2 6 L14 6 L22 38 L26 22 L18 6 L30 6 L36 22 L40 6 L52 6 L62 6 L50 50 L40 50 L32 26 L24 50 L14 50 Z"
          fill={navy}
        />
        <path
          d="M28 6 L36 6 L42 28 L40 38 L34 14 Z"
          fill={yellow}
        />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display text-[1.05rem] font-extrabold italic tracking-tight"
            style={{ color: text }}
          >
            WESTERN
          </span>
          <span
            className="font-display text-[0.7rem] font-bold italic tracking-[0.18em]"
            style={{ color: yellow }}
          >
            RECOVERY GROUP
          </span>
        </span>
      )}
    </span>
  );
}
