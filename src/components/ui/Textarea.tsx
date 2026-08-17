"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, error, helperText, className, id, ...props }, ref) {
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
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            "form-input resize-none min-h-[100px] leading-relaxed",
            error &&
              "border-[var(--error)] focus:border-[var(--error)] focus:shadow-[0_0_0_3px_rgb(220_38_38/0.12)]",
            className
          )}
          {...props}
          {...(isControlled ? { value: inputValue } : {})}
        />
        {error && <p className="text-xs text-[var(--error)]">{error}</p>}
        {helperText && !error && (
          <p className="text-xs text-[var(--text-tertiary)]">{helperText}</p>
        )}
      </div>
    );
  }
);
