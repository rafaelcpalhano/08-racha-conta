export default {
    testEnvironment: "jsdom",
    moduleNameMapper: {
      "\\.css$": "<rootDir>/test/style-mock.js",
    },
    setupFilesAfterEnv: ["<rootDir>/test/setup.js"],
  };
