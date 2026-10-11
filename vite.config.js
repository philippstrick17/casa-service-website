import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Basis wird beim GitHub-Pages-Build über die Umgebungsvariable BASE_PATH gesetzt,
// z. B. "/casa-service-website/". Lokal bleibt es "/".
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
