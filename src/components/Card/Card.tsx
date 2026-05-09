import React from "react";

export type CardVariant = "default" | "bordered" | "elevated" | "flat" | "accent-top";
export type CardAccentColor = "amber" | "blue" | "green" | "orange" | "red" | "purple";

export interface CardProps {
  variant?: CardVariant;
  accentColor?: CardAccentColor;
  padding?: "none" | "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default:    "bg-gray-900 border border-gray-800 shadow-xl shadow-black/30",
  bordered:   "bg-gray-900/50 border border-gray-700 backdrop-blur-sm",
  elevated:   "bg-gray-800 border border-gray-700/50 shadow-2xl shadow-black/50",
  flat:       "bg-gray-800/40 border border-transparent",
  "accent-top": "bg-gray-900 border border-gray-800 shadow-xl shadow-black/30",
};

const accentColorClasses: Record<CardAccentColor, string> = {
  amber:  "before:bg-amber-400",
  blue:   "before:bg-sky-400",
  green:  "before:bg-emerald-400",
  orange: "before:bg-orange-400",
  red:    "before:bg-red-400",
  purple: "before:bg-violet-400",
};

const paddingClasses = {
  none: "",
  sm:   "p-4",
  md:   "p-6",
  lg:   "p-8",
};

export const Card: React.FC<CardProps> = ({
  variant = "default",
  accentColor = "amber",
  padding = "md",
  children,
  className = "",
  onClick,
  hoverable = false,
}) => {
  const isAccentTop = variant === "accent-top";

  return (
    <div
      onClick={onClick}
      className={[
        "rounded-2xl transition-all duration-200 relative overflow-hidden",
        variantClasses[variant],
        paddingClasses[padding],
        // accent top border via pseudo element equivalent using a top div
        hoverable
          ? "cursor-pointer hover:border-gray-600 hover:shadow-2xl hover:-translate-y-1"
          : "",
        onClick ? "cursor-pointer" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Accent top bar */}
      {isAccentTop && (
        <div
          className={[
            "absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl",
            accentColorClasses[accentColor].replace("before:", ""),
          ].join(" ")}
        />
      )}
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children, className = "",
}) => (
  <div className={`mb-4 pb-4 border-b border-gray-800 ${className}`}>
    {children}
  </div>
);

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children, className = "",
}) => (
  <h3 className={`text-lg font-bold text-gray-100 tracking-tight ${className}`}>
    {children}
  </h3>
);

export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children, className = "",
}) => (
  <p className={`text-sm text-gray-500 mt-1 ${className}`}>{children}</p>
);

export const CardBody: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children, className = "",
}) => <div className={className}>{children}</div>;

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children, className = "",
}) => (
  <div className={`mt-4 pt-4 border-t border-gray-800 flex items-center gap-3 ${className}`}>
    {children}
  </div>
);
