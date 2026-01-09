import { defineConfig } from "@rsbuild/core";
import { pluginBabel } from "@rsbuild/plugin-babel";
import { pluginSolid } from "@rsbuild/plugin-solid";
import { tanstackRouter } from "@tanstack/router-plugin/rspack";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginBabel({
      include: /\.(?:jsx|tsx)$/,
    }),
    pluginSolid(),
  ],
  tools: {
    rspack: {
      plugins: [tanstackRouter({ target: "solid", autoCodeSplitting: true })],
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8080", // your outer backend
        pathRewrite: { "^/api": "" },
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
