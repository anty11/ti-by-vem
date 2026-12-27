import { test } from "node:test";
import assert from "node:assert/strict";
import { winterDaySixPlan as plan } from "./dolomites-winter-day-six-plan";
test("Nova Levante pedestrian return costs €26, distinct from the €18.50 single ride", () => {
  assert.equal(plan.gondola.pedestrianReturnAdultEuro, 26);
  assert.equal(plan.gondola.pedestrianOneWayAdultEuro, 18.5);
});
test("Carezza ski tariffs distinguish day, four-hour and high-season tickets", () => {
  assert.deepEqual(plan.ski.adultDayEuro, { season: 68, highSeason: 75 });
  assert.deepEqual(plan.ski.adultFourHourEuro, { season: 52, highSeason: 56 });
});
test("the suggested official winter circuit is 4.9 km with 352 m ascent and 2h23 moving time", () => {
  assert.equal(plan.hike.distanceKm, 4.9);
  assert.equal(plan.hike.ascentMetres, 352);
  assert.equal(plan.hike.movingMinutes, 143);
  assert.equal(plan.hike.recordedExperience, false);
  assert.equal(plan.skiingRecordedExperience, false);
});
test("Nova Levante lift hours and free valley parking are kept distinct from other lifts", () => {
  assert.deepEqual(plan.gondola.hours2026_27, ["08:15", "16:30"]);
  assert.equal(plan.gondola.parkingFree, true);
});