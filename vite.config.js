import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev-only proxy: browser -> localhost -> swiggy.com (so CORS never applies)
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/swiggy": {
        target: "https://www.swiggy.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/swiggy/, ""),
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => {
            proxyReq.setHeader(
              "User-Agent",
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
            );
            proxyReq.setHeader("Referer", "https://www.swiggy.com/");
            proxyReq.setHeader("Origin", "https://www.swiggy.com");
            proxyReq.setHeader("Accept", "application/json, text/plain, */*");
          });
        },
      },
    },
  },
});