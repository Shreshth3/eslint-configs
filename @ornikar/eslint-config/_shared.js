'use strict';

const bestPractices = require('./rules/best-practices');
const imports = require('./rules/imports');
const ornikar = require('./rules/ornikar');
const security = require('./rules/security');
const sortImportsExports = require('./rules/sort-imports-exports');
const style = require('./rules/style');
const unicorn = require('./rules/unicorn');

module.exports = [...bestPractices, ...ornikar, ...imports, ...style, ...sortImportsExports, ...security, ...unicorn];
