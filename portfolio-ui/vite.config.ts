import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
export default defineConfig({
  base: "./",
  plugins: [react(), tailwind()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    outDir: "../ui-assets",
    emptyOutDir: true,
    rollupOptions: { input: "src/main.tsx", output: {
      entryFileNames: "portfolio.js",
      chunkFileNames: "[name]-[hash].js",
      assetFileNames: "[name][extname]"
    }}
  }
});
