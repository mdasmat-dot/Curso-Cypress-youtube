const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "http://localhost:3000",
    viewportHeigth : 1280,
    viewportWidth : 720
    defaultCommandTimeout: 4000,
    pageLoadTimeout: 5000,
  },
});
