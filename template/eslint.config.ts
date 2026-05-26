import { tanstackConfig } from '@tanstack/eslint-config'

export default [
  ...tanstackConfig,
  {
    rules: {
      'node/prefer-node-protocol': 'off',
    },
  },
]