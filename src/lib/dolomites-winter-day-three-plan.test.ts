import { test } from "node:test";
import assert from "node:assert/strict";
import { winterDayThreePlan as plan } from "./dolomites-winter-day-three-plan";
test("the destination is Paradies in Tires, not a same-name hotel near Merano", () => {
  assert.equal(plan.hotel.address, "Via San Giorgio 30, 39050 Tires al Catinaccio");
  assert.equal(plan.hotel.booking, "https://www.booking.com/hotel/it/paradies-tiers.html");
});
test("hotel dinner admission is 19:00–20:00, not guaranteed late service", () => {
  assert.deepEqual(plan.hotel.dinnerAdmission, ["19:00", "20:00"]);
});
test("the Olympic piste has black-red sections and 1956 Olympic history", () => {
  assert.equal(plan.piste.difficulty, "Black-Red");
  assert.equal(plan.piste.number, 35);
  assert.equal(plan.piste.olympicHistoryYear, 1956);
});
test("helmet and separate liability insurance are needed on Italian slopes", () => {
  assert.equal(plan.helmetRequiredForAll, true);
  assert.equal(plan.liabilityInsuranceIncludedInSkipass, false);
});
