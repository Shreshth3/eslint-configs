'use strict';

// eslint-disable-next-line import/no-unresolved -- `/legacy` is an exports-only subpath the import resolver can't see
const { configs } = require('eslint-config-airbnb-extended/legacy');
const nodePlugin = require('eslint-plugin-n');

// `eslint-config-airbnb-extended/legacy` entries carry `languageOptions` that pin
// `parserOptions.ecmaVersion` to 2018 and force `sourceType: 'module'`. Since flat-config
// `languageOptions` merge into the consuming config, these would override the per-scope
// language options our own configs set and downgrade parsing (e.g. break top-level `await`).
// Strip the version and sourceType — keeping `globals` and parser feature flags such as
// `ecmaFeatures.jsx` — so our language options stay authoritative. This matches how airbnb
// behaved previously when pulled in through `FlatCompat`.
const stripLanguageVersion = (config) => {
  if (!config.languageOptions) {
    return config;
  }

  const { ecmaVersion, sourceType, parserOptions, ...languageOptions } = config.languageOptions;

  if (parserOptions) {
    const { ecmaVersion: parserEcmaVersion, sourceType: parserSourceType, ...keptParserOptions } = parserOptions;
    if (Object.keys(keptParserOptions).length > 0) {
      languageOptions.parserOptions = keptParserOptions;
    }
  }

  return { ...config, languageOptions };
};

const reactRecommended = configs.react.recommended.map(stripLanguageVersion);

const findReactEntry = (name) => {
  const entry = reactRecommended.find((config) => config.name === name);
  if (!entry) {
    throw new Error(`eslint-config-airbnb-extended/legacy: missing config entry "${name}"`);
  }
  return entry;
};

module.exports = {
  // `eslint-config-airbnb-base@15` historically set `env: { node: true }`; the legacy
  // airbnb-extended config does not, so re-supply the Node globals it used to provide.
  // Sourced from eslint-plugin-n (already a dependency) to avoid pulling in a second
  // major of the `globals` package — `n` requires `^15` while airbnb-extended requires `^17`.
  nodeGlobals: nodePlugin.configs['flat/recommended-script'].languageOptions.globals,
  baseRecommended: configs.base.recommended.map(stripLanguageVersion),
  reactRecommended,
  reactHooks: configs.react.hooks.map(stripLanguageVersion),
  reactConfig: findReactEntry('airbnb/config/react/legacy'),
  reactA11yConfig: findReactEntry('airbnb/config/react-jsx-a11y/legacy'),
};
