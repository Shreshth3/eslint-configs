'use strict';

// eslint-disable-next-line import/no-unresolved -- missing main field
const tseslint = require('typescript-eslint');
const rule = require('./no-callback-render-in-navigator');
const { RuleTester } = require('./test-utils/RuleTester');

const ruleTester = new RuleTester({
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});

ruleTester.run('no-callback-render-in-navigator', rule, {
  valid: [
    {
      code: `
        <>
          <Tab.Screen component={HomeScreen} />
          <Stack.Screen component={HomeScreen} />
        </>
      `,
    },
  ],
  invalid: [
    {
      code: `
        <>
          <Tab.Screen>
            {() => <HomeScreen />}
          </Tab.Screen>
          <Stack.Screen>
            {() => <HomeScreen />}
          </Stack.Screen>
        </>
      `,
      errors: [
        // Error for the Tab component
        {
          messageId: 'avoidCallbackRender',
        },
        // Error for the Stack component
        {
          messageId: 'avoidCallbackRender',
        },
      ],
    },
  ],
});
