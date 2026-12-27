import { test } from "node:test";
import assert from "node:assert/strict";
import { winterDaySevenPlan as plan } from "./dolomites-winter-day-seven-plan";
test("the hotel is MIRAMONTI in Avelengo above Merano, not in the town centre", () => {
  assert.equal(plan.hotel.address, "Via S. Caterina 14, 39010 Avelengo / Hafling");
  assert.equal(plan.hotel.booking, "https://www.booking.com/hotel/it/granpanoramaresidencehotelmiramonti.html");
});
test("first-lift planning uses Ciampinoi's published 08:30 opening, with seasonal closing times", () => {
  assert.equal(plan.ski.firstLift, "08:30");
  assert.equal(plan.ski.closesThroughJanuary30, "16:30");
  assert.equal(plan.ski.closesFromJanuary31, "17:00");
});
test("hotel arrival starts at 15:00 and arrivals after 20:00 require notification", () => {
  assert.equal(plan.hotel.checkIn, "15:00");
  assert.equal(plan.hotel.notifyAfter, "20:00");
  assert.equal(plan.hotel.checkOut, "11:00");
});
test("pools, spa and forest sauna have distinct opening windows", () => {
  assert.deepEqual(plan.hotel.pools, ["07:30", "20:00"]);
  assert.deepEqual(plan.hotel.spaHours, ["12:00", "20:00"]);
  assert.deepEqual(plan.hotel.forestSauna, ["14:00", "20:00"]);
});