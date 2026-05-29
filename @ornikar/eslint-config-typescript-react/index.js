'use strict';

// airbnb-extended bundles base + react + jsx-a11y into `configs.react.recommended`;
// `@ornikar/eslint-config/airbnb` exposes the individual react and jsx-a11y layers
// (base flows in via tsConfig) with airbnb's language-option overrides stripped.
const { reactConfig, reactA11yConfig, reactHooks } = require('@ornikar/eslint-config/airbnb');
const prettierConfig = require('@ornikar/eslint-config/rules/prettier');
const tsConfig = require('@ornikar/eslint-config-typescript');
const sharedConfig = require('./_shared');

module.exports = [...tsConfig, reactConfig, reactA11yConfig, ...reactHooks, ...sharedConfig, ...prettierConfig];
