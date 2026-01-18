import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ApiError, createUser, getMe, loginAccessToken, type UserPublic } from "../lib/api";

interface User {
  id?: string;
  email: string;
  name?: string;
  school?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, school: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const STORAGE_KEYS = {
  isAuthenticated: "isAuthenticated",
  userData: "userData",
  accessToken: "accessToken",
} as const;

function readStoredUser(): User | null {
  const raw = localStorage.getItem(STORAGE_KEYS.userData);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function writeStoredUser(user: User | null) {
  if (!user) {
    localStorage.removeItem(STORAGE_KEYS.userData);
    return;
  }
  localStorage.setItem(STORAGE_KEYS.userData, JSON.stringify(user));
}

function readStoredToken(): string | null {
  const token = localStorage.getItem(STORAGE_KEYS.accessToken);
  return token && token.trim() ? token : null;
}

function writeStoredToken(token: string | null) {
  if (!token) {
    localStorage.removeItem(STORAGE_KEYS.accessToken);
    return;
  }
  localStorage.setItem(STORAGE_KEYS.accessToken, token);
}

function mapUserPublic(user: UserPublic): User {
  return {
    id: user.id,
    email: user.email,
    name: user.full_name ?? undefined,
    school: user.institution ?? undefined,
  };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let cancelled = false;

    const token = readStoredToken();
    if (!token) return;

    const storedUser = readStoredUser();
    setIsAuthenticated(true);
    if (storedUser) setUser(storedUser);

    (async () => {
      try {
        const me = await getMe(token);
        if (cancelled) return;
        const mapped = mapUserPublic(me);
        writeStoredUser(mapped);
        localStorage.setItem(STORAGE_KEYS.isAuthenticated, "true");
        setUser(mapped);
      } catch {
        if (cancelled) return;
        writeStoredToken(null);
        writeStoredUser(null);
        localStorage.removeItem(STORAGE_KEYS.isAuthenticated);
        setIsAuthenticated(false);
        setUser(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const logout = () => {
    writeStoredToken(null);
    writeStoredUser(null);
    localStorage.removeItem(STORAGE_KEYS.isAuthenticated);
    setIsAuthenticated(false);
    setUser(null);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const token = await loginAccessToken(email, password);
    writeStoredToken(token.access_token);
    localStorage.setItem(STORAGE_KEYS.isAuthenticated, "true");

    const me = await getMe(token.access_token);
    const mapped = mapUserPublic(me);
    writeStoredUser(mapped);

    setIsAuthenticated(true);
    setUser(mapped);
    return true;
  };

  const register = async (name: string, email: string, school: string, password: string): Promise<boolean> => {
    try {
      await createUser({ name, email, school, password });
      return await login(email, password);
    } catch (error) {
      if (error instanceof ApiError) {
        return false;
      }
      throw error;
    }
  };

  return <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }

  return context;
}
