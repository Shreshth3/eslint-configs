# @ornikar/eslint-config-typescript-react

Ornikar typescript react eslint config

Based on Airbnb.

Also see:

- [@ornikar/eslint-config](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config)
- [@ornikar/eslint-config-babel](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-babel)
- [@ornikar/eslint-config-react](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-react)
- [@ornikar/eslint-config-typescript](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-typescript)

## react

1. `npm install --save-dev eslint @ornikar/eslint-config-typescript-react`
2. In your `eslint.config.js`:

```js
const tsReactConfig = require('@ornikar/eslint-config-typescript-react');

module.exports = [...tsReactConfig];
```

## react-native

1. `npm install --save-dev eslint @ornikar/eslint-config-typescript-react`
2. In your `eslint.config.js`:

```js
const tsReactNative = require('@ornikar/eslint-config-typescript-react/react-native');

module.exports = [...tsReactNative];
```

# with graphql

1. `npm install --save-dev eslint @ornikar/eslint-config-typescript-react`
2. In your `eslint.config.js`:

```js
const tsReactConfig = require('@ornikar/eslint-config-typescript-react');
const tsReactGraphql = require('@ornikar/eslint-config-typescript-react/graphql');

module.exports = [...tsReactConfig, ...tsReactGraphql];
```

# with formatjs

1. `npm install --save-dev eslint @ornikar/eslint-config-typescript-react @ornikar/eslint-config-formatjs`
2. In your `eslint.config.js`:

```js
const tsReactConfig = require('@ornikar/eslint-config-typescript-react');
const formatjsConfig = require('@ornikar/eslint-config-formatjs');

module.exports = [...tsReactConfig, ...formatjsConfig];
```
