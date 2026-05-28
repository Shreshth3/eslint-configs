'use strict';

const ornikarNodeConfig = require('@ornikar/eslint-config/node');
const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const sharedConfig = require('./_shared');

module.exports = [
  ...ornikarNodeConfig,
  ...sharedConfig,
  ...prettierConfig,
  {
    rules: {
      // disable no-unsupported-features when using babel
      'n/no-unsupported-features/es-syntax': 'off',
    },
  },
];
