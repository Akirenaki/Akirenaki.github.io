import { FACETS, TAGS_BY_ID } from "../data/writing-taxonomy.js";
import { writing, tagIdsInFacet } from "../data/writing.js";

export const CATEGORIES = ["academic", "creative", "notes"];
export const EMPTY_SELECTION = Object.fromEntries(FACETS.map((f) => [f.key, []]));

export function categoriesFromParams(params) {
  return [...new Set(params.getAll("category").filter((x) => CATEGORIES.includes(x)))];
}

export function selectionFromParams(params, categories = categoriesFromParams(params)) {
  const enabled = new Set(categories.length ? categories : ["academic", "creative"]);
  return Object.fromEntries(FACETS.map((facet) => [facet.key, params.getAll(facet.key)
    .filter((id, i, all) => TAGS_BY_ID.get(id)?.facet === facet.key && all.indexOf(id) === i && facet.categories.some((c) => enabled.has(c)))]));
}

export function paramsFromSelection(selection, categories = []) {
  const params = new URLSearchParams();
  for (const category of CATEGORIES) if (categories.includes(category)) params.append("category", category);
  for (const facet of FACETS) for (const tag of facet.groups.flatMap((g) => g.tags)) {
    if ((selection[facet.key] ?? []).includes(tag.id)) params.append(facet.key, tag.id);
  }
  return params;
}

export const selectionCount = (selection) => FACETS.reduce((n, f) => n + (selection[f.key]?.length ?? 0), 0);
const matchesFacet = (entry, facet, selection) => (selection[facet.key]?.length ?? 0) === 0 || tagIdsInFacet(entry, facet).some((id) => selection[facet.key].includes(id));
export const matches = (entry, selection, skipKey) => FACETS.every((facet) => facet.key === skipKey || matchesFacet(entry, facet, selection));
export const countFor = (facet, tagId, selection) => writing.filter((w) => matches(w, selection, facet.key) && tagIdsInFacet(w, facet).includes(tagId)).length;

export function usedFilterTree(categories = []) {
  const enabled = new Set(categories.length ? categories : ["academic", "creative"]);
  const used = new Set(writing.flatMap((w) => FACETS.flatMap((f) => tagIdsInFacet(w, f))));
  return FACETS.filter((facet) => facet.categories.some((c) => enabled.has(c))).map((facet) => ({
    ...facet,
    groups: facet.groups.map((group) => ({ ...group, tags: group.tags.filter((t) => used.has(t.id)) })).filter((group) => group.tags.length),
  })).filter((facet) => facet.groups.length);
}
