import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import checkFile from 'eslint-plugin-check-file';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
	globalIgnores(['dist', 'coverage', '.claude']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			reactHooks.configs.flat.recommended,
			jsxA11y.flatConfigs.recommended,
		],
		languageOptions: {
			ecmaVersion: 2023,
			globals: globals.browser,
		},
		plugins: { 'simple-import-sort': simpleImportSort, 'check-file': checkFile },
		rules: {
			'simple-import-sort/imports': 'error',
			'simple-import-sort/exports': 'error',
			'no-nested-ternary': 'error',
			'check-file/filename-naming-convention': [
				'error',
				{ 'src/**/*.{ts,tsx}': 'KEBAB_CASE' },
				{ ignoreMiddleExtensions: true },
			],
			'check-file/folder-naming-convention': ['error', { 'src/**/': 'KEBAB_CASE' }],
		},
	},
	prettier,
]);
