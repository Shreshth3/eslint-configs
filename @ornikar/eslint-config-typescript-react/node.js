'use strict';

const { reactRecommended, reactHooks } = require('@ornikar/eslint-config/airbnb');
const nodeRules = require('@ornikar/eslint-config/rules/node');
const nodeOverride = require('@ornikar/eslint-config/rules/node-override');
const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const sharedConfig = require('./_shared');

module.exports = [
  // Full airbnb stack (base + react + jsx-a11y); this entry point does not chain
  // through @ornikar/eslint-config, so it needs the base layer too. Node globals and
  // sourceType come from `nodeRules` (eslint-plugin-n), which is applied after.
  ...reactRecommended,
  ...reactHooks,
  ...nodeRules,
  ...sharedConfig,
  ...nodeOverride,
  ...prettierConfig,
];
