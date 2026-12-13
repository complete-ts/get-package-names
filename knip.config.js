// This is the configuration file for Knip:
// https://knip.dev/overview/configuration

// @ts-check

// @template-customization-start
// The upstream template does not sort the config keys, so we must match its order.
/* eslint-disable complete/sort-objects */
// @template-customization-end

/** @type {import("knip").KnipConfig} */
const config = {
  eslint: {},
  prettier: {},

  ignoreDependencies: [
    "complete-lint", // This is a linting meta-package.
    // @template-customization-start
    "complete-tsconfig", // Provided by "complete-lint".
    // @template-customization-end
    "eslint", // Provided by "complete-lint".
    "eslint-config-complete", // Provided by "complete-lint".
    "prettier", // Provided by "complete-lint".
    "prettier-plugin-organize-imports", // Provided by "complete-lint".
    "prettier-plugin-packagejson", // Provided by "complete-lint".
  ],
};

export default config;
