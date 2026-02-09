import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import type { AuthContextValue, User } from "../types";

export const AuthContext = createContext<AuthContextValue | null>(null);

const MOCK_USER: User = {
  id: "usr_1a2b3c",
  name: "Jane Cooper",
  email: "jane@acme.io",
  role: "Admin",
  avatar: null,
};

const FAKE_DELAY_MS = 800;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = sessionStorage.getItem("auth_user");
    return stored ? (JSON.parse(stored) as User) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    await new Promise((r) => setTimeout(r, FAKE_DELAY_MS));

    if (email === "jane@acme.io" && password === "password") {
      sessionStorage.setItem("auth_user", JSON.stringify(MOCK_USER));
      setUser(MOCK_USER);
      setIsLoading(false);
      return true;
    }

    setError("Invalid email or password. Try jane@acme.io / password");
    setIsLoading(false);
    return false;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem("auth_user");
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, error, login, logout }),
    [user, isLoading, error, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
