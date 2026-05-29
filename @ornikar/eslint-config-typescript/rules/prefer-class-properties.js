'use strict';

const preferClassPropertiesPlugin = require('eslint-plugin-prefer-class-properties');

module.exports = [
  {
    plugins: { 'prefer-class-properties': preferClassPropertiesPlugin },
    rules: {
      // https://www.npmjs.com/package/eslint-plugin-prefer-class-properties
      'prefer-class-properties/prefer-class-properties': 'error',
    },
  },
];
