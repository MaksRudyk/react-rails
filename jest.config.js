module.exports = {
  testEnvironment: "jsdom",
  testMatch: [
    "<rootDir>/app/javascript/**/__tests__/**/*.(js|jsx)",
    "<rootDir>/app/javascript/**/*.(test|spec).(js|jsx)",
  ],
  testPathIgnorePatterns: [
    "/node_modules/",
    "/config/webpack/",
    "/app/javascript/.*/shared_context/",
  ],
  moduleFileExtensions: ["js", "jsx"],
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  collectCoverageFrom: [
    "app/javascript/**/*.{js,jsx}",
    "!app/javascript/**/*.d.ts",
  ],
};
