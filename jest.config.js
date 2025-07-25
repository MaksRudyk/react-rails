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
    "/app/javascript/.*/mocks/",
  ],
  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/app/javascript/.*/shared_context/",
    "/app/javascript/.*/ui/background-beams.jsx",
    "/app/javascript/lib/",
    "/app/javascript/packs/",
    "/app/javascript/.*/mocks/",
  ],
  moduleFileExtensions: ["js", "jsx"],
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$":
      "jest-transform-stub",
  },
  collectCoverageFrom: [
    "app/javascript/**/*.{js,jsx}",
    "!app/javascript/**/*.d.ts",
  ],
  clearMocks: true,
  coverageDirectory: "<rootDir>/coverage_jest",
};
