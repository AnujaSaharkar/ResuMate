"use client";

import React from "react";
import { Settings, User, Moon, Sun, LogOut, Shield } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "next/navigation";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/auth/login");
  }

  return (
    <div className="p-6 lg:p-8 max-w-2xl mx-auto animate-fade-in">
      <div className="flex items-center gap-2.5 mb-8">
        <Settings size={20} className="text-[var(--accent)]" />
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">Settings</h1>
      </div>

      <div className="space-y-5">
        {/* Account */}
        <Card padding="md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <User size={15} className="text-[var(--text-tertiary)]" />
              <span className="text-sm font-semibold text-[var(--text-primary)]">Account</span>
            </div>
          </CardHeader>

          <div className="space-y-3">
            <SettingRow label="Name" value={user?.name ?? "—"} />
            <SettingRow label="Email" value={user?.email ?? "—"} />
          </div>
        </Card>

        {/* Appearance */}
        <Card padding="md">
          <CardHeader>
            <div className="flex items-center gap-2">
              {theme === "dark" ? (
                <Moon size={15} className="text-[var(--text-tertiary)]" />
              ) : (
                <Sun size={15} className="text-[var(--text-tertiary)]" />
              )}
              <span className="text-sm font-semibold text-[var(--text-primary)]">Appearance</span>
            </div>
          </CardHeader>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[var(--text-primary)]">Theme</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Currently using {theme === "dark" ? "dark" : "light"} mode
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              leftIcon={theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            >
              Switch to {theme === "dark" ? "Light" : "Dark"}
            </Button>
          </div>
        </Card>

        {/* Security */}
        <Card padding="md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield size={15} className="text-[var(--text-tertiary)]" />
              <span className="text-sm font-semibold text-[var(--text-primary)]">Security</span>
            </div>
          </CardHeader>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[var(--text-primary)]">Authentication</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Your session is secured with JWT authentication
              </p>
            </div>
          </div>
        </Card>

        {/* Sign out */}
        <Card padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Sign out</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Sign out of your ResuMate account
              </p>
            </div>
            <Button
              variant="danger"
              size="sm"
              onClick={handleLogout}
              leftIcon={<LogOut size={14} />}
            >
              Sign Out
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1">
      <p className="text-xs text-[var(--text-tertiary)] uppercase tracking-wide font-medium w-24">
        {label}
      </p>
      <p className="text-sm text-[var(--text-primary)] flex-1 text-right">{value}</p>
    </div>
  );
}
