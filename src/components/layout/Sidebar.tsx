"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  BarChart2,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "@/context/AuthContext";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard size={16} />,
  },
  {
    label: "My Resumes",
    href: "/resumes",
    icon: <FileText size={16} />,
  },
  {
    label: "Create Resume",
    href: "/resumes/create",
    icon: <PlusCircle size={16} />,
  },
  {
    label: "ATS Analysis",
    href: "/ats",
    icon: <BarChart2 size={16} />,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Settings size={16} />,
  },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    if (href === "/resumes/create") return pathname === "/resumes/create";
    if (href === "/resumes") return pathname === "/resumes" || (pathname.startsWith("/resumes/") && pathname !== "/resumes/create");
    return pathname === href || pathname.startsWith(href + "/");
  }

  async function handleLogout() {
    await logout();
    router.push("/auth/login");
  }

  return (
    <aside className="sidebar flex flex-col h-full">
      {/* Logo / Brand */}
      <div className="px-4 py-5 border-b border-[var(--border-default)]">
        <Link href="/dashboard" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="w-7 h-7 rounded-md bg-[var(--accent)] flex items-center justify-center">
            <FileText size={14} className="text-white" />
          </div>
          <span className="font-semibold text-[var(--text-primary)] text-sm tracking-tight">
            ResuMate
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn("nav-item", isActive(item.href) && "active")}
          >
            {item.icon}
            <span>{item.label}</span>
            {isActive(item.href) && (
              <ChevronRight size={12} className="ml-auto opacity-60" />
            )}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 border-t border-[var(--border-default)] pt-3 space-y-1">
        <ThemeToggle className="w-full flex items-center justify-start gap-2.5 h-8 px-3 text-sm font-medium rounded-md text-[var(--text-secondary)] hover:bg-[var(--nav-hover-bg)] hover:text-[var(--text-primary)]" />

        {/* User info + logout */}
        {user && (
          <div className="flex items-center gap-2 px-2 py-2">
            <div className="w-7 h-7 rounded-full bg-[var(--accent-subtle)] flex items-center justify-center text-[var(--accent-text)] text-xs font-semibold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[var(--text-primary)] truncate">
                {user.name}
              </p>
              <p className="text-[11px] text-[var(--text-tertiary)] truncate">
                {user.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-1 rounded-md text-[var(--text-tertiary)] hover:text-[var(--error)] hover:bg-[var(--error-subtle)] transition-colors cursor-pointer"
            >
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
