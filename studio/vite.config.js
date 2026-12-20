import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig(({ mode }) => ({
  root: "studio",
  publicDir: "../public",
  css: { postcss: { plugins: [] } },
  plugins: [react()],
  build: {
    outDir: mode === "private" ? "../local-preview" : "../commercial-dist",
    emptyOutDir: true,
  },
  server: { host: "127.0.0.1", fs: { allow: [".."] } },
}));
