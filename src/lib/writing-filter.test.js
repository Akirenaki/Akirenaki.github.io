import assert from "node:assert/strict";
import { test } from "node:test";
import { FACETS } from "../data/writing-taxonomy.js";
import { buildTagTree, countFor, EMPTY_SELECTION, orderedNodes, usedFilterTree } from "./writing-filter.js";


test("a second kind of fiction in use brings the root level back", () => {
  const tags = [
    { id: "a", label: "A" },
    { id: "a1", label: "A1", parent: "a" },
    { id: "b", label: "B" },
  ];
  assert.deepEqual(buildTagTree(tags).map((n) => n.tag.id), ["a", "b"]);
  assert.deepEqual(buildTagTree(tags.slice(0, 2)).map((n) => n.tag.id), ["a1"]);
});

test("flat facets are unchanged", () => {
  const subject = usedFilterTree(["academic"]).find((f) => f.key === "subject");
  assert.ok(subject.groups[0].tree.every((n) => n.children.length === 0));
  assert.equal(subject.groups[0].tree.length, subject.groups[0].tags.length);
});

// A made-up facet, so these tests do not depend on which tags the taxonomy has.
const sample = (tags) => ({ key: "sample", groups: [{ key: "sample", tags, tree: buildTagTree(tags) }] });
const entriesWith = (id, n) => Array.from({ length: n }, () => ({ tags: { sample: [id] } }));

test("flat facets list the most used tags first", () => {
  const facet = sample([{ id: "rare", label: "Rare" }, { id: "common", label: "Common" }]);
  const fifty = [...entriesWith("rare", 10), ...entriesWith("common", 40)];
  assert.deepEqual(orderedNodes(facet, fifty).map((n) => n.tag.id), ["common", "rare"]);
  assert.equal(countFor(facet, "common", EMPTY_SELECTION, fifty), 40);
});

test("a hierarchical facet keeps the taxonomy order however often a tag is used", () => {
  const facet = sample([
    { id: "a", label: "A" },
    { id: "a1", label: "A1", parent: "a" },
    { id: "b", label: "B" },
  ]);
  const fifty = [...entriesWith("a1", 1), ...entriesWith("b", 49)];
  assert.deepEqual(orderedNodes(facet, fifty).map((n) => n.tag.id), ["a", "b"]);
});
