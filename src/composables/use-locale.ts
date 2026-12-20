import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";

import { isLocale, locales, type Locale } from "@/i18n";

export function useLocale() {
  const { locale } = useI18n();
  const route = useRoute();
  const router = useRouter();

  const current = computed<Locale>(() => (isLocale(locale.value) ? locale.value : "en"));
  const other = computed(() => locales.find((candidate) => candidate !== current.value) ?? "en");

  // A `?lang=` in the address is kept in step, so reloading or sharing the page keeps the chosen language.
  function switchLocale() {
    locale.value = other.value;
    if (route.query.lang !== undefined) {
      void router.replace({ query: { ...route.query, lang: other.value }, hash: route.hash });
    }
  }

  return { locale: current, other, switchLocale };
}
