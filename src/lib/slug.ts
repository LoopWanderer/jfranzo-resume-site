/** URL-safe slug for taxonomy values: "Finance & Insurance" -> "finance-and-insurance". */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\+/g, " plus ")
    .replace(/#/g, " sharp ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function projectsFilterHref(facet: "sector" | "industry" | "area" | "skill", value: string) {
  return `/projects?${new URLSearchParams({ [facet]: slugify(value) }).toString()}`;
}
