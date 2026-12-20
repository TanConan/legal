<script lang="ts" setup>
import { useI18n } from "vue-i18n";

import AppButton from "@/components/ui/AppButton.vue";
import { useLocale } from "@/composables/use-locale";
import { pagePaths } from "@/router/paths";

import IconLanguages from "~icons/lucide/languages";

const { t } = useI18n();
const { other, switchLocale } = useLocale();

const links = [
  { to: pagePaths.home, label: "nav.home" },
  { to: pagePaths.imprint, label: "nav.imprint" },
  { to: pagePaths.privacy, label: "nav.privacy" },
] as const;
</script>

<template>
  <header class="app-header">
    <nav class="app-header__nav" :aria-label="t('nav.label')">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="app-header__link" exact-active-class="app-header__link--active">
        {{ t(link.label) }}
      </RouterLink>
    </nav>
    <AppButton variant="ghost" :icon="IconLanguages" :lang="other" :title="t('nav.switchLanguageLabel')" @click="switchLocale">
      {{ t("nav.switchLanguage") }}
    </AppButton>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  @include page-column;
  @include flex(row, space-between, center, var(--space-xs) var(--space-md));
  flex-wrap: wrap;
  padding-block: var(--space-md);
  border-bottom: 1px solid var(--color-border);
}

.app-header__nav {
  @include flex(row, flex-start, center, var(--space-2xs) var(--space-lg));
  flex-wrap: wrap;
}

.app-header__link {
  color: var(--color-text-muted);
  text-decoration: none;

  &:hover,
  &--active {
    color: var(--color-text);
  }

  &--active {
    font-weight: var(--font-weight-medium);
  }
}
</style>
