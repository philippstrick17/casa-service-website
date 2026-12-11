import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// Basis wird beim GitHub-Pages-Build über die Umgebungsvariable BASE_PATH gesetzt,
// z. B. "/casa-service-website/". Lokal bleibt es "/".
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), "index.html"),
        impressum: resolve(process.cwd(), "impressum.html"),
        datenschutz: resolve(process.cwd(), "datenschutz.html"),
      },
    },
  },
});
