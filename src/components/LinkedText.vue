<script lang="ts" setup>
import { I18nT } from "vue-i18n";

// A message with links placed by `{name}` in its text.
withDefaults(
  defineProps<{
    keypath: string;
    links?: Readonly<Record<string, { href: string; label: string }>>;
    tag?: string;
  }>(),
  { links: () => ({}), tag: "p" },
);
</script>

<template>
  <I18nT :keypath="keypath" :tag="tag" scope="global">
    <template v-for="(link, name) in links" :key="name" #[name]>
      <a :href="link.href">{{ link.label }}</a>
    </template>
  </I18nT>
</template>
