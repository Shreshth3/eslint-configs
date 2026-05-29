'use strict';

// `@ornikar/eslint-config/rules/style` is a flat-config array; pull `rules` from its first entry.
const [{ rules: ornikarStyleRules }] = require('@ornikar/eslint-config/rules/style');

module.exports = [
  {
    /* Replace enabled rules in Airbnb by typescript-eslint rules.
     * The right-hand values are frozen literal copies of the corresponding
     * `eslint-config-airbnb-base@15` rule options (best-practices/errors/es6/style/variables). */
    rules: {
      'default-param-last': 'off',
      '@typescript-eslint/default-param-last': 'error',

      'dot-notation': 'off',
      '@typescript-eslint/dot-notation': ['error', { allowKeywords: true }],

      'init-declarations': 'off',
      '@typescript-eslint/init-declarations': 'off',

      'no-array-constructor': 'off',
      '@typescript-eslint/no-array-constructor': 'error',

      'no-dupe-class-members': 'off',
      '@typescript-eslint/no-dupe-class-members': 'error',

      'no-empty-function': 'off',
      '@typescript-eslint/no-empty-function': ['error', { allow: ['arrowFunctions', 'functions', 'methods'] }],

      'no-implied-eval': 'off',
      '@typescript-eslint/no-implied-eval': 'error',

      'no-invalid-this': 'off',
      '@typescript-eslint/no-invalid-this': 'off',

      'no-loop-func': 'off',
      '@typescript-eslint/no-loop-func': 'error',

      'no-loss-of-precision': 'off',
      '@typescript-eslint/no-loss-of-precision': 'error',

      'no-magic-numbers': 'off',
      '@typescript-eslint/no-magic-numbers': [
        'off',
        { ignore: [], ignoreArrayIndexes: true, enforceConst: true, detectObjects: false },
      ],

      'no-redeclare': 'off',
      '@typescript-eslint/no-redeclare': 'error',

      'no-restricted-imports': 'off',
      '@typescript-eslint/no-restricted-imports': ['off', { paths: [], patterns: [] }],

      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': 'error',

      // `no-throw-literal` was renamed to `only-throw-error` in @typescript-eslint v8
      'no-throw-literal': 'off',
      '@typescript-eslint/only-throw-error': 'error',

      'no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-expressions': [
        'error',
        { allowShortCircuit: false, allowTernary: false, allowTaggedTemplates: false },
      ],

      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ornikarStyleRules['no-unused-vars'],

      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': ['error', { functions: true, classes: true, variables: true }],

      'no-useless-constructor': 'off',
      '@typescript-eslint/no-useless-constructor': 'error',

      'require-await': 'off',
      '@typescript-eslint/require-await': 'off',

      // `no-return-await` was renamed to `return-await` in @typescript-eslint v8
      'no-return-await': 'off',
      '@typescript-eslint/return-await': 'error',
    },
  },
];
