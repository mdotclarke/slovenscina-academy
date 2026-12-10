# Slovenščina Academy

**A free, offline-friendly Slovene course from A1 to C2: structured lessons, an interactive story, branching conversations and a dragon called Triglavček who grows as you learn.**

I built this while learning Slovene myself, after moving to Slovenia. The textbooks and apps I found either stopped at the basics or treated Slovene as an afterthought: no dual, no clitic order, no sense of the country. This is the course I wanted, covering everything from ordering a coffee to reading Cankar.

Everything runs in the browser, with no account, no server and no tracking. Your progress stays on your device.

**▶ Try it now: [mdotclarke.github.io/slovenscina-academy](https://mdotclarke.github.io/slovenscina-academy/)**

---

## What's inside

| Area | What you get |
| --- | --- |
| **Learn** | 64 modules across all six CEFR levels (A1–C2). Each has vocabulary with pronunciation and examples, a grammar note, a dialogue, a short reading, a speaking prompt, a pronunciation tip and a culture note, followed by a quiz. |
| **Story mode** | 24 chapters that follow Triglavček from Ljubljana's Dragon Bridge to the top of Triglav. Each chapter is a set of cloze scenes that practise that level's grammar in context. |
| **Practice** | 12 video-style dialogues with comprehension questions, 10 branching role-play conversations (café, doctor, flat viewing, seminar, …) where the other side reacts to what you say, 17 graded readers, and *Pari na čas*, a 60-second word-matching game. |
| **Grammar lab** | Verb conjugation tables with dual forms and aspect pairs, an interactive clitic-order builder, a table of prepositions and their cases, declension tables and case drills. |
| **Review** | Spaced-repetition flashcards, a list of words you've learnt, a searchable dictionary of 1,150+ words drawn from every lesson and story, and a personal wordbook. |
| **Companion** | Triglavček the dragon evolves through 12 stages as you study, suggests what to practise next, rescues your weakest words and hands out proverbs. |
| **Habits** | Daily goals, streaks with streak freezes, a word of the day, a placement check, and XP and gems you can spend on cosmetics. |

Audio uses your browser's built-in Slovene text-to-speech, with an optional slow mode. There's also a light theme and a large-text mode.

### Things Slovene learners actually struggle with

- **The dual (dvojina):** midva sva, dve kavi and se vidiva are drilled everywhere, not just mentioned once.
- **Clitic order:** *Včeraj sem mu ga dal* and *Ana se je nasmejala*, with a builder that shows why the clitics move.
- **Cases after prepositions and numbers:** v Ljubljano vs. v Ljubljani, pet evrov, brez sladkorja.
- **Aspect:** piti / spiti and pisati / napisati, in context.
- **Register:** knjižni vs. pogovorni jezik, the supine (*grem spat*), particles like saj and pač, and dialect words.
- **Culture:** Plečnik, Prešeren Day, kurentovanje, malica, *Dober tek!*, and why you say *Dober dan* when you walk into a bakery.

---

## Try it

### In your browser

Open **[mdotclarke.github.io/slovenscina-academy](https://mdotclarke.github.io/slovenscina-academy/)**. Nothing to install, and it works on phones too. Every push to `main` redeploys it automatically.

### Offline copy (no install)

Run `npm run build`, then open `dist/slovenscina-academy.html` in any browser. It's a single file that works offline and can be shared. The same file is available from **Settings → Download Standalone HTML** inside the app.

### Run locally

Requires Node.js 20 or newer.

```sh
git clone https://github.com/mdotclarke/slovenscina-academy.git
cd slovenscina-academy
npm install
npm run dev        # http://localhost:3000
```

### Your progress

Progress is saved in your browser's `localStorage`. To move it between devices, export a file or a backup code in **Settings** and restore it on the other device.

---

## Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build to `dist/`, including the offline single-file copy |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Type-check with TypeScript |
| `npm run check:content` | Check the lesson data for broken conversation links, impossible answers and duplicates |

**Stack:** React 19, TypeScript, Vite and Tailwind CSS 4, with no backend.

### Project layout

```
src/
  data/          course content (plain TypeScript, easy to edit)
    curriculum.ts        64 modules, graded readers, drills, word of the day
    stories.ts           24 story chapters
    conversations.ts     branching role-plays
    videoDialogues.ts    dialogue scripts and questions
    grammarReference.ts  verb tables, clitics, prepositions
    wordDictionary.ts    dictionary and lookup
    mascot.ts            Triglavček's stages, cosmetics and artwork
  components/    one component per screen or widget
  utils/         saved state and the companion's coaching logic
scripts/         offline build and content checker
```

### Adding or correcting content

All course content lives in `src/data/` as plain data, so fixing a sentence doesn't require touching any UI code. After an edit, run `npm run check:content` to catch broken links or wrong answer indexes, then `npm run lint`.

---

## Accuracy and contributing

The Slovene has been reviewed for grammar and consistency, but I'm a learner, not a native speaker. If you spot something unnatural or wrong, please [open an issue](https://github.com/mdotclarke/slovenscina-academy/issues) with the module or story chapter and the sentence. Corrections from native speakers and teachers are especially welcome.

A few open questions are being checked with native speakers, for example *dva dni* vs. *dva dneva*.

---

## License

- **Code** is [MIT](LICENSE): use it for anything, including your own language app.
- **Course content** in `src/data/` (lessons, stories, dialogues, exercises and artwork) is [CC BY-NC 4.0](LICENSE-CONTENT): share and adapt it freely with credit, but not for commercial use.

---

*Hvala, ker se učite slovensko. Srečno!*
