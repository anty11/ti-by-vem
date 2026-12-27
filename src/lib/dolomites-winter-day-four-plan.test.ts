import { test } from "node:test";
import assert from "node:assert/strict";
import { winterDayFourPlan as plan } from "./dolomites-winter-day-four-plan";

test("the long winter descent is the 10 km snow run, not the 1300 m summer coaster", () => {
  assert.equal(plan.sledging.lengthKm, 10);
  assert.equal(plan.summerCoaster.lengthMetres, 1300);
  assert.equal(plan.summerCoaster.season, "summer");
});
test("natural lake skating requires an officially open rink", () => {
  assert.equal(plan.lake.requiresOpenIceRink, true);
});
test("sledgers need helmets and liability insurance, with rental separate from the lift ticket", () => {
  assert.equal(plan.sledging.helmetRequiredForAll, true);
  assert.equal(plan.sledging.liabilityInsuranceRequired, true);
  assert.equal(plan.sledging.rentalIncludedInLiftTicket, false);
});
test("winter gondola timetable is distinct from the summer Panorama lift", () => {
  assert.deepEqual(plan.sledging.gondolaHours2026_27, ["08:30", "17:00"]);
});