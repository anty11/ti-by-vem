import { test } from "node:test";
import assert from "node:assert/strict";
import { winterDayFivePlan as plan } from "./dolomites-winter-day-five-plan";
test("the Seis gondola takes 15 minutes and is included in both covering ski passes", () => {
  assert.equal(plan.gondola.rideMinutes, 15);
  assert.deepEqual(plan.gondola.includedInPasses, ["Seiser Alm/Gröden", "Dolomiti Superski"]);
});
test("winter gondola hours must not be confused with individual ski lift hours", () => {
  assert.deepEqual(plan.gondola.winterHours2026_27, ["08:00", "18:00"]);
});
test("base outdoor parking is free, garages are paid and daytime plateau access is restricted", () => {
  assert.equal(plan.outdoorBaseParkingFree, true);
  assert.equal(plan.garageParkingFree, false);
  assert.deepEqual(plan.plateauPrivateRoadClosure, ["09:00", "17:00"]);
});
test("skiers need a helmet and separate valid liability insurance", () => {
  assert.equal(plan.helmetRequiredForAll, true);
  assert.equal(plan.liabilityInsuranceIncludedInSkipass, false);
});