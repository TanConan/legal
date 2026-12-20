<script lang="ts" setup>
import { computed } from "vue";
import { I18nT, useI18n } from "vue-i18n";

import LinkList from "@/components/LinkList.vue";
import OperatorDetails from "@/components/OperatorDetails.vue";
import { projects } from "@/content/projects";

const { t } = useI18n();

const projectLinks = computed(() => projects.map((project) => ({ label: project.name, href: project.url })));
</script>

<template>
  <h1>{{ t("imprint.title") }}</h1>
  <h2>{{ t("imprint.legal") }}</h2>
  <OperatorDetails />
  <I18nT keypath="imprint.scope" tag="p" scope="global">
    <template #projects><LinkList :items="projectLinks" /></template>
  </I18nT>
</template>
