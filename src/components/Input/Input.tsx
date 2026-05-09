import React, { useState } from "react";

export type InputSize = "sm" | "md" | "lg";
export type InputState = "default" | "error" | "success" | "disabled";
export type InputType = "text" | "email" | "password" | "number" | "search" | "tel" | "textarea";

export interface InputProps {
  label?: string;
  placeholder?: string;
  type?: InputType;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  size?: InputSize;
  state?: InputState;
  helperText?: string;
  errorText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  required?: boolean;
  id?: string;
  rows?: number;
  maxLength?: number;
  showCharCount?: boolean;
}

const sizeClasses: Record<InputSize, string> = {
  sm: "px-3 py-2 text-xs rounded-lg",
  md: "px-4 py-3 text-sm rounded-xl",
  lg: "px-4 py-3.5 text-base rounded-xl",
};

const stateClasses: Record<InputState, string> = {
  default:
    "border-gray-700 bg-gray-900 text-gray-100 placeholder-gray-600 focus:border-amber-400 focus:ring-amber-400/20",
  error:
    "border-red-500/50 bg-gray-900 text-gray-100 placeholder-gray-600 focus:border-red-500 focus:ring-red-500/20",
  success:
    "border-emerald-500/50 bg-gray-900 text-gray-100 placeholder-gray-600 focus:border-emerald-500 focus:ring-emerald-500/20",
  disabled:
    "border-gray-800 bg-gray-900/50 text-gray-600 placeholder-gray-700 cursor-not-allowed",
};

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  type = "text",
  value,
  defaultValue,
  onChange,
  size = "md",
  state = "default",
  helperText,
  errorText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  required = false,
  id,
  rows = 4,
  maxLength,
  showCharCount = false,
}) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  const [charCount, setCharCount] = useState(
    (value || defaultValue || "").length
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCharCount(e.target.value.length);
    onChange?.(e);
  };

  const sharedClasses = [
    "w-full border transition-all duration-200 outline-none",
    "focus:ring-2",
    sizeClasses[size],
    stateClasses[state],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : ""}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-semibold uppercase tracking-widest text-gray-400"
        >
          {label}
          {required && <span className="ml-1 text-amber-400">*</span>}
        </label>
      )}

      {type === "textarea" ? (
        <textarea
          id={inputId}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={state === "disabled"}
          required={required}
          rows={rows}
          maxLength={maxLength}
          className={[sharedClasses, "resize-none"].join(" ")}
        />
      ) : (
        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-3 text-gray-500 pointer-events-none">
              {leftIcon}
            </span>
          )}
          <input
            id={inputId}
            type={type}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={state === "disabled"}
            required={required}
            maxLength={maxLength}
            className={[
              sharedClasses,
              leftIcon ? "pl-10" : "",
              rightIcon ? "pr-10" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          />
          {rightIcon && (
            <span className="absolute right-3 text-gray-500 pointer-events-none">
              {rightIcon}
            </span>
          )}
        </div>
      )}

      {/* Bottom row — errors, helper, char count */}
      <div className="flex items-center justify-between">
        <div>
          {state === "error" && errorText && (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <span>⚠</span> {errorText}
            </p>
          )}
          {state === "success" && (
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <span>✓</span> Looks good!
            </p>
          )}
          {helperText && state === "default" && (
            <p className="text-xs text-gray-500">{helperText}</p>
          )}
        </div>
        {(showCharCount || maxLength) && (
          <p className="text-xs text-gray-600 ml-auto">
            {charCount}{maxLength ? ` / ${maxLength}` : ""}
          </p>
        )}
      </div>
    </div>
  );
};
