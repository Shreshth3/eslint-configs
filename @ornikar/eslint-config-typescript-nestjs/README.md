# @ornikar/eslint-config-typescript-nestjs

Ornikar TypeScript NestJS ESLint Config

Also see:

- [@ornikar/eslint-config](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config)
- [@ornikar/eslint-config-typescript](https://github.com/ornikar/eslint-configs/tree/master/%40ornikar/eslint-config-typescript)

# NestJS

1. `yarn add -D eslint @ornikar/eslint-config-typescript-nestjs`
2. In your `eslint.config.js`:

```js
const nestjsConfig = require('@ornikar/eslint-config-typescript-nestjs');

module.exports = [...nestjsConfig];
```
