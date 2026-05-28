'use strict';

const nodeConfig = require('./node');

module.exports = [
  ...nodeConfig,
  {
    rules: {
      'no-console': 'off',
      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: true,
        },
      ],

      // Allow non-literal fs filename for dev scripts
      'security/detect-non-literal-fs-filename': 'off',
      'security/detect-non-literal-require': 'off',
    },
  },
];
