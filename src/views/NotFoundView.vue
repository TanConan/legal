<script lang="ts" setup>
import { useI18n } from "vue-i18n";

import { pagePaths } from "@/router/paths";

const { t } = useI18n();
</script>

<template>
  <h1>{{ t("notFound.title") }}</h1>
  <p>
    {{ t("notFound.text") }}
    <RouterLink :to="pagePaths.home">{{ t("notFound.home") }}</RouterLink>
  </p>
</template>
