'use strict';

const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const tsNodeConfig = require('@ornikar/eslint-config-typescript/node');
const preferArrowFunctionsPlugin = require('eslint-plugin-prefer-arrow-functions');
const tsRules = require('./rules/typescript-eslint');

module.exports = [
  ...tsNodeConfig,
  ...tsRules,
  ...prettierConfig,
  {
    plugins: { 'prefer-arrow-functions': preferArrowFunctionsPlugin },
    rules: {
      'prefer-arrow-functions/prefer-arrow-functions': [
        'warn',
        {
          returnStyle: 'implicit',
        },
      ],
    },
  },
];
