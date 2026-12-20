// @vitest-environment happy-dom
import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { createMemoryHistory, createRouter } from "vue-router";

import App from "@/App.vue";
import { i18n } from "@/i18n";
import { pagePaths } from "@/router/paths";
import HomeView from "@/views/HomeView.vue";
import ImprintView from "@/views/ImprintView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import PrivacyView from "@/views/PrivacyView.vue";

async function render(path: string, locale: "en" | "de" = "en") {
  i18n.global.locale.value = locale;
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: pagePaths.home, component: HomeView },
      { path: pagePaths.imprint, component: ImprintView },
      { path: pagePaths.privacy, component: PrivacyView },
      { path: "/:path(.*)*", component: NotFoundView },
    ],
  });
  await router.push(path);
  const wrapper = mount(App, { global: { plugins: [i18n, router] }, attachTo: document.body });
  await flushPromises();
  return wrapper;
}

describe("imprint", () => {
  it("shows the operator's details only after the button is pressed", async () => {
    const wrapper = await render("/imprint");
    expect(wrapper.find("address").exists()).toBe(false);
    expect(wrapper.text()).not.toContain("OPERATOR_NAME");

    await wrapper.find(".operator-hidden button").trigger("click");
    await flushPromises();

    const address = wrapper.find("address");
    expect(address.text()).toContain("[OPERATOR_NAME]");
    expect(address.find("a[href^='mailto:']").exists()).toBe(true);
    expect(address.text()).toContain("Germany");
    expect(document.activeElement).toBe(address.element);
    expect(wrapper.text()).toContain("This imprint applies to this website and to Dynamic Sheets.");
    wrapper.unmount();
  });
});

describe("privacy policy", () => {
  it("renders every section in German, with the links of the service texts", async () => {
    const wrapper = await render("/privacy", "de");
    expect(wrapper.find("h1").text()).toBe("Datenschutzerklärung");
    expect(wrapper.find("#dynamic-sheets h3").text()).toBe("Dynamic Sheets");
    expect(wrapper.find("#service-googleDrive").text()).toContain("Genutzt von: Dynamic Sheets");
    expect(wrapper.find("#service-githubPages").text()).toContain("Genutzt von: dieser Website und Dynamic Sheets");
    expect(wrapper.find("#service-googleDrive a[href='https://policies.google.com/privacy']").text()).toBe("Datenschutzerklärung von Google");
    expect(wrapper.findAll("h2").map((h) => h.text())).toHaveLength(6);
    // Revealed on the imprint before: the details are shared between the pages.
    expect(wrapper.find("address").exists()).toBe(true);
    wrapper.unmount();
  });
});

describe("other pages", () => {
  it("lists the projects on the home page and shows the not-found page for unknown paths", async () => {
    const home = await render("/");
    expect(home.find("a[href='/privacy#dynamic-sheets']").exists()).toBe(true);
    home.unmount();
    const missing = await render("/nope");
    expect(missing.find("h1").text()).toBe("Page not found");
    missing.unmount();
  });
});
