<script lang="ts" setup>
import AppHeader from "@/components/AppHeader.vue";
import { useDocumentMeta } from "@/composables/use-document-meta";

useDocumentMeta();
</script>

<template>
  <AppHeader />
  <main class="page">
    <RouterView />
  </main>
</template>

<style lang="scss" scoped>
.page {
  @include page-column;
  padding-block: var(--space-lg) var(--space-2xl);
}
</style>
