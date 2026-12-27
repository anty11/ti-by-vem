import { test } from "node:test";
import assert from "node:assert/strict";
import { dolomitesWinterGuideDays, dolomitesWinterGuideChapters } from "./dolomites-winter-guide";

test("winter Dolomites keeps its eight completed days separate from chapters", () => {
  assert.deepEqual(dolomitesWinterGuideDays, [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const unfinished of [9, 10]) {
    assert.equal(dolomitesWinterGuideDays.includes(unfinished), false);
  }
});

test("completed Reservations and Last words follow the final winter day", () => {
  assert.equal(dolomitesWinterGuideChapters.reservations, 9);
  assert.equal(dolomitesWinterGuideChapters.lastWords, 10);
  assert.equal(dolomitesWinterGuideChapters.reservations, dolomitesWinterGuideDays.length + 1);
  assert.equal(dolomitesWinterGuideChapters.lastWords, dolomitesWinterGuideChapters.reservations + 1);
});
