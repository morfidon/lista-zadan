# 0004. Playwright do testów end-to-end

Data: 2026-11-22

## Kontekst

Testy w `tests/` sprawdzają tylko czyste funkcje (`tasks.js`, `storage.js`). Zachowania interfejsu, np. że pasek „Cofnij” zostaje przy zmianie filtra, nikt nie pilnuje automatycznie. Reguła z `.claude/rules/interfejs.md` każe sprawdzać je w przeglądarce ręcznie, więc przy każdej zmianie interfejsu te same ścieżki sprawdzamy od nowa (retro commitu `c6616a2`). Decyzja [0001](0001-bez-zaleznosci-w-aplikacji.md) pozwala dodawać jako `devDependencies` tylko lintery.

## Decyzja

Rozszerzamy wyjątek z 0001: wolno dodać `playwright` jako `devDependency`, wyłącznie do testów end-to-end.

- Testy end-to-end leżą w `e2e/`, w plikach `*.e2e.mjs`, i używają `node:test` oraz `node:assert/strict`, jak reszta testów.
- Uruchamia je `npm run test:e2e`. Nie są częścią `npm test`: ich nazwy nie pasują do wzorców `node --test`.
- Każdy plik sam uruchamia `server.js` na wolnym porcie (wskazanym przez system) i sam go zamyka.
- Aplikacja (`src/`, `index.html`, `styles.css`) dalej nie importuje niczego z npm. Reszta 0001 obowiązuje bez zmian.

## Dlaczego

Ręczne sprawdzanie w przeglądarce znajduje błędy, ale nic po nim nie zostaje. Udawany DOM pisany ręcznie w `node:test` byłby duży i kruchy, a i tak nie sprawdziłby prawdziwej przeglądarki.

## Czego to wymaga

- Po `npm install` trzeba raz pobrać przeglądarkę: `npx playwright install chromium`.
- `npm test` zostaje szybki i nie potrzebuje przeglądarki ani serwera. Testy end-to-end trzeba uruchomić osobno, po zmianie interfejsu.
- Sprawdzenie w przeglądarce z `.claude/rules/interfejs.md` dalej obowiązuje. Ścieżkę, którą warto pilnować zawsze, zapisujemy jako test w `e2e/`.
