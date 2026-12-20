// Served paths of the pages. Shared with the build, which writes an entry file for each (plugins/spa-pages.ts), and
// linked from the projects' footers – do not rename them.
export const pagePaths = {
  home: "/",
  imprint: "/imprint",
  privacy: "/privacy",
} as const;
