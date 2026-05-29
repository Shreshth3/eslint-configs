'use strict';

module.exports = [
  {
    rules: {
      // already checked by import plugin
      'n/no-unpublished-require': 'off',
      'n/no-unpublished-import': 'off',
      'n/no-extraneous-require': 'off',
      'n/no-extraneous-import': 'off',
      'n/no-missing-require': 'off',
      'n/no-missing-import': 'off',

      // Use for-of instead of for
      'unicorn/no-for-loop': 'error',

      // allow process.exit, disallowed when not used in script via https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-process-exit.md
      'no-process-exit': 'off',
      'n/no-process-exit': 'off',

      // Allow for-of, now supported by node 6
      // Frozen copy of airbnb-base@15 `style` rule `no-restricted-syntax`, minus `ForOfStatement`.
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ForInStatement',
          message:
            'for..in loops iterate over the entire prototype chain, which is virtually never what you want. Use Object.{keys,values,entries}, and iterate over the resulting array.',
        },
        {
          selector: 'LabeledStatement',
          message: 'Labels are a form of GOTO; using them makes code confusing and hard to maintain and understand.',
        },
        {
          selector: 'WithStatement',
          message: '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.',
        },
      ],

      'unicorn/prefer-at': 'error',
    },
  },
];
