// @ts-check

import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import globals from 'globals'

export default defineConfig(
  {
    ignores: [
      'packages/**/dist/',
      'packages/**/assets/',
      'packages/**/__fixtures__/'
    ]
  },
  {
    languageOptions: {
      globals: {
        ...globals.es2023,
        ...globals.node
      }
    }
  },
  {
    files: ['**/*.{js,ts}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      {
        languageOptions: {
          parserOptions: {
            project: ['./packages/*/tsconfig.json']
          }
        }
      }
    ]
  }
)
