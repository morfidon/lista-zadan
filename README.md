# Lista zadań

Projekt startowy do kursu **„Claude Code: Praktyczny kurs programowania z AI”**.

Mała aplikacja do zadań: dodajesz zadanie, odhaczasz zrobione, usuwasz niepotrzebne, a licznik pokazuje, ile zostało do zrobienia. Zadania zapisują się w przeglądarce (localStorage). Bez frameworków i bez zależności: tylko HTML, CSS i JavaScript.

## Uruchomienie

Potrzebujesz Node.js w wersji 18 lub nowszej.

```bash
npm start   # aplikacja: http://localhost:3000
npm test    # testy (wbudowany test runner Node.js)
```

`npm install` nie jest potrzebne, bo projekt nie ma zależności.

## Co gdzie jest

| Plik | Co robi |
|---|---|
| `index.html` | strona aplikacji |
| `styles.css` | wygląd |
| `src/tasks.js` | logika zadań: czyste funkcje, pokryte testami |
| `src/storage.js` | zapis i odczyt w localStorage, przykładowe zadania na start |
| `src/app.js` | obsługa interfejsu: łączy logikę z HTML-em |
| `tests/tasks.test.js` | testy logiki zadań |
| `server.js` | prosty serwer plików na porcie 3000 |
| `.claude/settings.json` | ustawienia Claude Code dla tego projektu (tryb ręczny) |

## Zacznij od dowolnej lekcji

Gałąź `main` to projekt z początku kursu. Jeśli chcesz wejść w środku kursu albo Twoja wersja różni się od tej z nagrania, przełącz się na gałąź swojej lekcji. Ma ona stan projektu z początku tej lekcji.

```bash
git fetch
git switch start-testy-i-lintery   # wpisz gałąź ze swojej lekcji
npm install                        # od lekcji „Podgląd w przeglądarce”
```

Masz własne zmiany? Najpierw zapisz je commitem, inaczej git może nie pozwolić na przełączenie.

