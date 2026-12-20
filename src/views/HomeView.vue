<script lang="ts" setup>
import { useI18n } from "vue-i18n";

import { projects } from "@/content/projects";
import { pagePaths } from "@/router/paths";

const { t } = useI18n();
</script>

<template>
  <h1>{{ t("site.title") }}</h1>
  <p>{{ t("home.intro") }}</p>
  <ul class="links">
    <li>
      <RouterLink :to="pagePaths.imprint">{{ t("nav.imprint") }}</RouterLink>
    </li>
    <li>
      <RouterLink :to="pagePaths.privacy">{{ t("nav.privacy") }}</RouterLink>
    </li>
  </ul>
  <h2>{{ t("home.projectsTitle") }}</h2>
  <ul class="projects">
    <li v-for="project in projects" :key="project.id">
      <a :href="project.url">{{ project.name }}</a>
      ·
      <RouterLink :to="{ path: pagePaths.privacy, hash: `#${project.id}` }">{{ t("home.privacy") }}</RouterLink>
    </li>
  </ul>
</template>
