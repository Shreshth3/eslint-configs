'use strict';

const ornikarConfig = require('@ornikar/eslint-config');
const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const sharedConfig = require('./_shared');

module.exports = [...ornikarConfig, ...sharedConfig, ...prettierConfig];
