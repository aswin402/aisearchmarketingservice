import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  showWordmark = true,
  size = "md",
  className,
}: BrandLogoProps) {
  const iconDim = size === "sm" ? "size-7" : size === "lg" ? "size-9" : "size-8";
  const tileFill = variant === "dark" ? "#15191e" : "#000710";
  const frameStroke = variant === "dark" ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.22)";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 512 512"
        aria-hidden="true"
        className={cn(iconDim, "shrink-0")}
        fill="none"
      >
        <rect width="512" height="512" rx="112" fill={tileFill} />
        <rect
          x="76"
          y="76"
          width="360"
          height="360"
          rx="56"
          stroke={frameStroke}
          strokeWidth="14"
        />
        <path
          d="M148 372L236 132H276L364 372H316L256 196L196 372H148Z"
          fill="#ffffff"
        />
        <rect x="174" y="294" width="54" height="32" rx="6" fill="#ffffff" />
        <rect x="284" y="294" width="54" height="32" rx="6" fill="#ffffff" />
        <rect x="234" y="282" width="44" height="56" rx="10" fill="#ff5900" />
        <circle cx="256" cy="112" r="14" fill="#ff5900" />
      </svg>

      {showWordmark && (
        <span
          className={cn(
            "font-sans font-semibold tracking-[-0.02em] leading-none",
            size === "sm" ? "text-[14px]" : "text-[15px]",
            variant === "dark" ? "text-[#ffffff]" : "text-[#000000]"
          )}
        >
          AI Search Marketing
        </span>
      )}
    </span>
  );
}
