import type { ServiceId } from "@/content/services";

// The date the privacy policy shows as last updated. Change it whenever the content changes.
export const updated = "2026-12-20";

// Services this legal website itself uses.
export const siteServices: readonly ServiceId[] = ["githubPages"];

// Optional: the data protection authority responsible for the operator, shown in the privacy policy, e.g.
// { name: "Bayerisches Landesamt für Datenschutzaufsicht", url: "https://www.lda.bayern.de" }
export const supervisoryAuthority: { name: string; url: string } | null = null;
