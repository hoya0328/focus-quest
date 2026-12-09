import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const root = path.resolve(import.meta.dirname, "..");

// Builds the guest app and its public API settings into native-web/ for Capacitor.
export default defineConfig(({ mode }) => ({
  root: import.meta.dirname,
  publicDir: path.join(root, "public"),
  plugins: [react()],
  resolve: {
    alias: { "@": root, "next/image": path.join(import.meta.dirname, "image.tsx") },
  },
  define: {
    "process.env": JSON.stringify({ ...loadEnv(mode, root, "NEXT_PUBLIC_"), NODE_ENV: "production" }),
  },
  build: { outDir: path.join(root, "native-web"), emptyOutDir: true, chunkSizeWarningLimit: 1250 },
}));
