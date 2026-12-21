// Keep the P09-01 snapshot intact; save current application/auth regression evidence in P09-02.
process.env.MODEVA_VALIDATION_PART = "P09-02";
await import("./foundation-validation.mjs");
