export const config = {
  runner: "local",

  specs: ["../tests/**/*.test.js"],

  maxInstances: 2,

  capabilities: [
    { browserName: "firefox", maxInstances: 1 },
    { browserName: "microsoftedge", maxInstances: 1 },
  ],

  before: async function () {
    await browser.setWindowSize(1920, 1080)
  },

  logLevel: "error",
  //
  // Set specific log levels per logger
  // loggers:
  // - webdriver, webdriverio
  // - @wdio/browserstack-service, @wdio/lighthouse-service, @wdio/sauce-service
  // - @wdio/mocha-framework, @wdio/jasmine-framework
  // - @wdio/local-runner
  // - @wdio/sumologic-reporter
  // - @wdio/cli, @wdio/config, @wdio/utils
  // Level of logging verbosity: trace | debug | info | warn | error | silent
  // logLevels: {
  //     webdriver: 'info',
  //     '@wdio/appium-service': 'info'
  // },
  //
  baseUrl: "https://www.saucedemo.com/",

  waitforTimeout: 10000,

  connectionRetryTimeout: 120000,

  connectionRetryCount: 3,

  framework: "mocha",

  reporters: ["spec"],

  mochaOpts: { ui: "bdd", timeout: 60000 },
}
