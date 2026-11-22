# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Polecenia

```bash
npm install                                 # raz, po sklonowaniu repozytorium
npm start                                   # serwer na http://localhost:3000
npm test                                    # wszystkie testy (node --test)
node --test --test-name-pattern="addTask"   # pojedynczy test po nazwie
npm run lint                                # ESLint (JS) + Stylelint (CSS)
npx playwright install chromium             # raz, przeglądarka do testów end-to-end
npm run test:e2e                            # testy end-to-end z e2e/ (poza npm test)
```

## Zasady

- Nie dodawaj bibliotek ani zależności npm do samej aplikacji. Projekt celowo ich nie ma. Wyjątek: narzędzia do sprawdzania kodu (ESLint, Stylelint) i Playwright do testów end-to-end (decyzja 0004) wolno dodawać wyłącznie jako `devDependencies`.
- Zanim nazwiesz coś w kodzie, na ekranie lub w komunikacie, sprawdź ustalone nazwy w `docs/slowniczek.md`.
- Ważne decyzje są w `docs/decyzje/`. Zanim zmienisz coś, czego dotyczą, przeczytaj wpis i zapytaj mnie.
