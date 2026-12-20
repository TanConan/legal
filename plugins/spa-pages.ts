import { copyFile } from "node:fs/promises";
import { join, resolve } from "node:path";

import type { Plugin } from "vite";

// GitHub Pages serves /imprint from imprint.html and every unknown path from 404.html. Copying the app's index.html to
// those files lets each page load directly with status 200 and unknown paths reach the app's not-found page.
export function spaPages(paths: readonly string[]): Plugin {
  let outDir = "";

  return {
    name: "legal:spa-pages",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const index = join(outDir, "index.html");
      const files = [...paths.filter((path) => path !== "/").map((path) => `${path.slice(1)}.html`), "404.html"];
      await Promise.all(files.map((file) => copyFile(index, join(outDir, file))));
    },
  };
}
