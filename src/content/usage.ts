import { projects, type Project } from "@/content/projects";
import type { ServiceId } from "@/content/services";
import { siteServices } from "@/content/site";

// Who uses a service: this website and the projects that list it.
export interface ServiceUsage {
  id: ServiceId;
  site: boolean;
  projects: readonly Project[];
}

// Every service in use, in the order of first use: by the site, then by the projects.
export function usedServices(): ServiceUsage[] {
  const ids = [...new Set([...siteServices, ...projects.flatMap((project) => project.services)])];
  return ids.map((id) => ({ id, site: siteServices.includes(id), projects: projects.filter((project) => project.services.includes(id)) }));
}
