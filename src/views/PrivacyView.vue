<script lang="ts" setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

import LinkedText from "@/components/LinkedText.vue";
import OperatorDetails from "@/components/OperatorDetails.vue";
import ServiceSection from "@/components/ServiceSection.vue";
import { projects } from "@/content/projects";
import { supervisoryAuthority, updated } from "@/content/site";
import { usedServices } from "@/content/usage";
import { useLocale } from "@/composables/use-locale";

const { t, tm } = useI18n();
const { locale } = useLocale();

const usages = usedServices();

const updatedText = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${updated}T00:00:00Z`)));

const rightsParagraphs = computed(() => Array.from(tm("privacy.rights.paragraphs") as unknown[], (_, index) => `privacy.rights.paragraphs.${index}`));

const authorityLinks = supervisoryAuthority ? { authority: { href: supervisoryAuthority.url, label: supervisoryAuthority.name } } : undefined;
</script>

<template>
  <h1>{{ t("privacy.title") }}</h1>
  <p class="updated">{{ t("privacy.updated", { date: updatedText }) }}</p>

  <h2>1. {{ t("privacy.controller.title") }}</h2>
  <p>{{ t("privacy.controller.intro") }}</p>
  <OperatorDetails />

  <h2>2. {{ t("privacy.overview.title") }}</h2>
  <p>{{ t("privacy.overview.text") }}</p>

  <h2>3. {{ t("privacy.projects.title") }}</h2>
  <section v-for="project in projects" :id="project.id" :key="project.id">
    <h3>{{ project.name }}</h3>
    <p>
      <a :href="project.url">{{ project.url.replace(/^https?:\/\//, "") }}</a>
    </p>
    <p>{{ project.description[locale] }}</p>
    <p>{{ t("privacy.projects.uses") }}</p>
    <ul>
      <li v-for="id in project.services" :key="id">
        <a :href="`#service-${id}`">{{ t(`services.${id}.title`) }}</a>
      </li>
    </ul>
  </section>

  <h2>4. {{ t("privacy.services.title") }}</h2>
  <ServiceSection v-for="usage in usages" :key="usage.id" :usage="usage" />

  <h2>5. {{ t("privacy.rights.title") }}</h2>
  <LinkedText v-for="keypath in rightsParagraphs" :key="keypath" :keypath="keypath" />

  <h2>6. {{ t("privacy.complaint.title") }}</h2>
  <p>{{ t("privacy.complaint.text") }}</p>
  <LinkedText v-if="supervisoryAuthority" keypath="privacy.complaint.authority" :links="authorityLinks" />
</template>

<style lang="scss" scoped>
.updated {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}
</style>
