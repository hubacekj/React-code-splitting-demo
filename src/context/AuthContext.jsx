import { createContext, useCallback, useMemo, useState } from "react";

export const AuthContext = createContext(null);

const MOCK_USER = {
  id: "usr_1a2b3c",
  name: "Jane Cooper",
  email: "jane@acme.io",
  role: "Admin",
  avatar: null,
};

const FAKE_DELAY_MS = 800;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem("auth_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    setError(null);

    // Simulate network request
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
