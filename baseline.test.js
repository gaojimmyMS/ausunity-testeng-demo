const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createProfile } = require("./profile.js");

test("AC1: a normal name is visible after reopening", () => {
  const profile = createProfile("practice");
  assert.equal(profile.save("A".repeat(20)), true);
  assert.equal(profile.read(), "A".repeat(20));
});

test("AC2: clearing the name leaves the previous value intact", () => {
  const profile = createProfile("practice");
  assert.equal(profile.save(""), false);
  assert.equal(profile.read(), "Sample");
});
