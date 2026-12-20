import { fileURLToPath, URL } from "node:url";

import vue from "@vitejs/plugin-vue";
import Icons from "unplugin-icons/vite";
import { defineConfig } from "vite";
import vueDevTools from "vite-plugin-vue-devtools";

import { operator } from "./plugins/operator.ts";
import { spaPages } from "./plugins/spa-pages.ts";
import { pagePaths } from "./src/router/paths.ts";

export default defineConfig({
  // Served as a project site of GitHub Pages: https://tanconan.github.io/legal/
  base: "/legal/",
  plugins: [vue(), vueDevTools(), Icons({ compiler: "vue3" }), operator(), spaPages(Object.values(pagePaths))],
  define: {
    __VUE_I18N_FULL_INSTALL__: true,
    __VUE_I18N_LEGACY_API__: false,
    __INTLIFY_PROD_DEVTOOLS__: false,
  },
  build: {
    target: "esnext",
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@/assets/styles/variables" as *;
          @use "@/assets/styles/mixins" as *;`,
      },
    },
  },
});
