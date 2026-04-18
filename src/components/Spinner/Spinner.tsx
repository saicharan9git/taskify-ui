import React from "react";

export type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SpinnerVariant = "primary" | "white" | "muted";

export interface SpinnerProps {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
  label?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
  xs: "w-3 h-3 border",
  sm: "w-4 h-4 border-2",
  md: "w-6 h-6 border-2",
  lg: "w-8 h-8 border-[3px]",
  xl: "w-12 h-12 border-4",
};

const variantClasses: Record<SpinnerVariant, string> = {
  primary: "border-amber-400/20 border-t-amber-400",
  white:   "border-white/20 border-t-white",
  muted:   "border-gray-700 border-t-gray-400",
};

export const Spinner: React.FC<SpinnerProps> = ({
  size = "md",
  variant = "primary",
  label,
}) => {
  return (
    <div className="inline-flex flex-col items-center gap-3">
      <div
        className={[
          "rounded-full animate-spin",
          sizeClasses[size],
          variantClasses[variant],
        ].join(" ")}
        role="status"
        aria-label={label || "Loading..."}
      />
      {label && (
        <span className="text-xs text-gray-500 font-medium tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
};
