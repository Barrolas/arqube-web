const config = {
  paths: ["e2e/features/**/*.feature"],
  import: ["tsx", "e2e/support/**/*.ts", "e2e/steps/**/*.ts"],
  format: ["progress-bar", "summary"],
  publishQuiet: true,
};

export default config;
