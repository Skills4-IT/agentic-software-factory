import assert from "node:assert/strict";
import { test } from "node:test";
import { validateClaim, totalClaims } from "../app/app.js";

test("een geldige declaratie wordt geaccepteerd", () => {
  assert.equal(validateClaim("Treinkaartje", 12.5), true);
});

test("lege omschrijvingen en ongeldige bedragen worden geweigerd", () => {
  for (const [description, amount] of [
    [" ", 10], ["Lunch", 0], ["Lunch", -1], ["Lunch", NaN],
    ["Lunch", Infinity], ["Lunch", "geen bedrag"]
  ]) {
    assert.equal(validateClaim(description, amount), false);
  }
});

test("het totaal telt de bedragen van declaraties op", () => {
  assert.equal(totalClaims([{ amount: 10 }, { amount: 2.5 }]), 12.5);
  assert.equal(totalClaims([]), 0);
});
