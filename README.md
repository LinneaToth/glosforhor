# Glosförhör

Glosförhör i Duolingo-stil för grundskolan (spanska → svenska). En ren frontend-app i React + TypeScript som publiceras på GitHub Pages.

## Kom igång

Kräver Node.js 24 eller senare (CI använder Node 26 LTS, se `.nvmrc`).

```sh
npm install
npm run dev     # utvecklingsserver
npm test        # tester
npm run build   # bygger till dist/
```

## Struktur

```
src/
  styles/tokens.css     Design-tokens: primitiver + semantiska färger (ljust/mörkt läge)
  styles/global.css     Bas-stilar och typsnitt
  components/ui/        Återanvändbara UI-komponenter (Button, Card, TextField, ProgressBar, OptionButton, Feedback)
  components/layout/    Sidlayout (AppShell)
  features/quiz/        Förhöret: frågebygge, rättning, useQuiz-hook och skärmar
  features/weeks/       Datatyper, inläsning av veckor och förhörsdatum
  pages/                Sidor: startsida, arkiv, förhör, 404
  lib/router.ts         Minimal hash-router (GitHub Pages saknar SPA-omskrivningar)
  data/weeks/           En JSON-fil per vecka: <år>-v<vecka>.json
  lib/                  Små hjälpfunktioner
```

## Veckans glosor

Lägg till en fil i `src/data/weeks/`, t.ex. `2026-v50.json`. Den senaste veckan visas på startsidan och alla veckor listas i arkivet (`#/arkiv`). Varje vecka har en egen adress, t.ex. `#/vecka/2026-v50`.

```json
{
  "year": 2026,
  "week": 50,
  "testDate": "2026-12-10",
  "words": [
    { "es": "la playa", "sv": "stranden" },
    { "es": "una", "sv": ["en", "ett"], "accept": { "es": ["uno", "un"] } },
    { "es": "tiene", "sv": "han är", "note": "Förklaring som visas efter svaret" }
  ]
}
```

`es`/`sv` kan vara en sträng eller en lista. Alla värden visas, och vilket som helst godtas.
`testDate` (valfritt) är dagen för förhöret i skolan. Den visas på startsidan och i arkivet.
`answerIn` (valfritt, `"es"` eller `"sv"`) gör att eleven bara svarar på det språket, t.ex. `"es"` = frågan alltid på svenska och svaret på spanska. Då visas och läses det spanska ordet upp efter svaret i stället för i frågan. Utelämnat = båda hållen.
`accept` listar fler svar som ger full poäng i skrivfrågor men inte visas (t.ex. uno och un för una). De blir aldrig egna flervalsalternativ, så ett flerval har alltid exakt ett rätt svar.

## Förhör och rättning

Varje glosa förhörs en gång per omgång, i slumpad ordning och med en slumpad frågetyp. Typerna fördelas jämnt:

- flerval spanska → svenska
- flerval svenska → spanska
- skriv på spanska
- skriv på svenska

Gör man om förhöret får orden nya frågetyper.

- Exakt rätt ger 1 poäng. Versaler och extra mellanslag räknas inte.
- Saknas bara accenter eller tecken (á, ñ, ¿, komma) ger det ½ poäng, och appen visar rätt stavning.
- Annars 0 poäng.

**Ljud:** Rätt svar ger ett kort pling med två stigande toner, halvrätt en enda lägre ton och fel svar inget ljud. Ljudet genereras med Web Audio (`src/lib/sound.ts`), så det behövs ingen ljudfil. Trycker eleven på högtalaren medan det plingar väntar uppläsningen tills plinget tystnat.

**Tokens:** Komponenter använder bara semantiska tokens (`--color-primary`, `--space-4` …), aldrig råa färgvärden. Paletten kommer från nordisk vinterskog: gran, snö, björknäver, frost, lingon och lyktsken. Alla text- och bakgrundspar klarar WCAG AA.

## Publicering

Varje push till `main` byggs och publiceras automatiskt via GitHub Actions till
https://linneatoth.github.io/glosforhor/.

## Tillgänglighet

Målet är WCAG 2.2 AA.

- Färgpar i `tokens.css` är kontrollerade för kontrast (≥ 4,5:1 för text, ≥ 3:1 för kanter och fokus), i både ljust och mörkt läge.
- `src/test/a11y.test.tsx` kör axe-core på alla sidor i testsviten.
- Allt går att göra med tangentbordet. Fokus flyttas till svarsfältet, till "Fortsätt" och till rubriken vid sidbyte.
- Återkopplingen läses upp av skärmläsare (`aria-live`), och spanska ord har `lang="es"`.
- Rörelser stängs av med `prefers-reduced-motion`.
