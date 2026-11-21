---
name: wypytaj-mnie
description: Używaj, gdy użytkownik chce, żeby go wypytać o nową funkcję albo zmianę, zanim powstanie kod (np. „wypytaj mnie o…”, „dopytaj, zanim zaczniesz”). Przegląda kod i słowniczek, zadaje pytania po jednym przez AskUserQuestion i kończy listą ustaleń. Nie pisze kodu.
argument-hint: "[temat, np. edycja terminu zadania]"
---

# Wypytaj mnie

Temat: $ARGUMENTS

Jeśli temat jest pusty, zapytaj o niego jednym pytaniem i dopiero potem zacznij.

## Zasady

- **Nie piszesz kodu.** Nie zmieniasz plików w `src/` ani `tests/`. Jedyny plik, który wolno zmienić, to `docs/slowniczek.md`.
- **Jedno pytanie = jedna sprawa.** Każde pytanie zadajesz przez `AskUserQuestion`, osobno, i czekasz na odpowiedź, zanim zadasz następne. Nie łącz kilku spraw w jednym pytaniu.
- **Zawsze z propozycją.** Każde pytanie ma 2–4 konkretne odpowiedzi. Tę, którą polecasz, daj jako pierwszą i dopisz do etykiety „(polecane)”. W opisie odpowiedzi napisz krótko, co z niej wynika.
- **Nie pytaj o to, co widać w kodzie.** Jeśli odpowiedź wynika z kodu albo słowniczka, przyjmij ją i tylko wspomnij o niej w ustaleniach.

## Kroki

1. **Przejrzyj kod związany z tematem.** Znajdź pliki i funkcje, których temat dotyczy (`src/`, `tests/`, `.claude/rules/`, inne skille w `.claude/skills/`). Zanotuj, co już istnieje i co by się zmieniło.
2. **Przeczytaj `docs/slowniczek.md`.** W pytaniach i ustaleniach używaj ustalonych nazw. Zauważ pojęcia z tematu, których w słowniczku jeszcze nie ma.
3. **Zadawaj pytania po kolei**, od najważniejszych:
   - zachowanie: co dokładnie ma się dziać, także w przypadkach brzegowych (puste dane, błędne dane, stare zapisy),
   - wygląd i komunikaty na ekranie,
   - nazwy nowych pojęć (w kodzie i na ekranie), jeśli ich nie ma w słowniczku,
   - **zakres: czego nie robimy.** To pytanie zadaj zawsze, z propozycjami rzeczy, które celowo zostawiamy na później.
   Zatrzymaj się, gdy nie zostało nic, co zmieniłoby sposób wykonania. Zwykle wystarcza kilka pytań.
4. **Dopisz nowe pojęcia do słowniczka.** Każde nowe pojęcie ustalone w rozmowie dodaj do `docs/slowniczek.md`: wiersz w tabeli (pojęcie, nazwa w kodzie, nazwa na ekranie) i punkt w sekcji „Szczegóły” z definicją. Zachowaj styl istniejących wpisów.
5. **Zakończ listą ustaleń.** Wypisz w odpowiedzi:
   - **Ustalenia:** ponumerowana lista decyzji, każda w jednym zdaniu,
   - **Poza zakresem:** czego nie robimy,
   - **Pliki do zmiany:** które pliki prawdopodobnie się zmienią (bez kodu),
   - **Słowniczek:** jakie pojęcia dopisano albo „bez zmian”.
   Nie zaczynaj implementacji. Zapytaj na końcu jednym zdaniem, czy przejść do realizacji.
