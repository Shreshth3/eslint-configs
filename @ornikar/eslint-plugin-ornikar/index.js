'use strict';

const allRulesEnabledConfig = require('./configs/all');
const loadRules = require('./loadRules');
const { name, version } = require('./package.json');

const recommendedConfig = allRulesEnabledConfig;

module.exports = {
  meta: { name, version },
  rules: {
    ...loadRules(),
  },
  configs: {
    recommended: recommendedConfig,
    all: allRulesEnabledConfig,
  },
};
