---
paths:
  - "tests/**"
  - "e2e/**"
---

# Reguły testów

1. **Tylko wbudowane moduły.** Używaj `node:test` i `node:assert/strict`, bez bibliotek do mockowania.
2. **Jeden plik testów na moduł**, nazwy testów po polsku.
3. **Bez pomijania.** `skip`, `only`, `todo` i `t.runOnly` są zabronione przez ESLint. Test, który nie przechodzi, naprawiasz, a nie wyłączasz.
4. **Zachowanie, nie kroki.** Test woła tę funkcję, której używa reszta programu (np. `listView`, a nie osobno `sortByPriority`, `filterTasks` i `searchTasks`), i sprawdza, co z niej wychodzi. Nie powtarza w teście wartości ani obliczeń z kodu: oczekiwany wynik wpisuje wprost jako konkretny przykład, a nie liczy go tak samo jak kod i nie bierze go ze stałych, które kod wykorzystuje do jego zbudowania.
