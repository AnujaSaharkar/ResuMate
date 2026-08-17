"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const { name, email, password, mobile } = form;

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (mobile && (mobile.length < 10 || mobile.length > 10)) {
      setError("Mobile number must be exactly 10 digits.");
      return;
    }

    setIsLoading(true);
    try {
      await register(name.trim(), email.trim(), password, mobile);
      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="card p-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)] mb-1">
          Create your account
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Start building your professional resume today
        </p>
      </div>

      {error && (
        <div className="mb-4 px-3 py-2.5 rounded-md bg-[var(--error-subtle)] border border-[var(--error)]/20 text-sm text-[var(--error)]">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full name"
          type="text"
          id="register-name"
          name="name"
          placeholder="John Doe"
          value={form.name}
          onChange={handleChange}
          leftAddon={<User size={14} />}
          autoComplete="name"
          required
        />

        <Input
          label="Email address"
          type="email"
          id="register-email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          leftAddon={<Mail size={14} />}
          autoComplete="email"
          required
        />

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-password"
            className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide"
          >
            Password
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]">
              <Lock size={14} />
            </div>
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
              className="form-input pl-9 pr-10"
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        <Input
          label="Mobile number"
          type="tel"
          id="register-mobile"
          name="mobile"
          placeholder="10-digit number"
          value={form.mobile}
          onChange={handleChange}
          leftAddon={<Phone size={14} />}
          autoComplete="tel"
          helperText="Optional — must be exactly 10 digits if provided"
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isLoading}
          className="w-full mt-2"
        >
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-[var(--text-secondary)]">
        Already have an account?{" "}
        <Link
          href="/auth/login"
          className="text-[var(--accent-text)] font-medium hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
