'use strict';

const createLintStagedConfig = require('@ornikar/repo-config/createLintStagedConfig');

process.env.ESLINT_USE_FLAT_CONFIG ??= 'false';

module.exports = createLintStagedConfig({ srcDirectoryName: '' });
