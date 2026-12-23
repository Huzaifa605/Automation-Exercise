import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import globals from 'globals'
import pluginCypress from 'eslint-plugin-cypress'
import prettier from 'eslint-config-prettier'

export default defineConfig([
  { ignores: ['node_modules/', 'cypress/reports/', 'cypress/screenshots/', 'cypress/videos/'] },
  {
    files: ['cypress.config.js'],
    extends: [js.configs.recommended],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
  {
    files: ['cypress/**/*.js'],
    extends: [js.configs.recommended, pluginCypress.configs.recommended],
    languageOptions: { sourceType: 'module' },
    rules: {
      'cypress/no-unnecessary-waiting': 'error',
      'cypress/no-force': 'error',
    },
  },
  prettier,
])
