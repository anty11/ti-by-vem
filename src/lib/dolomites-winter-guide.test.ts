import { test } from "node:test";
import assert from "node:assert/strict";
import { dolomitesWinterGuideDays } from "./dolomites-winter-guide";

test("winter Dolomites exposes all eight completed days, not unfinished chapters", () => {
  assert.deepEqual(dolomitesWinterGuideDays, [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const unfinished of [9, 10]) {
    assert.equal(dolomitesWinterGuideDays.includes(unfinished), false);
  }
});
