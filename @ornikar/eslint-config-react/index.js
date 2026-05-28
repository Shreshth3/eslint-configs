'use strict';

const { FlatCompat } = require('@eslint/eslintrc');
const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const babelConfig = require('@ornikar/eslint-config-babel');
const sharedConfig = require('./_shared');

const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
  ...babelConfig,
  ...compat.extends('eslint-config-airbnb/rules/react'),
  ...compat.extends('eslint-config-airbnb/rules/react-a11y'),
  ...compat.extends('eslint-config-airbnb/hooks'),
  ...sharedConfig,
  ...prettierConfig,
];
