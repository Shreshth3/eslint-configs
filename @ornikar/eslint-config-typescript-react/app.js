'use strict';

const tsAppConfig = require('@ornikar/eslint-config-typescript/app');

module.exports = [
  ...tsAppConfig,
  {
    files: ['**/stories.{ts,tsx}', '**/stories/**/*.{ts,tsx}', '**/storybook/**/*.{ts,tsx}'],
    settings: {
      'import/core-modules': [
        '@storybook/react',
        '@storybook/addons',
        '@storybook/addon-actions',
        '@storybook/addon-knobs',
        '@storybook/addon-link',
      ],
    },
    rules: {
      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: true,
        },
      ],
      'react/function-component-definition': 'warn',
    },
  },
];
