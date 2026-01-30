import { serve } from "bun";
import index from "./index.html";

// Create environment config file for the frontend
const envConfig = `window.process = { 
  env: { 
    BUN_PUBLIC_SUPABASE_URL: "${process.env.BUN_PUBLIC_SUPABASE_URL || ''}",
    BUN_PUBLIC_SUPABASE_ANON_KEY: "${process.env.BUN_PUBLIC_SUPABASE_ANON_KEY || ''}",
    BUN_PUBLIC_GEMINI_API_KEY: "${process.env.BUN_PUBLIC_GEMINI_API_KEY || ''}",
    BUN_PUBLIC_API_URL: "${process.env.BUN_PUBLIC_API_URL || ''}",
    NODE_ENV: "${process.env.NODE_ENV || 'development'}"
  } 
};`;
await Bun.write("./src/env-config.js", envConfig);

const BACKEND_URL = (process.env.BACKEND_URL || "http://localhost:8000").replace(/\/+$/, "");

const server = serve({
  hostname: "localhost",
  port: 3000,
  routes: {
    "/api/*": async (req) => {
      try {
        const url = new URL(req.url);
        const targetUrl = new URL(url.pathname + url.search, BACKEND_URL);

        const fetchOptions: RequestInit = {
          method: req.method,
          headers: req.headers,
        };

        // Don't pass body for GET/HEAD requests
        if (req.method !== "GET" && req.method !== "HEAD") {
          fetchOptions.body = await req.arrayBuffer();
        }

        return await fetch(targetUrl.toString(), fetchOptions);
      } catch (error) {
        console.error("Proxy Error (/api):", error);
        return new Response("Internal Server Error (Proxy)", { status: 500 });
      }
    },
    "/docs": async (req) => {
      const url = new URL(req.url);
      const targetUrl = new URL(url.pathname + url.search, BACKEND_URL);
      return fetch(targetUrl.toString(), { method: req.method, headers: req.headers });
    },
    "/openapi.json": async (req) => {
      const url = new URL(req.url);
      const targetUrl = new URL(url.pathname + url.search, BACKEND_URL);
      return fetch(targetUrl.toString(), { method: req.method, headers: req.headers });
    },
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
