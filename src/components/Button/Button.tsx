import React from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "danger-solid"
  | "ghost"
  | "outline"
  | "icon-only";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  children?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  tooltip?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-amber-400 text-gray-900 hover:bg-amber-300 shadow-lg shadow-amber-400/20 hover:shadow-amber-400/40 border border-amber-300",
  secondary:
    "bg-gray-800 text-gray-100 hover:bg-gray-700 border border-gray-700 hover:border-gray-600",
  danger:
    "bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50",
  "danger-solid":
    "bg-red-500 text-white hover:bg-red-400 border border-red-400 shadow-lg shadow-red-500/20",
  ghost:
    "bg-transparent text-gray-400 hover:text-gray-100 hover:bg-gray-800/60 border border-transparent",
  outline:
    "bg-transparent text-amber-400 border border-amber-400/40 hover:border-amber-400 hover:bg-amber-400/5",
  "icon-only":
    "bg-gray-900 text-gray-400 hover:text-gray-100 hover:bg-gray-800 border border-gray-800 hover:border-gray-700",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg gap-1.5",
  md: "px-4 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3.5 text-base rounded-xl gap-2.5",
};

const iconOnlySizeClasses: Record<ButtonSize, string> = {
  sm: "w-7 h-7 rounded-lg",
  md: "w-9 h-9 rounded-xl",
  lg: "w-11 h-11 rounded-xl",
};

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  icon,
  onClick,
  children,
  type = "button",
  tooltip,
}) => {
  const isDisabled = disabled || loading;
  const isIconOnly = variant === "icon-only";

  if (isIconOnly) {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={isDisabled}
        title={tooltip}
        aria-label={tooltip}
        className={[
          "inline-flex items-center justify-center flex-shrink-0",
          "transition-all duration-200 ease-out",
          "focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:ring-offset-2 focus:ring-offset-gray-950",
          "active:scale-[0.95]",
          variantClasses["icon-only"],
          iconOnlySizeClasses[size],
          isDisabled ? "opacity-40 cursor-not-allowed pointer-events-none" : "cursor-pointer",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {loading ? (
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
        ) : (
          icon
        )}
      </button>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      title={tooltip}
      className={[
        "inline-flex items-center justify-center font-semibold tracking-wide",
        "transition-all duration-200 ease-out",
        "focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:ring-offset-2 focus:ring-offset-gray-950",
        "active:scale-[0.97]",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "",
        isDisabled ? "opacity-40 cursor-not-allowed pointer-events-none" : "cursor-pointer",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
      ) : leftIcon ? (
        <span className="flex-shrink-0">{leftIcon}</span>
      ) : null}

      {!isIconOnly && <span>{label || children}</span>}

      {!loading && rightIcon && (
        <span className="flex-shrink-0">{rightIcon}</span>
      )}
    </button>
  );
};
