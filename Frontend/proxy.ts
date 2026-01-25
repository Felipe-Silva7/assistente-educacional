const FRONTEND_URL = "http://localhost:3000";
const BACKEND_URL = "http://localhost:8000";

console.log(`🔌 Proxy Educacional rodando em http://localhost:8080`);
console.log(`   - Frontend: ${FRONTEND_URL}`);
console.log(`   - Backend:  ${BACKEND_URL}`);

Bun.serve({
  port: 8080,
  async fetch(req) {
    const url = new URL(req.url);

    let targetBase = FRONTEND_URL;
    if (
      url.pathname.startsWith("/api") ||
      url.pathname.startsWith("/docs") ||
      url.pathname.startsWith("/openapi.json")
    ) {
      targetBase = BACKEND_URL;
    }

    const targetUrl = new URL(url.pathname + url.search, targetBase);
    try {
      return await fetch(targetUrl.toString(), {
        method: req.method,
        headers: req.headers,
        body: req.body,
      });
    } catch {
      return new Response("Erro no proxy local", { status: 502 });
    }
  },
});
