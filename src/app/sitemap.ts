import type { MetadataRoute } from "next";
import { SHOW_PROJECTS_PAGE } from "./shared/content";

const SITE = "https://www.sarthakchitade.in";

/** Every page on the site. Add a line here when a page is added. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }, ...(SHOW_PROJECTS_PAGE ? [{ url: `${SITE}/projects` }] : [])];
}
