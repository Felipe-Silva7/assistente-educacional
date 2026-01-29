const FRONTEND_URL = "http://127.0.0.1:3000";
const BACKEND_URL = "http://127.0.0.1:8000";
const FRONTEND_WS_URL = "ws://127.0.0.1:3000";

console.log(`🔌 Proxy Educacional rodando em http://localhost:8080`);
console.log(`   - Frontend: ${FRONTEND_URL}`);
console.log(`   - Backend:  ${BACKEND_URL}`);

Bun.serve({
  port: 8080,
  idleTimeout: 60,
  async fetch(req, server) {
    const url = new URL(req.url);

    if (req.headers.get("upgrade")?.toLowerCase() === "websocket") {
      if ((server as any).upgrade(req, { data: { url: req.url } })) {
        return undefined;
      }
    }

    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": req.headers.get("origin") || "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": req.headers.get("access-control-request-headers") || "*",
          "Access-Control-Allow-Credentials": "true",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    const isBackend = url.pathname.startsWith("/api") || 
                     url.pathname.startsWith("/docs") || 
                     url.pathname.startsWith("/openapi.json");
    
    const targetBase = isBackend ? BACKEND_URL : FRONTEND_URL;
    
    let pathname = url.pathname;
    if (isBackend && pathname.startsWith("/api/v1/") && !pathname.endsWith("/")) {
      if (!pathname.split("/").pop()?.includes(".")) {
        pathname += "/";
      }
    }

    const targetUrl = new URL(pathname + url.search, targetBase);

    const headers = new Headers();
    const headersToSkip = [
      "host", "connection", "content-length", "content-encoding", 
      "transfer-encoding", "te", "keep-alive", "upgrade", "proxy-connection"
    ];

    req.headers.forEach((value, key) => {
      if (!headersToSkip.includes(key.toLowerCase())) {
        headers.set(key, value);
      }
    });

    headers.set("host", new URL(targetBase).host);
    headers.set("ngrok-skip-browser-warning", "true");
    
    headers.set("x-forwarded-for", req.headers.get("x-forwarded-for") || "127.0.0.1");
    headers.set("x-forwarded-proto", "http");
    headers.set("x-forwarded-host", req.headers.get("host") || "localhost:8080");

    try {
      console.log(`🚀 [${req.method}] ${url.pathname} -> ${targetUrl.toString()}`);

      let requestBody = undefined;
      if (req.method !== "GET" && req.method !== "HEAD" && req.body) {
        requestBody = await req.arrayBuffer();
      }

      const response = await fetch(targetUrl.toString(), {
        method: req.method,
        headers: headers,
        body: requestBody,
        redirect: "follow",
      });

      const responseBody = await response.arrayBuffer();
      console.log(`✅ ${response.status} ${url.pathname} (${responseBody.byteLength} bytes)`);

      const responseHeaders = new Headers();
      response.headers.forEach((value, key) => {
        if (!headersToSkip.includes(key.toLowerCase()) && 
            !key.toLowerCase().startsWith("access-control-")) {
          responseHeaders.set(key, value);
        }
      });

      const origin = req.headers.get("origin");
      responseHeaders.set("Access-Control-Allow-Origin", origin || "*");
      responseHeaders.set("Access-Control-Allow-Credentials", "true");

      return new Response(responseBody, {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders,
      });
    } catch (error: any) {
      const serverName = isBackend ? "BACKEND (8000)" : "FRONTEND (3000)";
      console.error(`❌ ERRO NO PROXY: ${error.message}`);
      
      return new Response(
        `ERRO DO PROXY: Não foi possível conectar ao ${serverName}.\n` +
        `Detalhe: ${error.message}`, 
        { status: 502, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }
  },
  websocket: {
    open(ws: any) {
      const url = new URL(ws.data.url);
      const targetUrl = new URL(url.pathname + url.search, FRONTEND_WS_URL);
      
      console.log(`🔌 [WS] Conectando HMR bridge: ${targetUrl.toString()}`);
      
      const target = new WebSocket(targetUrl.toString());
      ws.data.target = target;

      target.onopen = () => console.log(`✅ [WS] Bridge aberta para ${url.pathname}`);
      target.onmessage = (event) => ws.send(event.data);
      target.onclose = () => ws.close();
      target.onerror = (err) => {
        console.error(`❌ [WS] Erro na bridge:`, err);
        ws.close();
      };
    },
    message(ws: any, msg: any) {
      if (ws.data.target?.readyState === WebSocket.OPEN) {
        ws.data.target.send(msg);
      }
    },
    close(ws: any) {
      console.log(`🔌 [WS] Bridge fechada`);
      ws.data.target?.close();
    },
  },
});
