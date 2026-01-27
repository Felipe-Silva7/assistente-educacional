import { serve } from "bun";
import index from "./index.html";

const BACKEND_URL = (process.env.BACKEND_URL || "http://localhost:8000").replace(/\/+$/, "");

const server = serve({
  hostname: "localhost",
  port: 3000,
  routes: {
    "/api/*": async (req) => {
      const url = new URL(req.url);
      const targetUrl = new URL(url.pathname + url.search, BACKEND_URL);
      return fetch(targetUrl.toString(), {
        method: req.method,
        headers: req.headers,
        body: req.body,
      });
    },
    "/docs": async (req) => {
      const url = new URL(req.url);
      const targetUrl = new URL(url.pathname + url.search, BACKEND_URL);
      return fetch(targetUrl.toString(), {
        method: req.method,
        headers: req.headers,
        body: req.body,
      });
    },
    "/openapi.json": async (req) => {
      const url = new URL(req.url);
      const targetUrl = new URL(url.pathname + url.search, BACKEND_URL);
      return fetch(targetUrl.toString(), {
        method: req.method,
        headers: req.headers,
        body: req.body,
      });
    },
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
