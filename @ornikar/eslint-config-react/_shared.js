'use strict';

const reactRules = require('./rules/react');
const reactTestingLibraryBase = require('./rules/react-testing-library-base');
const securityRules = require('./rules/security');

module.exports = [
  ...reactRules,
  ...reactTestingLibraryBase,
  ...securityRules,
  {
    settings: {
      'import/resolver': {
        node: {
          extensions: ['.js'],
        },
      },
    },
    rules: {
      'react/jsx-filename-extension': ['error', { extensions: ['js'] }],
    },
  },
];
