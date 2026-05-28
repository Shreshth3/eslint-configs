'use strict';

const { FlatCompat } = require('@eslint/eslintrc');
const nodeRules = require('@ornikar/eslint-config/rules/node');
const nodeOverride = require('@ornikar/eslint-config/rules/node-override');
const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const sharedConfig = require('./_shared');

const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
  ...compat.extends('eslint-config-airbnb'),
  ...compat.extends('eslint-config-airbnb/hooks'),
  ...nodeRules,
  ...sharedConfig,
  ...nodeOverride,
  ...prettierConfig,
];
