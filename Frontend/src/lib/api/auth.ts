import { request, API_V1_PREFIX, type RequestOptions } from "./client";
import type { TokenResponse } from "./types";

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
