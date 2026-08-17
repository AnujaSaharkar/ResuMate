"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftAddon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, helperText, leftAddon, className, id, ...props }, ref) {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    const isControlled = "value" in props || props.onChange !== undefined;
    const inputValue = isControlled ? (props.value ?? "") : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leftAddon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]">
              {leftAddon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "form-input",
              leftAddon ? "pl-9" : undefined,
              error && "border-[var(--error)] focus:border-[var(--error)] focus:shadow-[0_0_0_3px_rgb(220_38_38/0.12)]",
              className
            )}
            {...props}
            {...(isControlled ? { value: inputValue } : {})}
          />
        </div>
        {error && (
          <p className="text-xs text-[var(--error)]">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-xs text-[var(--text-tertiary)]">{helperText}</p>
        )}
      </div>
    );
  }
);
