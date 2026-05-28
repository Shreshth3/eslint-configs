'use strict';

const simpleImportSort = require('eslint-plugin-simple-import-sort');

module.exports = [
  {
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'sort-imports': [
        'error',
        {
          ignoreDeclarationSort: true,
        },
      ],
      'simple-import-sort/exports': 'error',
    },
  },
];
