---
name: retro
description: Retrospektywa pull requesta. Czyta PR z komentarzami (przegląd i uwagi autora) i dla każdej uwagi proponuje, gdzie ją utrwalić, żeby się nie powtórzyła. Niczego nie zmienia bez zgody.
argument-hint: "<numer PR>"
allowed-tools: Read, Grep, Glob, Bash(gh pr view *), Bash(gh pr diff *), Bash(gh api *)
---

Zrób retrospektywę pull requesta numer $ARGUMENTS. Jeśli numeru nie podano, zapytaj o niego.

## 1. Zbierz uwagi

Każde polecenie uruchom osobno:

- `gh pr view $ARGUMENTS` — opis i autor PR.
- `gh pr view $ARGUMENTS --comments` — komentarze w rozmowie, w tym przegląd z workflow `claude-code-review`.
- `gh pr view $ARGUMENTS --json reviews` — przeglądy (zatwierdzenia, prośby o zmiany).
- `gh api repos/:owner/:repo/pulls/$ARGUMENTS/comments` — komentarze przy liniach kodu.
- `gh pr diff $ARGUMENTS` — zmiany, żeby rozumieć kontekst uwag.

Podziel uwagi na dwie grupy: **przegląd** (bot, recenzent) i **moje uwagi** (komentarze autora repozytorium). Pomiń podziękowania, „LGTM” i uwagi, które zostały odrzucone w dalszej rozmowie. Połącz uwagi mówiące o tym samym.

## 2. Sprawdź, co już istnieje

Zanim coś zaproponujesz, przeczytaj, co projekt już ma, żeby nie dublować:

- testy w `tests/`,
- `eslint.config.js` i `stylelint.config.js`,
- hooki w `.claude/hooks/` i ich podpięcie w `.claude/settings.json`,
- reguły ze ścieżką w `.claude/rules/`,
- `CLAUDE.md`,
- dziennik decyzji w `docs/decyzje/` oraz `docs/slowniczek.md`.

Jeśli zasada już gdzieś jest, a mimo to została złamana, napisz to wprost: problem leży w tym, że zapis jest za słaby, a nie w jego braku.

## 3. Dobierz miejsce: najmocniejsze możliwe

Dla każdej uwagi idź po drabinie od góry i wybierz **pierwszy szczebel, który da się sensownie zastosować**. Im wyżej, tym bardziej zasada działa zawsze, niezależnie od tego, kto pisze kod i czy ktoś o niej pamięta.

1. **Test** (`tests/*.test.js`) — gdy uwaga dotyczy zachowania kodu, które da się sprawdzić. Działa zawsze: `npm test`, bramka testów przy zakończeniu pracy, CI.
2. **Reguła lintera** (ESLint lub Stylelint) — gdy uwaga dotyczy wzorca w kodzie widocznego bez uruchamiania (zakazany import, globalny obiekt, styl CSS). Działa przy każdej edycji (`linter-po-edycji.mjs`) i w `npm run lint`. Najpierw sprawdź gotowe reguły, np. `no-restricted-imports`, `no-restricted-syntax`, `no-restricted-globals`.
3. **Hook** (`.claude/hooks/`) — gdy uwaga dotyczy tego, co robi Claude (polecenia, edytowane pliki, kolejność kroków), a nie samego kodu. Działa deterministycznie, ale tylko w sesjach Claude Code.
4. **Reguła ze ścieżką** (`.claude/rules/*.md` z `paths:`) — gdy zasada dotyczy konkretnych plików i wymaga oceny, której nie da się zautomatyzować. Ładuje się tylko przy pracy z tymi plikami i jest wskazówką, nie wymogiem.
5. **CLAUDE.md** — gdy zasada dotyczy całego projektu, wymaga oceny i jest krótka. Zawsze w kontekście, ale to wciąż tylko wskazówka.
6. **Wpis w dzienniku decyzji** (`docs/decyzje/NNNN-*.md`) — gdy uwaga to decyzja z uzasadnieniem i kompromisem („robimy X, bo Y, kosztem Z”). Dokumentuje „dlaczego”; samo nie pilnuje. Zwykle warto go połączyć z jednym z wyższych szczebli.

Jeśli wybierasz niższy szczebel, w jednym zdaniu napisz, dlaczego wyższy nie wchodzi w grę. Uwagę, której nie warto utrwalać (jednorazowa, dotyczy tylko tego PR), oznacz jako „bez zapisu” i krótko uzasadnij.

## 4. Przedstaw propozycje

Dla każdej uwagi podaj:

- **Uwaga** — cytat lub streszczenie, źródło (przegląd / moja uwaga) i link albo plik z linią.
- **Propozycja** — szczebel i dokładne miejsce (plik, nazwa testu lub reguły).
- **Szkic** — konkretna treść: kod testu, wpis w konfiguracji lintera, zarys hooka albo zdanie do reguły.
- **Dlaczego nie wyżej** — gdy to nie szczebel 1.

Na końcu krótka tabela: uwaga → szczebel → plik. Zapytaj, które propozycje wprowadzić.

## Zasady

- **Niczego nie zmieniaj bez mojej zgody.** Ten skill tylko czyta i proponuje. Żadnych edycji plików, commitów ani komentarzy w PR, dopóki nie wskażę, które propozycje wprowadzić.
- Po zgodzie wprowadzaj tylko wybrane propozycje. Nowy test lub reguła lintera musi najpierw nie przejść na kodzie, który łamie zasadę, a potem przejść po poprawce. Uruchom `npm test` i `npm run lint`.
- Zmiana tego, czego dotyczy wpis w `docs/decyzje/`, wymaga osobnego pytania, zgodnie z CLAUDE.md.
- Nazwy sprawdzaj w `docs/slowniczek.md`.
