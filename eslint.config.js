import { fileURLToPath } from 'node:url';

import js from '@eslint/js';
import globals from 'globals';
import vitest from '@vitest/eslint-plugin';
import react from '@eslint-react/eslint-plugin';
import { importX } from 'eslint-plugin-import-x';
import prettier from 'eslint-plugin-prettier/recommended';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const tsconfigRootDir = fileURLToPath(new URL('.', import.meta.url));

const sourceFiles = ['src/**/*.{ts,tsx,js,jsx}'];
const tsFiles = ['src/**/*.{ts,tsx}'];
const testFiles = [
  'src/**/*.{test,spec}.{ts,tsx,js,jsx}',
  'src/**/__tests__/**/*.{ts,tsx,js,jsx}',
];

const sourcePluginConfigs = [
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  react.configs['recommended-typescript'],
  reactHooks.configs.flat.recommended,
  prettier,
].map((config) => ({ ...config, files: sourceFiles }));

export default [
  {
    ignores: ['build/**', 'dist/**', 'coverage/**', 'node_modules/**', '*.config.js', '.eslintrc.js'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...sourcePluginConfigs,
  {
    files: tsFiles,
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir,
      },
    },
  },
  {
    files: sourceFiles,
    languageOptions: {
      sourceType: 'module',
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
      },
    },
    settings: {
      'import-x/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
        typescript: true,
      },
    },
    rules: {
      'import-x/order': [
        'warn',
        {
          alphabetize: { order: 'asc', caseInsensitive: true },
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
            'object',
            'type',
          ],
          'newlines-between': 'always',
        },
      ],
      'import-x/no-named-as-default': 'off',
      'import-x/no-unresolved': 'off',
      'prettier/prettier': 'warn',
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          varsIgnorePattern: '^React$',
          argsIgnorePattern: '^_',
        },
      ],
      'react-hooks/purity': 'off',
    },
  },
  {
    files: testFiles,
    languageOptions: {
      globals: {
        ...globals.browser,
        ...vitest.environments.env.globals,
      },
    },
  },
  {
    ...vitest.configs.recommended,
    files: testFiles,
  },
];
