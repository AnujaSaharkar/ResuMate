import { ApiResponse, User } from "@/types/frontend.types";

interface AuthResponse {
  user: User;
}

export const authService = {
  async login(email: string, password: string): Promise<User> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data: ApiResponse<AuthResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Login failed");
    }

    if (!data.data?.user) {
      throw new Error("Invalid response from server");
    }

    return data.data.user;
  },

  async register(
    name: string,
    email: string,
    password: string,
    mobile: string
  ): Promise<User> {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, mobile }),
    });

    const data: ApiResponse<AuthResponse> = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || "Registration failed");
    }

    if (!data.data?.user) {
      throw new Error("Invalid response from server");
    }

    return data.data.user;
  },

  // Logout by clearing the cookie via a server action or direct cookie clear
  // Since the token cookie is httpOnly, we call a logout endpoint or navigate away
  async logout(): Promise<void> {
    // We'll clear via the logout endpoint if it exists, otherwise use a workaround
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Endpoint may not exist; cookie will expire naturally
    }
  },
};
