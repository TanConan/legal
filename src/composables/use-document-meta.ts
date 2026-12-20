import { watchEffect } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

// Keeps the document's language and title in step with the locale and the page.
export function useDocumentMeta() {
  const { t, locale } = useI18n();
  const route = useRoute();

  watchEffect(() => {
    document.documentElement.lang = locale.value;
    const page = route.meta.titleKey;
    document.title = page === undefined ? t("site.title") : `${t(page)} · ${t("site.title")}`;
  });
}
