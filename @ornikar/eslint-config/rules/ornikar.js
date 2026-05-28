'use strict';

const ornikarPlugin = require('@ornikar/eslint-plugin-ornikar');

module.exports = [
  {
    plugins: { '@ornikar/ornikar': ornikarPlugin },
    rules: ornikarPlugin.configs.recommended.rules,
  },
];
