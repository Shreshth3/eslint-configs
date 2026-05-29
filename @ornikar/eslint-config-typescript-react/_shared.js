'use strict';

const reactRules = require('@ornikar/eslint-config-react/rules/react');
const reactTestingLibraryBase = require('@ornikar/eslint-config-react/rules/react-testing-library-base');
const reactSecurity = require('@ornikar/eslint-config-react/rules/security');
const importRules = require('./rules/import');
const tsReactRules = require('./rules/react');

module.exports = [
  ...reactRules,
  ...reactTestingLibraryBase,
  ...reactSecurity,
  // overrides for react with typescript (mostly extensions)
  ...importRules,
  ...tsReactRules,
];
