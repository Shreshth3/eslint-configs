'use strict';

// See https://github.com/ornikar/shared-configs/tree/master/%40ornikar/rollup-config
module.exports = [
  {
    languageOptions: {
      globals: {
        __DEV__: 'writable',
        __TARGET__: 'writable',
      },
    },
  },
];
