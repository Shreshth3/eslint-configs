'use strict';

const rule = require('./forbid-kitt-colors-token');
const { RuleTester } = require('./test-utils/RuleTester');

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});

ruleTester.run('forbid-kitt-colors-token', rule, {
  valid: [
    {
      code: `
      <View backgroundColor="kitt.bumper.*" />
    `,
    },
    {
      code: `
      <View borderColor="kitt.bumper.*" />
    `,
    },
    {
      code: `
      <View borderLeftColor="kitt.bumper.*" />
    `,
    },
    {
      code: `
      <View borderRightColor="kitt.bumper.*" />
    `,
    },
    {
      code: `
      <View borderTopColor="kitt.bumper.*" />
    `,
    },
    {
      code: `
      <View borderBottomColor="kitt.bumper.*" />
    `,
    },
    {
      code: `
      <View borderBottomColor={isOk ? "kitt.bumper.*" : "kitt.bumper.*"} />
    `,
    },
  ],
  invalid: [
    {
      code: `
      <View backgroundColor="kitt.primary" />
    `,
      errors: [
        {
          messageId: 'forbidden',
        },
      ],
    },
    {
      code: `
      <View borderColor="kitt.primary" />
    `,
      errors: [
        {
          messageId: 'forbidden',
        },
      ],
    },
    {
      code: `
      <View borderTopColor="kitt.primary" />
    `,
      errors: [
        {
          messageId: 'forbidden',
        },
      ],
    },
    {
      code: `
      <View borderBottomColor="kitt.primary" />
    `,
      errors: [
        {
          messageId: 'forbidden',
        },
      ],
    },
    {
      code: `
      <View borderRightColor="kitt.primary" />
    `,
      errors: [
        {
          messageId: 'forbidden',
        },
      ],
    },
    {
      code: `
      <View borderLeftColor="kitt.primary" />
    `,
      errors: [
        {
          messageId: 'forbidden',
        },
      ],
    },
    {
      code: `
      <View borderLeftColor={isOk ? "kitt.primary" : "kitt.bumper.*"} />
    `,
      errors: [
        {
          messageId: 'forbidden',
        },
      ],
    },
  ],
});
