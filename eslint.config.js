'use strict';

// eslint-disable-next-line import/no-unresolved -- `eslint/config` subpath export is not seen by the import resolver
const { defineConfig } = require('eslint/config');
const indexConfig = require('./@ornikar/eslint-config');
const nodeConfig = require('./@ornikar/eslint-config/node');
const nodeModuleOverride = require('./@ornikar/eslint-config/node-module-override');
const rootConfig = require('./@ornikar/eslint-config/root');
const testsOverride = require('./@ornikar/eslint-config/tests-override');
const babelConfig = require('./@ornikar/eslint-config-babel');
const reactConfig = require('./@ornikar/eslint-config-react');
const reactMonorepoOverride = require('./@ornikar/eslint-config-react/monorepo-override');
const reactNativeConfig = require('./@ornikar/eslint-config-react/react-native');
const reactStoriesOverride = require('./@ornikar/eslint-config-react/stories-override');
const reactTestsOverride = require('./@ornikar/eslint-config-react/tests-override');
const tsConfig = require('./@ornikar/eslint-config-typescript');
const tsReactConfig = require('./@ornikar/eslint-config-typescript-react');
const tsReactNativeConfig = require('./@ornikar/eslint-config-typescript-react/react-native');

module.exports = defineConfig([
  { ignores: ['**/node_modules/**', '.yarn/**', 'baselines/**', '@ornikar/*/CHANGELOG.md'] },

  // Repo-root JS files (eslint.config.js, lint-staged.config.js, scripts/**).
  {
    files: ['*.{js,cjs,mjs}', 'scripts/**/*.{js,cjs,mjs}'],
    extends: [rootConfig],
  },

  // ===== @ornikar/eslint-config =====
  {
    files: ['@ornikar/eslint-config/*.{js,cjs,mjs}', '@ornikar/eslint-config/rules/**/*.{js,cjs,mjs}'],
    extends: [nodeConfig],
  },
  {
    files: ['@ornikar/eslint-config/tests/*.js'],
    extends: [indexConfig],
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },
  {
    files: ['@ornikar/eslint-config/tests/jest/**'],
    extends: [indexConfig, testsOverride],
    // Legacy `env: { jest: true }` historically allowed `fdescribe`; the `globals` package
    // dropped it but Jest still exposes it as the focused-describe alias.
    languageOptions: { globals: { fdescribe: 'readonly' } },
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },
  {
    files: ['@ornikar/eslint-config/tests/module/**'],
    extends: [indexConfig],
    languageOptions: { sourceType: 'module' },
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },
  {
    files: ['@ornikar/eslint-config/tests/node/**'],
    extends: [nodeConfig],
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },
  {
    files: ['@ornikar/eslint-config/tests/node-module/**'],
    extends: [nodeConfig, nodeModuleOverride],
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },

  // ===== @ornikar/eslint-config-babel =====
  {
    files: ['@ornikar/eslint-config-babel/*.{js,cjs,mjs}', '@ornikar/eslint-config-babel/rules/**/*.{js,cjs,mjs}'],
    extends: [nodeConfig],
  },
  {
    files: ['@ornikar/eslint-config-babel/tests/**'],
    extends: [babelConfig],
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },

  // ===== @ornikar/eslint-config-formatjs =====
  {
    files: [
      '@ornikar/eslint-config-formatjs/*.{js,cjs,mjs}',
      '@ornikar/eslint-config-formatjs/plugins/**/*.{js,cjs,mjs}',
    ],
    extends: [nodeConfig],
  },

  // ===== @ornikar/eslint-config-react =====
  {
    files: ['@ornikar/eslint-config-react/*.{js,cjs,mjs}', '@ornikar/eslint-config-react/rules/**/*.{js,cjs,mjs}'],
    extends: [nodeConfig],
  },
  {
    files: ['@ornikar/eslint-config-react/tests/*.js'],
    extends: [reactConfig],
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },
  {
    files: ['@ornikar/eslint-config-react/tests/monorepo/**'],
    extends: [reactConfig, reactMonorepoOverride],
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },
  {
    files: ['@ornikar/eslint-config-react/tests/react-native/**'],
    extends: [reactNativeConfig],
  },
  {
    files: ['@ornikar/eslint-config-react/tests/react-testing-library/**'],
    extends: [reactConfig, reactTestsOverride],
  },
  {
    files: ['@ornikar/eslint-config-react/tests/stories/**'],
    extends: [reactConfig, reactStoriesOverride],
  },

  // ===== @ornikar/eslint-config-typescript =====
  {
    files: [
      '@ornikar/eslint-config-typescript/*.{js,cjs,mjs}',
      '@ornikar/eslint-config-typescript/rules/**/*.{js,cjs,mjs}',
    ],
    extends: [nodeConfig],
  },
  {
    files: ['@ornikar/eslint-config-typescript/tests/**/*.ts'],
    extends: [tsConfig],
    languageOptions: { parserOptions: { projectService: true } },
  },

  // ===== @ornikar/eslint-config-typescript-nestjs =====
  {
    files: [
      '@ornikar/eslint-config-typescript-nestjs/*.{js,cjs,mjs}',
      '@ornikar/eslint-config-typescript-nestjs/rules/**/*.{js,cjs,mjs}',
    ],
    extends: [nodeConfig],
  },

  // ===== @ornikar/eslint-config-typescript-react =====
  {
    files: [
      '@ornikar/eslint-config-typescript-react/*.{js,cjs,mjs}',
      '@ornikar/eslint-config-typescript-react/rules/**/*.{js,cjs,mjs}',
    ],
    extends: [nodeConfig],
  },
  {
    files: ['@ornikar/eslint-config-typescript-react/tests/*.{ts,tsx}'],
    extends: [tsReactConfig],
    languageOptions: { parserOptions: { projectService: true } },
  },
  {
    files: ['@ornikar/eslint-config-typescript-react/tests/react-native/**'],
    extends: [tsReactNativeConfig],
    languageOptions: { parserOptions: { projectService: true } },
    rules: { 'import/no-extraneous-dependencies': 'off' },
  },

  // ===== @ornikar/eslint-plugin-ornikar =====
  {
    files: [
      '@ornikar/eslint-plugin-ornikar/*.{js,cjs,mjs}',
      '@ornikar/eslint-plugin-ornikar/rules/**/*.{js,cjs,mjs}',
      '@ornikar/eslint-plugin-ornikar/configs/**/*.{js,cjs,mjs}',
    ],
    extends: [nodeConfig],
  },
  {
    files: [
      '@ornikar/eslint-plugin-ornikar/rules/test-utils/**/*.{js,cjs,mjs}',
      '@ornikar/eslint-plugin-ornikar/rules/**/*.test.{js,cjs,mjs}',
    ],
    extends: [testsOverride],
  },
]);
