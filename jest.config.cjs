module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },

  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],

  testMatch: ["**/?(*.)+(test|spec).[jt]s?(x)"],

  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/browser.js",
    "!src/mocks/data/**",
    "!src/setupTests.js",
    "!src/**/*.test.{js,jsx}",
    "!src/**/__tests__/**",
  ],

  coverageDirectory: "coverage",
  coverageReporters: ["text", "html", "lcov"],

  coverageThreshold: {
    global: {
      statements: 71,
      branches: 71,
      functions: 71,
      lines: 71,
    },
  },

  clearMocks: true,
};
