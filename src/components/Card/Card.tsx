import React from "react";

export type CardVariant = "default" | "bordered" | "elevated" | "flat";

export interface CardProps {
  variant?: CardVariant;
  padding?: "none" | "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    "bg-gray-900 border border-gray-800 shadow-xl shadow-black/30",
  bordered:
    "bg-gray-900/50 border border-gray-700 backdrop-blur-sm",
  elevated:
    "bg-gray-800 border border-gray-700/50 shadow-2xl shadow-black/50",
  flat:
    "bg-gray-800/40 border border-transparent",
};

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const Card: React.FC<CardProps> = ({
  variant = "default",
  padding = "md",
  children,
  className = "",
  onClick,
  hoverable = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={[
        "rounded-2xl transition-all duration-200",
        variantClasses[variant],
        paddingClasses[padding],
        hoverable
          ? "cursor-pointer hover:border-gray-600 hover:shadow-2xl hover:-translate-y-0.5"
          : "",
        onClick ? "cursor-pointer" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
};

// Sub-components
export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <div className={`mb-4 pb-4 border-b border-gray-800 ${className}`}>
    {children}
  </div>
);

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <h3 className={`text-lg font-bold text-gray-100 tracking-tight ${className}`}>
    {children}
  </h3>
);

export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <p className={`text-sm text-gray-500 mt-1 ${className}`}>{children}</p>
);

export const CardBody: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => <div className={className}>{children}</div>;

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <div className={`mt-4 pt-4 border-t border-gray-800 flex items-center gap-3 ${className}`}>
    {children}
  </div>
);
