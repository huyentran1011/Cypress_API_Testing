const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // register mochawesome reporter
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    },
    watchForFileChanges: false,

    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports", // default; overridden dynamically
      overwrite: false,
      html: false,
      json: true,
      embeddedScreenshots: true,
      inlineAssets: true,
    },
    screenshotsFolder: "cypress/screenshots", // default; overridden dynamically
    videosFolder: "cypress/videos",
    video: true,
  },
});