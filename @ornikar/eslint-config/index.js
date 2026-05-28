'use strict';

const { FlatCompat } = require('@eslint/eslintrc');
const sharedConfig = require('./_shared');
const prettierConfig = require('./rules/prettier');

const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
  ...compat.extends('eslint-config-airbnb-base'),
  ...sharedConfig,
  ...prettierConfig,
  {
    languageOptions: {
      sourceType: 'script',
      ecmaVersion: 2021,
    },
    rules: {
      strict: ['error', 'safe'],
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
        },
      ],
    },
  },
];
