# Slovenščina Academy

A CEFR A1–C2 Slovene learning app: structured modules, a grammar lab,
interactive story chapters, branching conversation practice, video dialogues,
graded readers, spaced-repetition flashcards, a word dictionary and a 60-second
matching game, with Triglavček the dragon as study companion.

Everything runs in the browser. Progress is saved in `localStorage`, and can be
exported or restored from **Settings**.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build to `dist/`, including the offline single-file copy `dist/slovenscina-academy.html` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Type-check with TypeScript |
| `npm run check:content` | Check lesson data for broken conversation links, impossible answers and duplicates |

## Offline copy

`npm run build` also writes `dist/slovenscina-academy.html`, one file with all
code and styles inlined, which can be opened directly or shared. The
**Download Standalone HTML** button in Settings serves this file, so it always
matches the current source.

## Layout

- `src/data/` – course content: curriculum modules, stories, conversations,
  video dialogues, dictionary, grammar reference, mascot
- `src/components/` – one component per screen or widget
- `src/utils/` – saved-state handling and the mascot coach
- `scripts/` – build and content-check scripts
