module.exports = {
  detectOpenHandles: true,
  forceExit: true,
  projects: [
    {
      displayName: 'integrationTesting',
      moduleFileExtensions: ['js', 'json', 'ts'],
      rootDir: './test',
      testEnvironment: 'node',
      transform: {
        '^.+\\.ts$': 'ts-jest',
      },
      testMatch: ['**/*.spec.ts'],
    },
    {
      displayName: 'unitTesting',
      moduleFileExtensions: ['js', 'json', 'ts'],
      rootDir: './src',
      testEnvironment: 'node',
      transform: {
        '^.+\\.ts$': 'ts-jest',
      },
      testMatch: ['**/*.spec.ts'],
    },
  ],
};
