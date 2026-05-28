'use strict';

const jestPlugin = require('eslint-plugin-jest');

module.exports = [
  {
    plugins: { jest: jestPlugin },
    // `eslint-plugin-jest` ships the Jest test globals (describe/it/expect/…) here.
    languageOptions: jestPlugin.configs['flat/recommended'].languageOptions,
    rules: {
      'jest/no-disabled-tests': 'error',
      'jest/no-focused-tests': 'error',
      'jest/prefer-called-with': 'error',
    },
  },
];
