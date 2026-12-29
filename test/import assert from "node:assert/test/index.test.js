import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDuration, parseDuration } from "../dist/index.js";

test("parses single and combined units", () => {
  assert.equal(parseDuration("250ms"), 250);
  assert.equal(parseDuration("1.5h"), 5_400_000);
  assert.equal(parseDuration("1h 30m"), 5_400_000);
});

test("rejects invalid input", () => {
  for (const input of ["", "abc", "10", "5 weeks", "-1h"]) {
    assert.throws(() => parseDuration(input), TypeError);
  }
});

test("formats milliseconds", () => {
  assert.equal(formatDuration(0), "0ms");
  assert.equal(formatDuration(5_400_000), "1h 30m");
  assert.equal(formatDuration(90_061_001), "1d 1h 1m 1s 1ms");
});

test("rejects negative and non-finite values", () => {
  assert.throws(() => formatDuration(-1), RangeError);
  assert.throws(() => formatDuration(NaN), RangeError);
});
