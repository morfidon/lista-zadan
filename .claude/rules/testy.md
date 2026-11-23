---
paths:
  - "tests/**"
  - "e2e/**"
---

# Reguły testów

1. **Tylko wbudowane moduły.** Używaj `node:test` i `node:assert/strict`, bez bibliotek do mockowania.
2. **Jeden plik testów na moduł**, nazwy testów po polsku.
3. **Bez pomijania.** `skip`, `only`, `todo` i `t.runOnly` są zabronione przez ESLint. Test, który nie przechodzi, naprawiasz, a nie wyłączasz.
