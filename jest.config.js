module.exports = {
  preset: '@react-native/jest-preset',
  moduleNameMapper: {
    '^@workspace/core-mobile$': '<rootDir>/packages/core-mobile/src/index.ts',
    '^@workspace/core-mobile/(.*)$': '<rootDir>/packages/core-mobile/src/$1',
    '^@workspace/design-system$': '<rootDir>/packages/design-system/src/index.ts',
    '^@workspace/design-system/(.*)$': '<rootDir>/packages/design-system/src/$1',
    '^@workspace/feature-auth$': '<rootDir>/packages/feature/auth/src/index.ts',
    '^@workspace/feature-auth/(.*)$': '<rootDir>/packages/feature/auth/src/$1',
    '^@workspace/feature-template$': '<rootDir>/packages/feature/__template__/src/index.ts',
    '^@workspace/feature-template/(.*)$': '<rootDir>/packages/feature/__template__/src/$1',
    '^@workspace/feature-user$': '<rootDir>/packages/feature/user/src/index.ts',
    '^@workspace/feature-user/(.*)$': '<rootDir>/packages/feature/user/src/$1',
  },
};
