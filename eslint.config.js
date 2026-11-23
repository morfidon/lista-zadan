import js from '@eslint/js';
import globals from 'globals';

// Pominięcie testu (skip, todo) albo zawężenie do jednego (only, runOnly) w node:test.
const POMIJANIE = /^(skip|only|todo)$/;
const POMIJANIE_ZAWSZE = /^(skip|only|runOnly)$/;
const OBIEKT_TESTU = /^(test|it|describe|suite|t)$/;
const BEZ_POMIJANIA = 'Nie pomijaj testów (skip, only, todo). Popraw kod albo test.';

export default [
  { ignores: ['node_modules/', '.claude/**'] },
  {
    // Komentarze eslint-disable, /* eslint … */, /* global */ nie działają.
    // ESLint zgłasza je jako ostrzeżenia, a `npm run lint` (--max-warnings 0) kończy się błędem.
    linterOptions: { noInlineConfig: true },
  },
  js.configs.recommended,
  {
    files: ['src/app.js', 'src/storage.js'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['server.js', 'tests/**/*.js'],
    languageOptions: { globals: globals.node },
  },
  {
    // Testy end-to-end: Node, a w page.evaluate kod przeglądarki (localStorage, document).
    files: ['e2e/**/*.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    // Wszystko, co uruchamia `node --test` (także *.test.js poza tests/) i testy e2e.
    files: ['tests/**', 'e2e/**', '**/*.test.{js,mjs,cjs}', '**/*.e2e.mjs'],
    rules: {
      'no-restricted-syntax': [
        'error',
        // test.skip(…), describe.only(…), t.skip(), t.runOnly(true), test['skip'](…)
        { selector: `MemberExpression[property.name=${POMIJANIE_ZAWSZE}]`, message: BEZ_POMIJANIA },
        { selector: `MemberExpression[property.value=${POMIJANIE_ZAWSZE}]`, message: BEZ_POMIJANIA },
        // test.todo(…), t.todo() – tylko na obiektach testu, bo `todo` to też słowo z domeny.
        { selector: `MemberExpression[object.name=${OBIEKT_TESTU}][property.name='todo']`, message: BEZ_POMIJANIA },
        { selector: `MemberExpression[object.name=${OBIEKT_TESTU}][property.value='todo']`, message: BEZ_POMIJANIA },
        // { skip: true } w opcjach (także przez zmienną), { ['only']: true }, const { skip } = test
        { selector: `Property[key.name=${POMIJANIE}]`, message: BEZ_POMIJANIA },
        { selector: `Property[key.value=${POMIJANIE}]`, message: BEZ_POMIJANIA },
      ],
    },
  },
];
