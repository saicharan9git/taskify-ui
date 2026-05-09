import React, { useState } from "react";

export interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  size?: "sm" | "md";
}

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  label,
  description,
  size = "md",
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isChecked = checked !== undefined ? checked : internalChecked;

  const handleToggle = () => {
    if (disabled) return;
    const next = !isChecked;
    setInternalChecked(next);
    onChange?.(next);
  };

  const trackSize = size === "sm"
    ? "w-8 h-4"
    : "w-10 h-[22px]";

  const knobSize = size === "sm"
    ? "w-3 h-3 top-0.5 left-0.5"
    : "w-[17px] h-[17px] top-[2.5px] left-[2.5px]";

  const knobTranslate = size === "sm"
    ? "translate-x-4"
    : "translate-x-[18px]";

  return (
    <div
      className={[
        "flex items-center gap-3",
        label || description ? "justify-between w-full" : "",
      ].join(" ")}
    >
      {(label || description) && (
        <div>
          {label && (
            <p className="text-sm font-semibold text-gray-100">{label}</p>
          )}
          {description && (
            <p className="text-xs text-gray-500 mt-0.5">{description}</p>
          )}
        </div>
      )}

      <button
        role="switch"
        aria-checked={isChecked}
        aria-label={label}
        onClick={handleToggle}
        disabled={disabled}
        className={[
          "relative flex-shrink-0 rounded-full transition-all duration-200 focus:outline-none",
          "focus:ring-2 focus:ring-amber-400/40 focus:ring-offset-2 focus:ring-offset-gray-950",
          trackSize,
          isChecked
            ? "bg-amber-400"
            : "bg-gray-700 border border-gray-600",
          disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
        ].join(" ")}
      >
        <span
          className={[
            "absolute rounded-full bg-white shadow-sm transition-transform duration-200",
            knobSize,
            isChecked ? knobTranslate : "translate-x-0",
          ].join(" ")}
        />
      </button>
    </div>
  );
};
