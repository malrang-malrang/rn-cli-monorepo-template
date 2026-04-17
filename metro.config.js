const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const projectRoot = __dirname;

const config = {
  watchFolders: [path.resolve(projectRoot, 'packages')],
  resolver: {
    extraNodeModules: {
      '@workspace/core-mobile': path.resolve(projectRoot, 'packages/core-mobile'),
      '@workspace/design-system': path.resolve(projectRoot, 'packages/design-system'),
      '@workspace/feature-auth': path.resolve(projectRoot, 'packages/feature/auth'),
      '@workspace/feature-template': path.resolve(projectRoot, 'packages/feature/__template__'),
      '@workspace/feature-user': path.resolve(projectRoot, 'packages/feature/user'),
    },
    nodeModulesPaths: [path.resolve(projectRoot, 'node_modules')],
  },
};

module.exports = mergeConfig(getDefaultConfig(projectRoot), config);
