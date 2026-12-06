import { test } from "node:test";
import assert from "node:assert/strict";
import { githubUrlToRef } from "../web/src/lib/links.ts";

test("a pasted GitHub PR or issue link becomes repo#n", () => {
  assert.equal(githubUrlToRef("https://github.com/DanielPierre2023/photocraft/pull/15343"), "photocraft#15343");
  assert.equal(githubUrlToRef("https://github.com/DanielPierre2023/designcraft/issues/42"), "designcraft#42");
  assert.equal(githubUrlToRef("  github.com/DanielPierre2023/photocraft/pull/15343/files#diff-1 "), "photocraft#15343");
  assert.equal(githubUrlToRef("https://www.github.com/other/foo.js/pull/7?w=1"), "foo.js#7");
});

test("other text is left alone", () => {
  for (const s of ["photocraft#15343", "crash on export", "https://github.com/DanielPierre2023/photocraft", "see https://github.com/DanielPierre2023/photocraft/pull/1", "https://github.com/DanielPierre2023/photocraft/pull/"])
    assert.equal(githubUrlToRef(s), s);
});
