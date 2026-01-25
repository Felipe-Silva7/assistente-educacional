import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  ApiError,
  createUser,
  getMe,
  loginAccessToken,
  updateMe,
  type UserPublic,
} from "../lib/api";

interface User {
  id?: string;
  email: string;
  name?: string;
  school?: string;
  phone?: string;
  city?: string;
  avatarUrl?: string;
  bio?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null; // Added token to interface
  login: (
    email: string,
    password: string,
    rememberMe?: boolean,
  ) => Promise<boolean>;
  register: (
    name: string,
    email: string,
    school: string,
    password: string,
  ) => Promise<boolean>;
  updateProfile: (data: {
    name?: string;
    school?: string;
    phone?: string;
    city?: string;
    avatarUrl?: string;
    bio?: string;
  }) => Promise<boolean>;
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
  const raw =
    localStorage.getItem(STORAGE_KEYS.userData) ||
    sessionStorage.getItem(STORAGE_KEYS.userData);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function writeStoredUser(user: User | null, persist: boolean = true) {
  const storage = persist ? localStorage : sessionStorage;
  if (!user) {
    localStorage.removeItem(STORAGE_KEYS.userData);
    sessionStorage.removeItem(STORAGE_KEYS.userData);
    return;
  }
  storage.setItem(STORAGE_KEYS.userData, JSON.stringify(user));
}

function readStoredToken(): string | null {
  const token =
    localStorage.getItem(STORAGE_KEYS.accessToken) ||
    sessionStorage.getItem(STORAGE_KEYS.accessToken);
  return token && token.trim() ? token : null;
}

function writeStoredToken(token: string | null, persist: boolean = true) {
  const storage = persist ? localStorage : sessionStorage;
  if (!token) {
    localStorage.removeItem(STORAGE_KEYS.accessToken);
    sessionStorage.removeItem(STORAGE_KEYS.accessToken);
    return;
  }
  storage.setItem(STORAGE_KEYS.accessToken, token);
}

function mapUserPublic(user: UserPublic): User {
  return {
    id: user.id,
    email: user.email,
    name: user.full_name ?? undefined,
    school: user.institution ?? undefined,
    phone: user.phone ?? undefined,
    city: user.city ?? undefined,
    avatarUrl: user.avatar_url ?? undefined,
    bio: user.bio ?? undefined,
    createdAt: user.created_at ?? undefined,
    updatedAt: user.updated_at ?? undefined,
  };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const token = readStoredToken();
    setToken(token);
    if (!token) return;

    const storedUser = readStoredUser();
    setIsAuthenticated(true);
    if (storedUser) setUser(storedUser);

    (async () => {
      try {
        if (token === "debug-token") return;
        const me = await getMe(token);
        if (cancelled) return;
        const mapped = mapUserPublic(me);
        const isPersistent = !!localStorage.getItem(
          STORAGE_KEYS.isAuthenticated,
        );
        writeStoredUser(mapped, isPersistent);

        if (isPersistent) {
          localStorage.setItem(STORAGE_KEYS.isAuthenticated, "true");
        } else {
          sessionStorage.setItem(STORAGE_KEYS.isAuthenticated, "true");
        }

        setUser(mapped);
      } catch {
        if (cancelled) return;
        writeStoredToken(null);
        writeStoredUser(null);
        localStorage.removeItem(STORAGE_KEYS.isAuthenticated);
        sessionStorage.removeItem(STORAGE_KEYS.isAuthenticated);
        setIsAuthenticated(false);
        setUser(null);
        setToken(null);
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
    sessionStorage.removeItem(STORAGE_KEYS.isAuthenticated);
    setIsAuthenticated(false);
    setUser(null);
    setToken(null);
  };

  const login = async (
    email: string,
    password: string,
    rememberMe: boolean = false,
  ): Promise<boolean> => {
    const token = await loginAccessToken(email, password);
    const storage = rememberMe ? localStorage : sessionStorage;

    writeStoredToken(token.access_token, rememberMe);
    storage.setItem(STORAGE_KEYS.isAuthenticated, "true");

    const me = await getMe(token.access_token);
    const mapped = mapUserPublic(me);
    writeStoredUser(mapped, rememberMe);

    setIsAuthenticated(true);
    setUser(mapped);
    setToken(token.access_token);
    return true;
  };

  const register = async (
    name: string,
    email: string,
    school: string,
    password: string,
  ): Promise<boolean> => {
    await createUser({ name, email, school, password });
    try {
      return await login(email, password);
    } catch (error) {
      if (error instanceof ApiError) {
        return false;
      }
      throw error;
    }
  };

  const updateProfile = async (data: {
    name?: string;
    school?: string;
    phone?: string;
    city?: string;
    avatarUrl?: string;
    bio?: string;
  }): Promise<boolean> => {
    if (!token) return false;
    const isPersistent = !!localStorage.getItem(STORAGE_KEYS.accessToken);
    const updated = await updateMe(
      {
        full_name: data.name,
        institution: data.school,
        phone: data.phone,
        city: data.city,
        avatar_url: data.avatarUrl,
        bio: data.bio,
      },
      token,
    );
    const mapped = mapUserPublic(updated);
    writeStoredUser(mapped, isPersistent);
    setUser(mapped);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, token, login, register, updateProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }

  return context;
}
