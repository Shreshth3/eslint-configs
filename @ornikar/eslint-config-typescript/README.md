# @ornikar/eslint-config-typescript

Ornikar typescript eslint config

Based on Airbnb.

Also see:

- [@ornikar/eslint-config](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config)
- [@ornikar/eslint-config-babel](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-babel)
- [@ornikar/eslint-config-react](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-react)
- [@ornikar/eslint-config-typescript-react](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-typescript-react)

# isomorphic or browser

1. `npm install --save-dev eslint @ornikar/eslint-config-typescript`
2. In your `eslint.config.js`:

```js
const tsConfig = require('@ornikar/eslint-config-typescript');

module.exports = [...tsConfig];
```

# node

1. `npm install --save-dev eslint @ornikar/eslint-config-typescript`
2. In your `eslint.config.js`:

```js
const tsNode = require('@ornikar/eslint-config-typescript/node');

module.exports = [...tsNode];
```

# with graphql

1. `npm install --save-dev eslint @ornikar/eslint-config-typescript`
2. In your `eslint.config.js`:

```js
const tsConfig = require('@ornikar/eslint-config-typescript');
const tsGraphql = require('@ornikar/eslint-config-typescript/graphql');

module.exports = [...tsConfig, ...tsGraphql];
```
