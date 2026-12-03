/*
 * @Author: Anzai anzai0304@163.com
 * @Date: 2026-11-16 11:04:23
 * @LastEditors: Anzai anzai0304@163.com
 * @LastEditTime: 2026-11-16 15:37:26
 * @FilePath: \MyReact\vite.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // 将 '@' 映射到项目的 'src' 目录
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    open: true,
    port: 8080,
  }
});
