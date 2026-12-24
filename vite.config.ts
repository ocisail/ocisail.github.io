import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Vite 构建配置：输出带内容哈希的静态资源，彻底杜绝 GitHub Pages 浏览器缓存错乱
export default defineConfig({
  plugins: [tailwindcss()],
  esbuild: {
    jsx: "automatic",
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
