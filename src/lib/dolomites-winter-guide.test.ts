import { test } from "node:test";
import assert from "node:assert/strict";
import { dolomitesWinterGuideDays } from "./dolomites-winter-guide";

test("winter Dolomites exposes only the completed first two days, not unfinished days or chapters", () => {
  assert.deepEqual(dolomitesWinterGuideDays, [1, 2]);
  for (const unfinished of [3, 4, 5, 6, 7, 8, 9, 10]) {
    assert.equal(dolomitesWinterGuideDays.includes(unfinished), false);
  }
});
