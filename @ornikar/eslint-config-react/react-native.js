'use strict';

const reactNativeRules = require('./rules/react-native');
const indexConfig = require('.');

module.exports = [...indexConfig, ...reactNativeRules];
