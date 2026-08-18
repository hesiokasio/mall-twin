const { nxE2EPreset } = require('@nx/cypress/plugins/cypress-preset');
const { defineConfig } = require('cypress');
module.exports = defineConfig({
  e2e: {
    ...nxE2EPreset(__filename, {
      "cypressDir": "src",
      "webServerCommands": {
        "default": "npx nx run @mall-twin/mall-twin:dev"
      },
      "ciWebServerCommand": "npx nx run @mall-twin/mall-twin:start",
      "ciBaseUrl": "http://localhost:3000"
    }),
    baseUrl: 'http://127.0.0.1:3000',
  },
});
