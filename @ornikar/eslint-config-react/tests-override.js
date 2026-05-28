'use strict';

const ornikarTestsOverride = require('@ornikar/eslint-config/tests-override');
const reactTestingLibraryTests = require('./rules/react-testing-library-tests');

module.exports = [...ornikarTestsOverride, ...reactTestingLibraryTests];
