function createProfile(mode) {
  if (!["practice", "reference"].includes(mode)) throw new Error("Unknown exercise mode");
  let saved = "Sample";
  return {
    read: () => saved,
    save(value) {
      if (value.length === 0 || value.length > 40) {
        if (mode === "practice" && value.length > 40) saved = value.slice(0, 40);
        return false;
      }
      if (mode === "reference" || value.length !== 40) saved = value;
      return true;
    }
  };
}

if (typeof module !== "undefined") module.exports = { createProfile };
