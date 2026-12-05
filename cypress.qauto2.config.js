const { defineConfig } = require("cypress");
const baseConfig = require("./cypress.config.js");

module.exports = defineConfig({
  ...baseConfig,

  e2e: {
    ...baseConfig.e2e,
    baseUrl: "https://qauto2.forstudy.space/",
  },

  env: {
    basicAuth: {
      login: "guest",
      password: "welcome2qauto",
    },

    userRegaData: {
      name: "Nadiya",
      lastName: "Smahlii",
      email: "randomEmail@outlook.com",
      password: "Example123",
    },
  },
});