| Lekcja | Gałąź |
|---|---|
| Checkpointy i /rewind: jak cofnąć zmiany Claude | [`start-checkpointy-i-rewind`](https://github.com/morfidon/lista-zadan/tree/start-checkpointy-i-rewind) |
| Poznawanie kodu przed wprowadzeniem zmian | [`start-poznawanie-kodu`](https://github.com/morfidon/lista-zadan/tree/start-poznawanie-kodu) |
| Tworzenie planów implementacji i weryfikacji | [`start-plany-implementacji`](https://github.com/morfidon/lista-zadan/tree/start-plany-implementacji) |
| Testy i lintery jako pętla informacji zwrotnej | [`start-testy-i-lintery`](https://github.com/morfidon/lista-zadan/tree/start-testy-i-lintery) |
| Podgląd w przeglądarce: Claude sam sprawdza, co zbudował | [`start-podglad-w-przegladarce`](https://github.com/morfidon/lista-zadan/tree/start-podglad-w-przegladarce) |
| Debugowanie i refaktoryzacja z Claude Code | [`start-debugowanie-i-refaktoryzacja`](https://github.com/morfidon/lista-zadan/tree/start-debugowanie-i-refaktoryzacja) |
| Tworzenie własnych Skills dla Claude Code | [`start-wlasne-skille`](https://github.com/morfidon/lista-zadan/tree/start-wlasne-skille) |
| Tworzenie wyspecjalizowanych subagentów | [`start-subagenci`](https://github.com/morfidon/lista-zadan/tree/start-subagenci) |
| Równoległe sesje w git worktrees | [`start-rownolegle-sesje`](https://github.com/morfidon/lista-zadan/tree/start-rownolegle-sesje) |
| Hooki: gdy sama instrukcja nie wystarcza | [`start-hooki`](https://github.com/morfidon/lista-zadan/tree/start-hooki) |
| Hooki przed i po użyciu narzędzia | [`start-hooki-przed-i-po`](https://github.com/morfidon/lista-zadan/tree/start-hooki-przed-i-po) |
| Skill, CLAUDE.md czy hook: co wybrać do jakiego zadania | [`start-skill-claude-md-czy-hook`](https://github.com/morfidon/lista-zadan/tree/start-skill-claude-md-czy-hook) |
| Łączenie Claude Code z zewnętrznymi narzędziami i danymi | [`start-mcp-laczenie`](https://github.com/morfidon/lista-zadan/tree/start-mcp-laczenie) |
| MCP w pracy z usługami programistycznymi i repozytoriami | [`start-mcp-uslugi`](https://github.com/morfidon/lista-zadan/tree/start-mcp-uslugi) |
| Zarządzanie narzędziami i uprawnieniami | [`start-mcp-zarzadzanie`](https://github.com/morfidon/lista-zadan/tree/start-mcp-zarzadzanie) |
| Czym jest plugin? · Pluginy z marketplace · Własny marketplace | [`start-pluginy`](https://github.com/morfidon/lista-zadan/tree/start-pluginy) |
| Twoja kolej: plugin wielokrotnego użytku | [`start-wlasny-plugin`](https://github.com/morfidon/lista-zadan/tree/start-wlasny-plugin) |
| Tryb nieinteraktywny claude -p · claude -p w skryptach | [`start-claude-p`](https://github.com/morfidon/lista-zadan/tree/start-claude-p) |
| Claude Code w GitHub Actions: instalacja i @claude | [`start-github-actions`](https://github.com/morfidon/lista-zadan/tree/start-github-actions) |
| Taktyka i strategia | [`start-taktyka-i-strategia`](https://github.com/morfidon/lista-zadan/tree/start-taktyka-i-strategia) |
| Wspólny język z Claude'em: słowniczek projektu | [`start-slowniczek-projektu`](https://github.com/morfidon/lista-zadan/tree/start-slowniczek-projektu) |
| „Wypytaj mnie”: skill, który najpierw pyta, a potem pracuje | [`start-wypytaj-mnie`](https://github.com/morfidon/lista-zadan/tree/start-wypytaj-mnie) |
| Dziennik decyzji | [`start-dziennik-decyzji`](https://github.com/morfidon/lista-zadan/tree/start-dziennik-decyzji) |
| Twoja kolej: strategiczna praca od pomysłu do retro | [`start-twoja-kolej-strategia`](https://github.com/morfidon/lista-zadan/tree/start-twoja-kolej-strategia) |
| Drabina zaufania: kiedy przyjąć pracę Claude'a | [`start-drabina-zaufania`](https://github.com/morfidon/lista-zadan/tree/start-drabina-zaufania) |
| Głębokie moduły i testy, które naprawdę coś sprawdzają | [`start-glebokie-moduly`](https://github.com/morfidon/lista-zadan/tree/start-glebokie-moduly) |
| Raport o architekturze i codzienny przegląd projektu | [`start-raport-architektury`](https://github.com/morfidon/lista-zadan/tree/start-raport-architektury) |
| Nie rozumiesz raportu? Niech Claude Cię nauczy | [`start-naucz-mnie`](https://github.com/morfidon/lista-zadan/tree/start-naucz-mnie) |

Wcześniejsze lekcje zaczynasz na `main`. Kilka lekcji nie ma swojej gałęzi, na przykład te, które pracują na pull requestach i zgłoszeniach w GitHubie.

## Jak korzystać w kursie

Na tym projekcie pracujesz razem z Claude Code, lekcja po lekcji. Zmiany robi Claude Code na żywo: na nagraniu i u Ciebie.

Plik `.claude/settings.json` ustawia w tym projekcie tryb ręczny (manual): zanim Claude Code coś zmieni albo uruchomi, pyta Cię o zgodę. Tak pracujemy na początku kursu, żebyś widział każdy krok. O ustawieniach i trybach pracy jest więcej dalej w kursie.

Rozwiązania wzorcowe do ćwiczeń trafią do osobnych gałęzi `rozwiazanie/...`, wyraźnie oznaczonych. Zajrzyj do nich dopiero po własnej próbie.
