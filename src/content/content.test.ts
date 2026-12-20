import { describe, expect, it } from "vitest";

import { projects } from "@/content/projects";
import { serviceIds, services } from "@/content/services";
import { siteServices } from "@/content/site";
import { usedServices } from "@/content/usage";
import de from "@/i18n/locales/de.json";
import en from "@/i18n/locales/en.json";

const messages = { en, de };

function placeholders(text: string) {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? "");
}

describe("projects", () => {
  it("have unique ids that work as anchors and do not clash with services", () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[a-z][a-z0-9-]*$/);
      expect(id.startsWith("service-")).toBe(false);
    }
  });

  it("only use known services", () => {
    for (const id of [...siteServices, ...projects.flatMap((project) => project.services)]) {
      expect(serviceIds).toContain(id);
    }
  });
});

describe("service texts", () => {
  for (const [locale, localeMessages] of Object.entries(messages)) {
    for (const id of serviceIds) {
      it(`exist for ${id} in ${locale}, with a URL and a label for every link`, () => {
        const text = localeMessages.services[id];
        expect(text.title).not.toBe("");
        expect(text.paragraphs.length).toBeGreaterThan(0);
        const links: Record<string, string> = services[id].links;
        const labels: Record<string, string> = text.links;
        for (const name of text.paragraphs.flatMap(placeholders)) {
          expect(links[name], `URL for {${name}}`).toBeDefined();
          expect(labels[name], `label for {${name}}`).toBeDefined();
        }
      });
    }
  }

  it("have as many paragraphs in every language", () => {
    for (const id of serviceIds) {
      expect(de.services[id].paragraphs.length, id).toBe(en.services[id].paragraphs.length);
    }
  });
});

describe("usedServices", () => {
  it("lists every used service once, with its users", () => {
    const usages = usedServices();
    expect(new Set(usages.map((usage) => usage.id)).size).toBe(usages.length);
    const githubPages = usages.find((usage) => usage.id === "githubPages");
    expect(githubPages?.site).toBe(true);
    expect(githubPages?.projects.map((project) => project.id)).toContain("dynamic-sheets");
  });
});
