"use client";

import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  icon?: "up-right" | "right";
  variant?: "primary" | "subtle";
  size?: "sm" | "md";
  className?: string;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
}

export function PillButton({
  children,
  href,
  onClick,
  icon = "up-right",
  variant = "subtle",
  size = "md",
  className = "",
  type = "button",
  target,
  rel,
}: PillButtonProps) {
  const Icon = icon === "right" ? ArrowRight : ArrowUpRight;

  const baseClasses =
    "group inline-flex items-center justify-between gap-3 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel/60";

  const sizeClasses =
    size === "sm"
      ? "pl-4 pr-1.5 py-1.5 text-xs tracking-wide"
      : "pl-5 pr-1.5 py-1.5 text-sm tracking-wide";

  const variantClasses =
    variant === "primary"
      ? "bg-caramel text-espresso border border-caramel hover:bg-caramel-hover hover:border-caramel-hover shadow-caramel-glow"
      : "bg-espresso-surface/70 text-cream border border-[rgba(244,239,234,0.16)] hover:border-caramel/60 hover:bg-espresso-surface";

  const badgeSize = size === "sm" ? "w-7 h-7" : "w-9 h-9";
  const badgeClasses =
    variant === "primary"
      ? `${badgeSize} rounded-full bg-espresso text-caramel flex items-center justify-center transition-transform duration-300 group-hover:scale-105`
      : `${badgeSize} rounded-full bg-caramel text-espresso flex items-center justify-center transition-all duration-300 group-hover:bg-caramel-hover group-hover:scale-105`;

  const inner = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      <span className={badgeClasses}>
        <Icon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
    >
      {inner}
    </button>
  );
}
