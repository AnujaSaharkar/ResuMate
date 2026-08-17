"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface BadgeProps {
  children: React.ReactNode;
  onRemove?: () => void;
  variant?: "default" | "accent" | "success" | "error";
  className?: string;
}

const variantStyles = {
  default: "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-default)]",
  accent: "bg-[var(--accent-subtle)] text-[var(--accent-text)] border-transparent",
  success: "bg-[var(--success-subtle)] text-[var(--success)] border-transparent",
  error: "bg-[var(--error-subtle)] text-[var(--error)] border-transparent",
};

export function Badge({ children, onRemove, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border",
        variantStyles[variant],
        className
      )}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 rounded-sm opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
          aria-label="Remove"
        >
          <X size={11} />
        </button>
      )}
    </span>
  );
}
