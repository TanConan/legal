import type { ServiceId } from "@/content/services";
import type { Locale } from "@/i18n";

// The projects the imprint and the privacy policy cover. `id` is the anchor of the project on the privacy page
// (/privacy#dynamic-sheets), which the project's footer links to.

export interface Project {
  id: string;
  name: string;
  url: string;
  description: Readonly<Record<Locale, string>>;
  services: readonly ServiceId[];
}

export const projects: readonly Project[] = [
  {
    id: "dynamic-sheets",
    name: "Dynamic Sheets",
    url: "https://dynamic-sheets.com",
    description: {
      en: "An app for building and filling in dynamic sheets. It runs entirely in your browser.",
      de: "Eine App zum Erstellen und Ausfüllen dynamischer Bögen. Sie läuft vollständig in Ihrem Browser.",
    },
    services: ["githubPages", "browserStorage", "googleDrive", "externalImages"],
  },
];
