<script lang="ts" setup>
import type { Component } from "vue";

withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "ghost";
    icon?: Component;
    type?: "button" | "submit" | "reset";
  }>(),
  { variant: "secondary", icon: undefined, type: "button" },
);
</script>

<template>
  <button :type="type" class="app-button" :class="`app-button--${variant}`">
    <component :is="icon" v-if="icon" class="app-button__icon" aria-hidden="true" />
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.app-button {
  @include flex(row, center, center, var(--space-xs));
  min-height: var(--control-height);
  padding: 0 var(--space-md);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
  transition:
    background-color var(--duration-fast) var(--easing-standard),
    border-color var(--duration-fast) var(--easing-standard);

  &--primary {
    background: var(--color-primary);
    color: var(--color-on-primary);

    &:hover {
      background: var(--color-primary-hover);
    }
  }

  &--secondary {
    background: var(--color-surface);
    border-color: var(--color-border-strong);

    &:hover {
      background: var(--color-surface-hover);
    }
  }

  &--ghost {
    color: var(--color-text-muted);

    &:hover {
      background: var(--color-surface-hover);
      color: var(--color-text);
    }
  }
}

.app-button__icon {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  flex-shrink: 0;
}
</style>
