const { defineConfig } = require("cypress");
const baseConfig = require("./cypress.config.js");

module.exports = defineConfig({
  ...baseConfig,
  e2e: {
    ...baseConfig.e2e,
    baseUrl: "https://qauto.forstudy.space/",
  },

  env: {
    basicAuth: {
      login: "guest",
      password: "welcome2qauto",
    },

    userRegaData: {
      name: "Anastasiia",
      lastName: "Smagliy",
      email: "qa@example.com",
      password: "Example123",
    },
  },
});
