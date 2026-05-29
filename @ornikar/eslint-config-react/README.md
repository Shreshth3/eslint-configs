# @ornikar/eslint-config-react

Ornikar react eslint config

Based on Airbnb.

## DEPRECATED: please use @ornikar/eslint-config-typescript-react instead

Also see:

- [@ornikar/eslint-config](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config)
- [@ornikar/eslint-config-babel](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-babel)
- [@ornikar/eslint-config-typescript](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-typescript)
- [@ornikar/eslint-config-typescript-react](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-typescript-react)

### react

1. `npm install --save-dev eslint @ornikar/eslint-config-react`
2. In your `eslint.config.js`:

```js
const reactConfig = require('@ornikar/eslint-config-react');

module.exports = [...reactConfig];
```

### react-native

1. `npm install --save-dev eslint @ornikar/eslint-config-react`
2. In your `eslint.config.js`:

```js
const reactNativeConfig = require('@ornikar/eslint-config-react/react-native');

module.exports = [...reactNativeConfig];
```
