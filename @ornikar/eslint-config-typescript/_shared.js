'use strict';

const importRules = require('./rules/import');
const preferClassProperties = require('./rules/prefer-class-properties');
const tseslintRules = require('./rules/typescript-eslint');
const tseslintReplaceEslint = require('./rules/typescript-eslint-replace-eslint');

module.exports = [
  ...importRules,
  ...preferClassProperties,
  ...tseslintRules,
  ...tseslintReplaceEslint,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
];
