import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "url";
import path, { dirname } from "path";

const __filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(__filePath);

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@IMG": path.resolve(__dirname, "./src/assets/img"),
      "@SASS": path.resolve(__dirname, "./src/assets/scss"),
      "@UI": path.resolve(__dirname, "./src/components/UI"),
      "@COMMON": path.resolve(__dirname, "./src/components/common"),
    },
  },
});
