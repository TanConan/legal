// The kinds of data processing a project can use. Their texts are in the locales under `services.<id>`: a title,
// the paragraphs, and a label for each link a paragraph places with `{linkName}`. The URLs are here.
// Add a service before a project can name it in projects.ts.

export interface Service {
  links: Readonly<Record<string, string>>;
}

export const services = {
  githubPages: {
    links: { githubPrivacy: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
  },
  browserStorage: {
    links: {},
  },
  googleDrive: {
    links: { googleConnections: "https://myaccount.google.com/connections", googlePrivacy: "https://policies.google.com/privacy" },
  },
  externalImages: {
    links: {},
  },
} as const satisfies Readonly<Record<string, Service>>;

export type ServiceId = keyof typeof services;

export const serviceIds = Object.keys(services) as ServiceId[];
