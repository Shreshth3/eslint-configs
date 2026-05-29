'use strict';

const nodeRules = require('./rules/node');
const prettierConfig = require('./rules/prettier');
const indexConfig = require('.');

module.exports = [...indexConfig, ...nodeRules, ...prettierConfig];
