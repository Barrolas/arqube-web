module.exports = {
  ci: {
    collect: {
      url: [process.env.E2E_BASE_URL || "http://127.0.0.1:4173/arqube-web/"],
      startServerCommand: "node --import tsx e2e/support/serve.ts",
      startServerReadyPattern: "listo",
      numberOfRuns: 1,
      settings: {
        chromeFlags: "--headless=new --no-sandbox --disable-dev-shm-usage --disable-gpu",
        preset: "desktop",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.8 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 4000 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
    },
  },
};
