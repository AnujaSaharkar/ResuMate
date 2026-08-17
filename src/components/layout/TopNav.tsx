"use client";

import React from "react";
import Link from "next/link";
import { Menu, FileText } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface TopNavProps {
  onMenuToggle: () => void;
  title?: string;
}

export function TopNav({ onMenuToggle, title }: TopNavProps) {
  return (
    <header className="flex items-center gap-3 px-4 h-14 border-b border-[var(--border-default)] bg-[var(--bg-surface)] sticky top-0 z-30">
      <button
        onClick={onMenuToggle}
        className="w-8 h-8 flex items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
        aria-label="Toggle menu"
      >
        <Menu size={18} />
      </button>

      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center shadow-sm">
          <FileText size={14} className="text-white" />
        </div>
        <span className="font-bold text-sm tracking-tight text-[var(--text-primary)] flex items-center gap-1">
          {title ?? "ResuMate"}
          <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">PRO</span>
        </span>
      </Link>

      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
