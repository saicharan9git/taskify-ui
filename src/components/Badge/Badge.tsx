import React from "react";

export type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "purple";

export type BadgeSize = "sm" | "md" | "counter";

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  removable?: boolean;
  onRemove?: () => void;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:  "bg-gray-800 text-gray-300 border border-gray-700",
  primary:  "bg-amber-400/10 text-amber-400 border border-amber-400/25",
  success:  "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
  warning:  "bg-orange-500/10 text-orange-400 border border-orange-500/25",
  danger:   "bg-red-500/10 text-red-400 border border-red-500/25",
  info:     "bg-sky-500/10 text-sky-400 border border-sky-500/25",
  purple:   "bg-violet-500/10 text-violet-400 border border-violet-500/25",
};

const dotColors: Record<BadgeVariant, string> = {
  default: "bg-gray-400",
  primary: "bg-amber-400",
  success: "bg-emerald-400",
  warning: "bg-orange-400",
  danger:  "bg-red-400",
  info:    "bg-sky-400",
  purple:  "bg-violet-400",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm:      "px-2 py-0.5 text-[10px] rounded-md gap-1",
  md:      "px-2.5 py-1 text-xs rounded-lg gap-1.5",
  // counter: pill shape, no text-transform, used in sidebar nav badges
  counter: "px-1.5 py-0.5 text-[9px] rounded-full gap-1 min-w-[18px] justify-center",
};

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "default",
  size = "md",
  dot = false,
  removable = false,
  onRemove,
}) => {
  const isCounter = size === "counter";

  return (
    <span
      className={[
        "inline-flex items-center font-semibold",
        isCounter ? "" : "tracking-wide uppercase",
        variantClasses[variant],
        sizeClasses[size],
      ].join(" ")}
    >
      {dot && !isCounter && (
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotColors[variant]}`}
        />
      )}
      {label}
      {removable && (
        <button
          onClick={onRemove}
          className="ml-1 hover:opacity-70 transition-opacity"
          aria-label="Remove"
        >
          ×
        </button>
      )}
    </span>
  );
};
