<script lang="ts" setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

export interface ListItem {
  label: string;
  href?: string;
}

// Items joined the way the language joins a list ("A, B and C", „A, B und C“), each a link when it has one.
const props = defineProps<{ items: readonly ListItem[] }>();

const { locale } = useI18n();

const parts = computed(() => {
  let index = 0;
  return new Intl.ListFormat(locale.value, { type: "conjunction" })
    .formatToParts(props.items.map((item) => item.label))
    .map((part) => (part.type === "element" ? { item: props.items[index++], text: part.value } : { item: undefined, text: part.value }));
});
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <a v-if="part.item?.href" :href="part.item.href">{{ part.text }}</a>
    <template v-else>{{ part.text }}</template>
  </template>
</template>
