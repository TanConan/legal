<script lang="ts" setup>
import { computed, nextTick, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";

import AppButton from "@/components/ui/AppButton.vue";
import { useOperator } from "@/composables/use-operator";

import IconEye from "~icons/lucide/eye";

// The operator's address and contact details. They stay encoded until the visitor asks for them, so the page and
// its scripts never show them to a bot that does not click.
const { t, locale } = useI18n();
const { operator, reveal } = useOperator();

const details = useTemplateRef<HTMLElement>("details");

const country = computed(() => {
  const code = operator.value?.country ?? "";
  try {
    return new Intl.DisplayNames([locale.value], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
});

const phoneHref = computed(() => `tel:${operator.value?.phone.replace(/[^+\d]/g, "") ?? ""}`);

// Focus moves to the details, so screen readers read what appeared in place of the button.
async function show() {
  reveal();
  await nextTick();
  details.value?.focus();
}
</script>

<template>
  <address v-if="operator" ref="details" class="operator" tabindex="-1">
    <span>{{ operator.name }}</span>
    <span>{{ operator.street }}</span>
    <span>{{ operator.postalCode }} {{ operator.city }}</span>
    <span>{{ country }}</span>
    <span class="operator__contact">
      {{ t("operator.email") }}: <a :href="`mailto:${operator.email}`">{{ operator.email }}</a>
    </span>
    <span v-if="operator.phone">
      {{ t("operator.phone") }}: <a :href="phoneHref">{{ operator.phone }}</a>
    </span>
  </address>
  <div v-else class="operator-hidden">
    <p>{{ t("operator.hidden") }}</p>
    <AppButton variant="primary" :icon="IconEye" @click="show">{{ t("operator.reveal") }}</AppButton>
  </div>
</template>

<style lang="scss" scoped>
.operator {
  @include flex(column);
  margin-block: var(--space-md);
  font-style: normal;

  &:focus {
    outline: none;
  }
}

.operator__contact {
  margin-top: var(--space-xs);
}

.operator-hidden {
  @include card;
  @include flex(column, flex-start, flex-start, var(--space-sm));
  margin-block: var(--space-md);
  padding: var(--space-md);
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}
</style>
