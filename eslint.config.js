import globals from 'globals'
import pluginJs from '@eslint/js'
import pluginReact from 'eslint-plugin-react'
import pluginReactHooks from 'eslint-plugin-react-hooks'
import pluginReactRefresh from 'eslint-plugin-react-refresh'

const FILES = [
  'src/components/**/*.{js,mjs,cjs,jsx}',
  'src/pages/**/*.{js,mjs,cjs,jsx}',
  'src/hooks/**/*.{js,mjs,cjs,jsx}',
  'src/Layout.jsx',
  'src/App.jsx',
  'src/main.jsx',
]

export default [
  /* ── Base JS recommended ─────────────────────────────────── */
  {
    files: FILES,
    languageOptions: {
      globals: { ...globals.browser, ...globals.es2021 },
      ecmaVersion: 2021,
      sourceType: 'module',
    },
    ...pluginJs.configs.recommended,
  },

  /* ── React ───────────────────────────────────────────────── */
  {
    files: FILES,
    ...pluginReact.configs.flat.recommended,
    settings: {
      react: { version: 'detect' },
    },
    plugins: {
      react:           pluginReact,
      'react-hooks':   pluginReactHooks,
      'react-refresh': pluginReactRefresh,
    },
    rules: {
      /* ── Disabled (intentional) ── */
      'no-unused-vars':              'off',   // TypeScript handles this
      'react/prop-types':            'off',   // not using PropTypes
      'react/react-in-jsx-scope':    'off',   // React 17+ JSX transform
      'react/display-name':          'off',   // too noisy for anon components
      'no-console':                  'off',   // allow in dev

      /* ── React Hooks ── */
      'react-hooks/rules-of-hooks':  'error',
      'react-hooks/exhaustive-deps': 'warn',

      /* ── React Refresh ── */
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],

      /* ── JSX ── */
      'react/no-unknown-property': [
        'error',
        { ignore: ['cmdk-input-wrapper', 'toast-close'] },
      ],
      'react/jsx-no-duplicate-props':   'error',
      'react/jsx-no-undef':             'error',
      'react/no-direct-mutation-state': 'error',
      'react/no-deprecated':            'warn',

      /* ── Code quality ── */
      'no-debugger':     'warn',
      'no-duplicate-case': 'error',
      'no-empty':        ['warn', { allowEmptyCatch: true }],
      'no-extra-semi':   'warn',
      'no-unreachable':  'error',
      'prefer-const':    ['warn', { destructuring: 'all' }],
      'eqeqeq':          ['warn', 'smart'],
    },
  },
]
