import { getCollection } from "astro:content";

export async function getProjects() {
  const entries = await getCollection("projects");
  return entries.map(({ data }) => data).sort((a, b) => a.id.localeCompare(b.id));
}
