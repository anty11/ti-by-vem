import { test } from "node:test";
import assert from "node:assert/strict";
import { winterDayTwoPlan as plan } from "./dolomites-winter-day-two-plan";

test("the recorded walk used the lift and winter boots without snowshoes", () => {
  assert.equal(plan.recorded.usedChairlift, true);
  assert.equal(plan.recorded.neededSnowshoes, false);
  assert.equal(plan.recorded.sunsetAtPassoGiau, true);
});
test("published winter 2026–27 lift schedule ends downhill service at 16:30", () => {
  assert.equal(plan.lift.lastDescent, "16:30");
  assert.equal(plan.lift.firstRun, "09:00");
  assert.equal(plan.lift.rideMinutes, 6);
});
