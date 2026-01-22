import { serve } from "bun";
import index from "./index.html";

const server = serve({
  hostname: "0.0.0.0",
  port : 3000,
  routes: {
    "/*": index, 
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
