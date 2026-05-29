'use strict';

const sharedConfig = require('./_shared');
const { baseRecommended, nodeGlobals } = require('./airbnb');
const prettierConfig = require('./rules/prettier');

module.exports = [
  ...baseRecommended,
  ...sharedConfig,
  ...prettierConfig,
  {
    languageOptions: {
      sourceType: 'script',
      ecmaVersion: 2021,
      globals: { ...nodeGlobals },
      // airbnb-base@15 set `ecmaFeatures.globalReturn`, which makes `strict: 'safe'`
      // resolve to the global form (top-level `'use strict'` allowed). airbnb-extended
      // does not, so restore it to keep CommonJS scripts valid.
      parserOptions: {
        ecmaFeatures: {
          globalReturn: true,
        },
      },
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
