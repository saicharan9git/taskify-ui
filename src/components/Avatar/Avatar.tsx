import React from "react";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: AvatarSize;
  online?: boolean;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: "w-6 h-6 text-[9px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};

const dotSizeClasses: Record<AvatarSize, string> = {
  xs: "w-1.5 h-1.5 border",
  sm: "w-2 h-2 border",
  md: "w-2.5 h-2.5 border-2",
  lg: "w-3 h-3 border-2",
  xl: "w-3.5 h-3.5 border-2",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getColorFromName(name: string): string {
  const colors = [
    "bg-amber-500",
    "bg-violet-500",
    "bg-emerald-500",
    "bg-sky-500",
    "bg-rose-500",
    "bg-orange-500",
    "bg-teal-500",
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = "User",
  size = "md",
  online,
  className = "",
}) => {
  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={`${sizeClasses[size]} rounded-full object-cover ring-2 ring-gray-800`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} ${getColorFromName(name)} rounded-full flex items-center justify-center font-bold text-white ring-2 ring-gray-800`}
        >
          {getInitials(name)}
        </div>
      )}

      {online !== undefined && (
        <span
          className={[
            "absolute bottom-0 right-0 rounded-full border-gray-950",
            dotSizeClasses[size],
            online ? "bg-emerald-400" : "bg-gray-600",
          ].join(" ")}
        />
      )}
    </div>
  );
};

// Avatar Group
export interface AvatarGroupProps {
  avatars: { src?: string; name: string }[];
  max?: number;
  size?: AvatarSize;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  avatars,
  max = 4,
  size = "sm",
}) => {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className="flex -space-x-2">
      {visible.map((a, i) => (
        <Avatar key={i} src={a.src} name={a.name} size={size} />
      ))}
      {remaining > 0 && (
        <div
          className={`${sizeClasses[size]} bg-gray-700 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-300 ring-2 ring-gray-800`}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};
