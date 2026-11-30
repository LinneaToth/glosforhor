# Glosförhör

Glosförhör i Duolingo-stil för grundskolan (spanska → svenska). En ren frontend-app i React + TypeScript som publiceras på GitHub Pages.

## Kom igång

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
  components/ui/        Återanvändbara UI-komponenter (Button, Card, TextField, ProgressBar)
  components/layout/    Sidlayout (AppShell)
  lib/                  Små hjälpfunktioner
```

**Tokens:** Komponenter använder bara semantiska tokens (`--color-primary`, `--space-4` …), aldrig råa färgvärden. Paletten kommer från nordisk vinterskog: gran, snö, björknäver, frost, lingon och lyktsken. Alla text- och bakgrundspar klarar WCAG AA.

## Publicering

Varje push till `main` byggs och publiceras automatiskt via GitHub Actions till
https://linneatoth.github.io/glosforhor/.
