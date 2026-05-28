'use strict';

const reactNativeRules = require('@ornikar/eslint-config-react/rules/react-native');
const indexConfig = require('.');

module.exports = [
  ...indexConfig,
  ...reactNativeRules,
  {
    settings: {
      'import/resolver': {
        node: {
          extensions: [
            '.js',
            '.ts',
            '.tsx',
            '.ios.ts',
            '.android.ts',
            '.web.ts',
            '.ios.tsx',
            '.android.tsx',
            '.web.tsx',
            '.d.ts',
          ],
        },
      },
    },
  },
];
