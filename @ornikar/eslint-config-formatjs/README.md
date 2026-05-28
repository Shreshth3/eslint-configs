# @ornikar/eslint-config-formatjs

Ornikar formatjs eslint config

### formatjs

1. `npm install --save-dev eslint @ornikar/eslint-config @ornikar/eslint-config-formatjs`
2. In your `eslint.config.js`:

```js
const ornikarConfig = require('@ornikar/eslint-config');
const formatjsConfig = require('@ornikar/eslint-config-formatjs');

module.exports = [...ornikarConfig, ...formatjsConfig];
```
