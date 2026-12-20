<script lang="ts" setup>
import { computed } from "vue";
import { I18nT, useI18n } from "vue-i18n";

import LinkList from "@/components/LinkList.vue";
import LinkedText from "@/components/LinkedText.vue";
import { services } from "@/content/services";
import type { ServiceUsage } from "@/content/usage";

const props = defineProps<{ usage: ServiceUsage }>();

const { t, tm } = useI18n();

const base = computed(() => `services.${props.usage.id}`);

const paragraphs = computed(() => Array.from(tm(`${base.value}.paragraphs`) as unknown[], (_, index) => `${base.value}.paragraphs.${index}`));

const links = computed(() =>
  Object.fromEntries(Object.entries(services[props.usage.id].links).map(([name, href]) => [name, { href, label: t(`${base.value}.links.${name}`) }])),
);

const users = computed(() => [
  ...(props.usage.site ? [{ label: t("privacy.services.thisWebsite") }] : []),
  ...props.usage.projects.map((project) => ({ label: project.name, href: `#${project.id}` })),
]);
</script>

<template>
  <section :id="`service-${usage.id}`" class="service">
    <h3>{{ t(`${base}.title`) }}</h3>
    <I18nT keypath="privacy.services.usedBy" tag="p" class="service__users" scope="global">
      <template #users><LinkList :items="users" /></template>
    </I18nT>
    <LinkedText v-for="keypath in paragraphs" :key="keypath" :keypath="keypath" :links="links" />
  </section>
</template>

<style lang="scss" scoped>
.service__users {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}
</style>
