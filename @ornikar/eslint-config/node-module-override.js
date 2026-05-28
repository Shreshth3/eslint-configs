'use strict';

const nPlugin = require('eslint-plugin-n');
const nodeOverride = require('./rules/node-override');

/* prefer usage of .mjs files over this override */
module.exports = [
  nPlugin.configs['flat/recommended-module'],
  ...nodeOverride,
  {
    languageOptions: {
      // top level await is introduced in ecmaVersion: 2022 but supported since node 14
      ecmaVersion: 2022,
    },
  },
];
