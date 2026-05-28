'use strict';

const nPlugin = require('eslint-plugin-n');
const nodeOverride = require('./node-override');

module.exports = [
  // `eslint-plugin-n`'s flat/recommended ships the Node globals and sourceType.
  nPlugin.configs['flat/recommended'],
  ...nodeOverride,
  {
    languageOptions: {
      // top level await is introduced in ecmaVersion: 2022 but supported since node 14
      ecmaVersion: 2022,
    },
  },
  {
    ...nPlugin.configs['flat/recommended-script'],
    files: ['**/*.cjs'],
  },
  ...nodeOverride.map((entry) => ({ ...entry, files: ['**/*.cjs'] })),
  {
    ...nPlugin.configs['flat/recommended-module'],
    files: ['**/*.mjs'],
    languageOptions: {
      ...nPlugin.configs['flat/recommended-module'].languageOptions,
      ecmaVersion: 2022,
    },
  },
  ...nodeOverride.map((entry) => ({ ...entry, files: ['**/*.mjs'] })),
  {
    files: ['**/scripts/**'],
    rules: { 'n/hashbang': 'off' },
  },
];
