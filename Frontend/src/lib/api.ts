export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export type UserPublic = {
  id: string;
  email: string;
  is_active: boolean;
  full_name?: string | null;
  institution?: string | null;
  created_at?: string;
  updated_at?: string;
};

type RequestOptions = {
  token?: string | null;
  signal?: AbortSignal;
};

const DEFAULT_API_BASE_URL = "http://localhost:8000";
const API_V1_PREFIX = "/api/v1";

function resolveApiBaseUrl(): string {
  const fromEnv = import.meta.env?.BUN_PUBLIC_API_URL;
  const base = (fromEnv && fromEnv.trim()) || DEFAULT_API_BASE_URL;
  return base.replace(/\/+$/, "");
}

function toUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith("/")) return `${resolveApiBaseUrl()}${path}`;
  return `${resolveApiBaseUrl()}/${path}`;
}

async function parseJsonOrText(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function request<T>(path: string, init: RequestInit = {}, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("accept", "application/json");

  if (options.token) {
    headers.set("authorization", `Bearer ${options.token}`);
  }

  let res: Response;
  try {
    res = await fetch(toUrl(path), {
      ...init,
      headers,
      signal: options.signal ?? init.signal,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha de conexão com o servidor";
    throw new ApiError(0, message, error);
  }

  if (res.ok) {
    if (res.status === 204) return null as T;
    const data = (await parseJsonOrText(res)) as T;
    return data;
  }

  const errorBody = await parseJsonOrText(res);
  const detail =
    errorBody && typeof errorBody === "object" && "detail" in errorBody
      ? String((errorBody as { detail: unknown }).detail)
      : res.statusText || "Request failed";
  throw new ApiError(res.status, detail, errorBody);
}

export async function loginAccessToken(email: string, password: string, options: RequestOptions = {}): Promise<TokenResponse> {
  const body = new URLSearchParams({
    username: email.trim().toLowerCase(),
    password,
  });

  return request<TokenResponse>(
    `${API_V1_PREFIX}/login/access-token`,
    {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
      },
      body,
    },
    options,
  );
}

export async function getMe(token: string, options: Omit<RequestOptions, "token"> = {}): Promise<UserPublic> {
  return request<UserPublic>(`${API_V1_PREFIX}/users/me`, { method: "GET" }, { ...options, token });
}

export async function createUser(
  input: { name: string; email: string; school: string; password: string },
  options: RequestOptions = {},
): Promise<UserPublic> {
  const payload = {
    email: input.email.trim().toLowerCase(),
    password: input.password,
    full_name: input.name.trim(),
    institution: input.school.trim(),
    is_active: true,
  };

  return request<UserPublic>(
    `${API_V1_PREFIX}/users/`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    },
    options,
  );
}
