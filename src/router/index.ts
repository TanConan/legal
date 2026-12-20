import { createRouter, createWebHistory } from "vue-router";

import { pagePaths } from "@/router/paths";
import HomeView from "@/views/HomeView.vue";
import ImprintView from "@/views/ImprintView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import PrivacyView from "@/views/PrivacyView.vue";

declare module "vue-router" {
  interface RouteMeta {
    /** The page's own part of the document title; the home page has none. */
    titleKey?: "nav.imprint" | "nav.privacy" | "notFound.title";
  }
}

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: pagePaths.home, name: "home", component: HomeView },
    { path: pagePaths.imprint, name: "imprint", component: ImprintView, meta: { titleKey: "nav.imprint" } },
    { path: pagePaths.privacy, name: "privacy", component: PrivacyView, meta: { titleKey: "nav.privacy" } },
    { path: "/:path(.*)*", name: "not-found", component: NotFoundView, meta: { titleKey: "notFound.title" } },
  ],
  // Projects link to their section (/privacy#dynamic-sheets); the pages render at once, so the target exists.
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return to.hash ? { el: to.hash, top: 16 } : { top: 0 };
  },
});
