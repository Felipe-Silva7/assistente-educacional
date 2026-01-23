const FRONTEND_URL = "http://localhost:3000";
const BACKEND_URL = "http://localhost:8000";

console.log(`🔌 Proxy Educacional rodando em http://localhost:8080`);
console.log(`   - Frontend: ${FRONTEND_URL}`);
console.log(`   - Backend:  ${BACKEND_URL}`);

Bun.serve({
  port: 8080,
  async fetch(req) {
    const url = new URL(req.url);
    
    // Decisão de Roteamento: API vai para o Back, o resto para o Front
    let targetBase = FRONTEND_URL;
    
    // Roteia chamadas de API, Docs e OpenAPI para o backend
    if (url.pathname.startsWith("/api") || 
        url.pathname.startsWith("/docs") || 
        url.pathname.startsWith("/openapi.json")) {
      targetBase = BACKEND_URL;
    }

    const targetUrl = new URL(url.pathname + url.search, targetBase);
    
    // Encaminha a requisição
    try {
        const response = await fetch(targetUrl.toString(), {
            method: req.method,
            headers: req.headers,
            body: req.body,
        });
        return response;
    } catch (e) {
        console.error(`Erro proxying ${url.pathname}:`, e);
        return new Response("Erro no proxy local", { status: 502 });
    }
  },
});export class ApiError extends Error {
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
  // Se a variável existe (mesmo vazia), usamos ela.
  if (fromEnv !== undefined) {
    return fromEnv.trim().replace(/\/+$/, "");
  }

  // Lógica Inteligente:
  // Se estivermos rodando no navegador e o host NÃO for localhost,
  // assumimos que é um acesso externo (ngrok/celular) e usamos path relativo
  // para passar pelo Proxy.
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host !== "localhost" && host !== "127.0.0.1") {
      console.log("🌍 Ambiente externo detectado: Usando API relativa");
      return "";
    }
  }

  return DEFAULT_API_BASE_URL;
}

function toUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  
  const base = resolveApiBaseUrl();
  
  // Se base for vazia (modo proxy/relativo), apenas retorna o path (garantindo que comece com /)
  if (!base) {
    return path.startsWith("/") ? path : `/${path}`;
  }

  if (path.startsWith("/")) return `${base}${path}`;
  return `${base}/${path}`;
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
  // Header mágico para pular o aviso do ngrok
  headers.set("ngrok-skip-browser-warning", "true");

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
