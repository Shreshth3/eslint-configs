'use strict';

// airbnb-extended bundles base + react + jsx-a11y into `configs.react.recommended`;
// `@ornikar/eslint-config/airbnb` exposes the individual react and jsx-a11y layers
// (base flows in via babelConfig) with airbnb's language-option overrides stripped.
const { reactConfig, reactA11yConfig, reactHooks } = require('@ornikar/eslint-config/airbnb');
const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const babelConfig = require('@ornikar/eslint-config-babel');
const sharedConfig = require('./_shared');

module.exports = [...babelConfig, reactConfig, reactA11yConfig, ...reactHooks, ...sharedConfig, ...prettierConfig];
