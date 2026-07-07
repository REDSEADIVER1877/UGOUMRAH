import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getToken, clearToken, setToken, api } from "./api";

interface AuthCtx {
  authenticated: boolean;
  login: (u: string, p: string) => Promise<void>;
  logout: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState<boolean>(() => !!getToken());

  useEffect(() => {
    setAuthenticated(!!getToken());
  }, []);

  const login = async (u: string, p: string) => {
    const { token } = await api.login(u, p);
    setToken(token);
    setAuthenticated(true);
  };

  const logout = () => {
    clearToken();
    setAuthenticated(false);
  };

  return <Ctx.Provider value={{ authenticated, login, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
