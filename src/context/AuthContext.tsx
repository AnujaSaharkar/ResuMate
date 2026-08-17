"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { User } from "@/types/frontend.types";
import { authService } from "@/services/auth.service";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
    mobile: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore user from cookie-based session on mount
  useEffect(() => {
    // Quick flash-prevention: restore from sessionStorage immediately
    try {
      const stored = sessionStorage.getItem("auth_user");
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // ignore
    }

    // Then validate against the server cookie to get the canonical user
    async function fetchCurrentUser() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data?.user) {
            const u = data.data.user;
            setUser(u);
            sessionStorage.setItem("auth_user", JSON.stringify(u));
          } else {
            // Token invalid / user not found – clear stale data
            setUser(null);
            sessionStorage.removeItem("auth_user");
          }
        } else {
          // 401 / other error – clear stale session
          setUser(null);
          sessionStorage.removeItem("auth_user");
        }
      } catch {
        // Network error – keep whatever we loaded from sessionStorage
      } finally {
        setIsLoading(false);
      }
    }

    fetchCurrentUser();
  }, []);

  const persistUser = useCallback((u: User | null) => {
    setUser(u);
    if (u) {
      sessionStorage.setItem("auth_user", JSON.stringify(u));
    } else {
      sessionStorage.removeItem("auth_user");
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const u = await authService.login(email, password);
      persistUser(u);
    },
    [persistUser]
  );

  const register = useCallback(
    async (name: string, email: string, password: string, mobile: string) => {
      const u = await authService.register(name, email, password, mobile);
      persistUser(u);
    },
    [persistUser]
  );

  const logout = useCallback(async () => {
    await authService.logout();
    persistUser(null);
  }, [persistUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        setUser: persistUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
