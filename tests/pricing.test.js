const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateTotal, formatCurrency } = require("../src/pricing");

test("calculates total without discount", () => {
  assert.equal(calculateTotal(25, 4), 100);
});

test("applies percentage discount accurately", () => {
  assert.equal(calculateTotal(50, 2, 10), 90);
});

test("throws on negative price", () => {
  assert.throws(() => calculateTotal(-10, 2), /non-negative/);
});

test("formats currency to two decimal places", () => {
  assert.equal(formatCurrency(90), "$90.00");
});
