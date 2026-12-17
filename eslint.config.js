import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([
    "dist/**",
    "coverage/**",
    "coverage-e2e/**",
    ".nyc_output/**",
    "cypress/screenshots/**",
    "cypress/videos/**",
    "public/mockServiceWorker.js",
  ]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  },
  {
    files: [
      "src/__tests__/**/*.{js,jsx}",
      "**/*.{test,spec}.{js,jsx}",
      "**/setupTests.{js,jsx}",
    ],
    languageOptions: {
      globals: globals.jest,
    },
  },
  {
    files: ["cypress/**/*.{js,jsx}"],
    languageOptions: {
      globals: {
        ...globals.mocha,
        cy: "readonly",
        Cypress: "readonly",
      },
    },
  },
  {
    files: [
      "vite.config.js",
      "jest.config.js",
      "babel.config.js",
      "cypress.config.js",
    ],
    languageOptions: {
      globals: globals.node,
    },
  },
]);
