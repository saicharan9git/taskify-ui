import React from "react";

export type ProgressBarColor = "amber" | "green" | "blue" | "orange" | "red" | "purple";
export type ProgressBarSize = "xs" | "sm" | "md";

export interface ProgressBarProps {
  value: number;
  max?: number;
  color?: ProgressBarColor;
  size?: ProgressBarSize;
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
}

const colorClasses: Record<ProgressBarColor, string> = {
  amber:  "bg-amber-400",
  green:  "bg-emerald-400",
  blue:   "bg-sky-400",
  orange: "bg-orange-400",
  red:    "bg-red-400",
  purple: "bg-violet-400",
};

const trackClasses: Record<ProgressBarColor, string> = {
  amber:  "bg-amber-400/10",
  green:  "bg-emerald-400/10",
  blue:   "bg-sky-400/10",
  orange: "bg-orange-400/10",
  red:    "bg-red-400/10",
  purple: "bg-violet-400/10",
};

const sizeClasses: Record<ProgressBarSize, string> = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2.5",
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  color = "amber",
  size = "sm",
  showLabel = false,
  label,
  animated = false,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className="text-xs text-gray-500">{label}</span>
          )}
          {showLabel && (
            <span className="text-xs font-bold text-gray-300 ml-auto">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        className={[
          "w-full rounded-full overflow-hidden",
          trackClasses[color],
          sizeClasses[size],
        ].join(" ")}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={[
            "h-full rounded-full transition-all duration-500 ease-out",
            colorClasses[color],
            animated ? "animate-pulse" : "",
          ].join(" ")}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
