const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createProfile } = require("./profile.js");

const [mode, ...extra] = process.argv.slice(2);
if (!["practice", "reference"].includes(mode) || extra.length) {
  throw new Error("Usage: node regression.cjs practice|reference");
}

for (const [length, accepted] of [[0, false], [1, true], [20, true], [39, true], [40, true], [41, false]]) {
  test(`${mode} ${accepted ? "AC1" : "AC2"}: length ${length} checks feedback and saved state`, () => {
    const profile = createProfile(mode);
    const entered = "A".repeat(length);
    assert.equal(profile.save(entered), accepted, "save feedback");
    assert.equal(profile.read(), accepted ? entered : "Sample", "name after reopening");
  });
}
