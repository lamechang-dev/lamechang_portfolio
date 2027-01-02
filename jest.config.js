const nextJest = require("next/jest.js");

const createJestConfig = nextJest({ dir: "./" });

// ESM だけで配布されているため、Jest が読める形に変換するパッケージ(MSW とその依存)
const ESM_PACKAGES = [
  "msw",
  "@msw/url",
  "@mswjs/interceptors",
  "@open-draft/until",
  "cookie",
  "rettime",
  "until-async",
];

/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",
  testRegex: "(/tests/.*|(\\.|/)(test))\\.(jsx?|tsx?)$",
  moduleNameMapper: {
    "^src/(.*)$": "<rootDir>/src/$1",
  },
  setupFilesAfterEnv: ["<rootDir>/src/jest.setup.ts"],
};

module.exports = async () => {
  const jestConfig = await createJestConfig(config)();

  return {
    ...jestConfig,
    // next/jest の既定値は node_modules をすべて除外し、config では上書きできない
    transformIgnorePatterns: [
      `/node_modules/(?!(${ESM_PACKAGES.join("|")})/)`,
      "^.+\\.module\\.(css|sass|scss)$",
    ],
  };
};
