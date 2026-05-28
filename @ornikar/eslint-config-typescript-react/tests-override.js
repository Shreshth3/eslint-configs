'use strict';

const reactTestingLibraryTests = require('@ornikar/eslint-config-react/rules/react-testing-library-tests');
const tsTestsOverride = require('@ornikar/eslint-config-typescript/tests-override');

module.exports = [...tsTestsOverride, ...reactTestingLibraryTests];
