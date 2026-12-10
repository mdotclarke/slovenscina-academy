import type { CEFRTier } from '../types';
import { normText, stripDiacritics } from '../utils/storage';

export interface VerbConjugationItem {
  inf: string;
  aspectPair?: string;
  aspectType: 'irregular' | 'imperfective' | 'perfective' | 'bi-aspectual';
  en: string;
  lvl: CEFRTier;
  present: {
    sg1: string;
    sg2: string;
    sg3: string;
    du1: string;
    pl1: string;
    pl3: string;
  };
  past: string;
  future: string;
  imperative: string;
  note: string;
}

export const VERB_CONJUGATIONS: VerbConjugationItem[] = [
  {
    inf: 'biti',
    aspectType: 'irregular',
    en: 'to be',
    lvl: 'A1',
    present: {
      sg1: 'sem',
      sg2: 'si',
      sg3: 'je',
      du1: 'sva',
      pl1: 'smo',
      pl3: 'so',
    },
    past: 'bil / bila sem',
    future: 'bom · boš · bo · bova',
    imperative: 'bodi / bodita / bodite',
    note: 'Negative present fuses into one word: nisem, nisi, ni, nisva, nismo, niso.',
  },
  {
    inf: 'imeti',
    aspectType: 'imperfective',
    en: 'to have',
    lvl: 'A1',
    present: {
      sg1: 'imam',
      sg2: 'imaš',
      sg3: 'ima',
      du1: 'imava',
      pl1: 'imamo',
      pl3: 'imajo',
    },
    past: 'imel / imela sem',
    future: 'bom imel / imela',
    imperative: 'imej / imejte',
    note: 'Negated "nimam" requires the Genitive case for the object: Nimam časa (not čas).',
  },
  {
    inf: 'iti',
    aspectPair: 'oditi (go away / depart)',
    aspectType: 'imperfective',
    en: 'to go (on foot / in general)',
    lvl: 'A1',
    present: {
      sg1: 'grem',
      sg2: 'greš',
      sg3: 'gre',
      du1: 'greva',
      pl1: 'gremo',
      pl3: 'grejo / gredo',
    },
    past: 'šel / šla sem',
    future: 'bom šel / šla',
    imperative: 'pojdi / pojdita / pojdite',
    note: 'Notice the stem changes from iti (inf.) → gre- (pres.) → šel/šla (past) → pojdi (imp.)!',
  },
  {
    inf: 'delati',
    aspectPair: 'narediti (complete / make)',
    aspectType: 'imperfective',
    en: 'to work / to do',
    lvl: 'A1',
    present: {
      sg1: 'delam',
      sg2: 'delaš',
      sg3: 'dela',
      du1: 'delava',
      pl1: 'delamo',
      pl3: 'delajo',
    },
    past: 'delal / delala sem',
    future: 'bom delal / delala',
    imperative: 'delaj / delajte',
    note: 'Model -ati verb. Pair "delati" (ongoing work) with "narediti" (finished action).',
  },
  {
    inf: 'govoriti',
    aspectPair: 'povedati / reči (say once)',
    aspectType: 'imperfective',
    en: 'to speak / to talk',
    lvl: 'A1',
    present: {
      sg1: 'govorim',
      sg2: 'govoriš',
      sg3: 'govori',
      du1: 'govoriva',
      pl1: 'govorimo',
      pl3: 'govorijo',
    },
    past: 'govoril / govorila sem',
    future: 'bom govoril / govorila',
    imperative: 'govori / govorite',
    note: 'Model -iti verb. Use with language adverbs: Govorim slovensko (no capitals!).',
  },
  {
    inf: 'piti',
    aspectPair: 'spiti (finish drinking)',
    aspectType: 'imperfective',
    en: 'to drink',
    lvl: 'A1',
    present: {
      sg1: 'pijem',
      sg2: 'piješ',
      sg3: 'pije',
      du1: 'pijeva',
      pl1: 'pijemo',
      pl3: 'pijejo',
    },
    past: 'pil / pila sem',
    future: 'bom pil / pila',
    imperative: 'pij / pijte',
    note: 'Compare aspect: "Pil sem kavo" (I was drinking) vs. "Spil sem kavo" (I drank it all).',
  },
  {
    inf: 'jesti',
    aspectPair: 'pojesti (eat up completely)',
    aspectType: 'imperfective',
    en: 'to eat',
    lvl: 'A1',
    present: {
      sg1: 'jem',
      sg2: 'ješ',
      sg3: 'je',
      du1: 'jeva',
      pl1: 'jemo',
      pl3: 'jejo / jedo',
    },
    past: 'jedel / jedla sem',
    future: 'bom jedel / jedla',
    imperative: 'jej / jejte',
    note: 'The masculine past participle inserts a fill vowel ("jedel"); the other forms don\'t ("jedla", "jedlo", "jedli").',
  },
  {
    inf: 'brati',
    aspectPair: 'prebrati (read through / finish)',
    aspectType: 'imperfective',
    en: 'to read',
    lvl: 'A2',
    present: {
      sg1: 'berem',
      sg2: 'bereš',
      sg3: 'bere',
      du1: 'bereva',
      pl1: 'beremo',
      pl3: 'berejo',
    },
    past: 'bral / brala sem',
    future: 'bom bral / brala',
    imperative: 'beri / berite',
    note: 'Inserts -e- in the present stem (bere-), while past and infinitive use bra-.',
  },
  {
    inf: 'pisati',
    aspectPair: 'napisati (write down / finish)',
    aspectType: 'imperfective',
    en: 'to write',
    lvl: 'A2',
    present: {
      sg1: 'pišem',
      sg2: 'pišeš',
      sg3: 'piše',
      du1: 'piševa',
      pl1: 'pišemo',
      pl3: 'pišejo',
    },
    past: 'pisal / pisala sem',
    future: 'bom pisal / pisala',
    imperative: 'piši / pišite',
    note: 'Notice s → š palatalization in present forms ("pisati" → "pišem").',
  },
  {
    inf: 'kupovati',
    aspectPair: 'kupiti (buy once)',
    aspectType: 'imperfective',
    en: 'to shop / buy regularly',
    lvl: 'A2',
    present: {
      sg1: 'kupujem',
      sg2: 'kupuješ',
      sg3: 'kupuje',
      du1: 'kupujeva',
      pl1: 'kupujemo',
      pl3: 'kupujejo',
    },
    past: 'kupoval / kupovala sem',
    future: 'bom kupoval / kupovala',
    imperative: 'kupuj / kupujte',
    note: '-ovati infinitives shift to -uje- in present tense. "Kupiti" (perf.) means one completed purchase.',
  },
  {
    inf: 'moči',
    aspectType: 'imperfective',
    en: 'to be able to / can',
    lvl: 'B1',
    present: {
      sg1: 'morem',
      sg2: 'moreš',
      sg3: 'more',
      du1: 'moreva',
      pl1: 'moremo',
      pl3: 'morejo',
    },
    past: 'mogel / mogla sem',
    future: 'bom mogel / mogla',
    imperative: '— (use "morati" or "lahko")',
    note: 'Don’t confuse "moči" (can: morem) with "morati" (must: moram)! In everyday speech, "lahko + present" also means can.',
  },
  {
    inf: 'videti',
    aspectPair: 'zagledati (catch sight of)',
    aspectType: 'bi-aspectual',
    en: 'to see',
    lvl: 'A2',
    present: {
      sg1: 'vidim',
      sg2: 'vidiš',
      sg3: 'vidi',
      du1: 'vidiva',
      pl1: 'vidimo',
      pl3: 'vidijo',
    },
    past: 'videl / videla sem',
    future: 'bom videl / videla',
    imperative: 'poglej (from pogledati)',
    note: '"Videti" is bi-aspectual: it serves both ongoing and completed seeing depending on context.',
  },
];

export interface CliticVariant {
  label: string;
  tokens: { text: string; isClitic?: boolean; role?: string }[];
  en: string;
}

export interface CliticScenario {
  id: string;
  title: string;
  rule: string;
  variants: CliticVariant[];
}

export const CLITIC_SCENARIOS: CliticScenario[] = [
  {
    id: 'past_pronouns',
    title: 'Past Auxiliary + Pronouns (sem mu ga)',
    rule: 'Clitics ALWAYS claim Slot #2 right after the first stressed unit — regardless of whether the sentence starts with a subject, adverb, or verb.',
    variants: [
      {
        label: 'Subject first',
        tokens: [
          { text: 'Jaz', role: '1st slot' },
          { text: 'sem', isClitic: true, role: 'aux (2a)' },
          { text: 'mu', isClitic: true, role: 'dat (2b)' },
          { text: 'ga', isClitic: true, role: 'acc (2c)' },
          { text: 'včeraj dal.' },
        ],
        en: 'I gave it to him yesterday.',
      },
      {
        label: 'Time first',
        tokens: [
          { text: 'Včeraj', role: '1st slot' },
          { text: 'sem', isClitic: true, role: 'aux (2a)' },
          { text: 'mu', isClitic: true, role: 'dat (2b)' },
          { text: 'ga', isClitic: true, role: 'acc (2c)' },
          { text: 'dal.' },
        ],
        en: 'Yesterday I gave it to him. (Clitics jump forward to stay in Slot #2!)',
      },
      {
        label: 'Question word first',
        tokens: [
          { text: 'Zakaj', role: '1st slot' },
          { text: 'si', isClitic: true, role: 'aux (2a)' },
          { text: 'mu', isClitic: true, role: 'dat (2b)' },
          { text: 'ga', isClitic: true, role: 'acc (2c)' },
          { text: 'dal?' },
        ],
        en: 'Why did you give it to him?',
      },
    ],
  },
  {
    id: 'reflexive_future',
    title: 'Future + Reflexive se (se bova srečala)',
    rule: 'In the 2-word future/conditional cluster, "se" appears in the clitic chain right alongside "bom / sva / bi". Notice "je + se" reverses to "se je"!',
    variants: [
      {
        label: 'Dual future (statement)',
        tokens: [
          { text: 'Jutri', role: '1st slot' },
          { text: 'se', isClitic: true, role: 'refl.' },
          { text: 'bova', isClitic: true, role: 'fut. dual' },
          { text: 'videla v centru.' },
        ],
        en: 'Tomorrow the two of us will see each other downtown.',
      },
      {
        label: '3rd-person past (WATCH OUT: "se je")',
        tokens: [
          { text: 'Ana', role: '1st slot' },
          { text: 'se', isClitic: true, role: 'refl. BEFORE je!' },
          { text: 'je', isClitic: true, role: '3rd sg. aux' },
          { text: 'nasmejala.' },
        ],
        en: 'Ana smiled. ("je" always moves to the end after "se/pronouns", never "Ana je se".)',
      },
      {
        label: 'Conditional (bi)',
        tokens: [
          { text: 'Z veseljem', role: '1st slot' },
          { text: 'bi', isClitic: true, role: 'cond.' },
          { text: 'se', isClitic: true, role: 'refl.' },
          { text: 'naučil več.' },
        ],
        en: 'I would gladly learn more.',
      },
    ],
  },
];

export interface PrepositionCaseRow {
  caseName: string;
  slName: string;
  questions: string;
  prepositions: string;
  exampleSl: string;
  exampleEn: string;
  tip: string;
}

export const PREPOSITION_CASE_MATRIX: PrepositionCaseRow[] = [
  {
    caseName: 'Nominative',
    slName: 'Imenovalnik',
    questions: 'Kdo? Kaj?',
    prepositions: '— (no prepositions)',
    exampleSl: 'Ljubljana je lepo mesto.',
    exampleEn: 'Ljubljana is a lovely city.',
    tip: 'Always the dictionary form and sentence subject.',
  },
  {
    caseName: 'Genitive',
    slName: 'Rodilnik',
    questions: 'Koga? Česa?',
    prepositions: 'brez, iz, od, do, z/s (from/off), poleg, zaradi, blizu',
    exampleSl: 'Kava brez sladkorja. · Prihajam iz Bleda.',
    exampleEn: 'Coffee without sugar. · I am coming from Bled.',
    tip: 'Also mandatory after negation (Nimam časa) and numbers 5+ (pet evrov).',
  },
  {
    caseName: 'Dative',
    slName: 'Dajalnik',
    questions: 'Komu? Čemu?',
    prepositions: 'k / h, proti, kljub, nasproti',
    exampleSl: 'Grem k zdravniku. · Kljub dežju greva ven.',
    exampleEn: 'I’m going to the doctor. · Despite rain, we two go out.',
    tip: 'Use "h" instead of "k" before words starting with k or g (h gori, h kolegu).',
  },
  {
    caseName: 'Accusative',
    slName: 'Tožilnik',
    questions: 'Koga? Kaj?',
    prepositions: 'v, na (motion toward!), skozi, čez, po (fetch), za',
    exampleSl: 'Grem v Ljubljano. · Prosim eno kavo.',
    exampleEn: 'I am going TO Ljubljana. · One coffee, please.',
    tip: 'Animate masc. nouns borrow Genitive -a: Vidim brata (I see my brother) vs Vidim stol.',
  },
  {
    caseName: 'Locative',
    slName: 'Mestnik',
    questions: 'O kom? O čem?',
    prepositions: 'v, na (static place!), pri, o, ob, po (around/after)',
    exampleSl: 'Živim v Ljubljani. · Knjiga je na mizi.',
    exampleEn: 'I live IN Ljubljana. · The book is ON the table.',
    tip: 'NEVER used without a preposition! Contrast motion (Acc: na Bled) vs location (Loc: na Bledu).',
  },
  {
    caseName: 'Instrumental',
    slName: 'Orodnik',
    questions: 'S kom? S čim?',
    prepositions: 'z / s, pred, za, pod, nad, med (static position)',
    exampleSl: 'Kava z mlekom. · Pod Triglavom.',
    exampleEn: 'Coffee with milk. · Beneath Triglav.',
    tip: 'NEVER used without a preposition! Use "s" before voiceless consonants (p, t, k, f, h, s, š, c, č).',
  },
];

export const CEFR_CANDO_MILESTONES: Record<CEFRTier, string[]> = {
  A1: [
    'Greet locals informally (ti) and politely (vi) across morning, day, and evening',
    'Order coffee, pastries, and meals smoothly using Accusative & Instrumental endings',
    'Tell time, read timetables, and ask for basic directions around Ljubljana',
  ],
  A2: [
    'Use the signature Dual (dvojina) naturally for pairs (midva sva bila / dve kavi)',
    'Narrate yesterday’s weekend trips in the Past tense and make plans for tomorrow',
    'Navigate everyday errands at a pharmacy, post office, or grocery market',
  ],
  B1: [
    'Compare Imperfective ongoing vs. Perfective completed actions with confidence',
    'Connect opinions clearly using contrast & purpose clauses (čeprav, kljub temu, zato da)',
    'Handle workplace invitations, phone calls, and regional travel independently',
  ],
  B2: [
    'Debate civic, environmental, and digital-life topics with structured nuance',
    'Place clitic chains naturally in 2nd position inside multi-clause sentences',
    'Follow fast-paced podcasts and express hypotheticals with the conditional mood',
  ],
  C1: [
    'Read architectural essays, formal legal contracts, and cultural journalism effortlessly',
    'Distinguish spoken colloquial forms (žargon, supine) from formal written Slovene',
    'Interpret subtle idioms and rhetorical cohesion across complex discourse',
  ],
  C2: [
    'Shift smoothly across Slovenian regional dialect flavor and high literary register',
    'Capture the poetic precision of proverbs, metaphor, and cultural subtext',
    'Speak and write with near-native stylistic poise on abstract and cultural subjects',
  ],
};

export interface ImmersionResource {
  name: string;
  type: string;
  lvl: string;
  desc: string;
  url: string;
}

export const IMMERSION_RESOURCES: ImmersionResource[] = [
  {
    name: 'Fran.si (Inštitut Frana Ramovša)',
    type: 'Official Dictionary & Orthography',
    lvl: 'All Levels (A1–C2)',
    desc: 'Slovenia’s authoritative dictionary portal with declension tables, stress marks, and real corpus examples.',
    url: 'https://fran.si/',
  },
  {
    name: 'MMC RTV SLO · Enostavno',
    type: 'Simplified Slovene News',
    lvl: 'A2–B2',
    desc: 'Current Slovene news rewritten in short, clear sentences designed specifically for learners.',
    url: 'https://www.rtvslo.si/enostavno',
  },
  {
    name: 'Radio Prvi & Val 202',
    type: 'Live Public Radio',
    lvl: 'B1–C2',
    desc: 'Train your ear to natural spoken rhythm, weather reports, and cultural interviews from Slovenia.',
    url: 'https://prvi.rtvslo.si/',
  },
  {
    name: 'Slovenščina na dlani',
    type: 'University Practice Corpus',
    lvl: 'A1–C1',
    desc: 'Interactive exercises created by the Center for Slovene as a Second and Foreign Language in Ljubljana.',
    url: 'https://www.slovenscina.eu/',
  },
];

export function diagnoseSloveneMistake(attempt: string, target: string, grammarTag?: string): string {
  const rawA = normText(attempt);
  const rawT = normText(target);
  if (!rawA || rawA === rawT) return '';

  // 1. Only missing diacritics (č/š/ž)?
  if (stripDiacritics(rawA) === stripDiacritics(rawT) && rawA !== rawT) {
    return 'Almost exact! Watch the Slovene caron diacritics: č, š, or ž changes both spelling and pronunciation.';
  }

  // 2. Clitic order issue (same words, different order)
  const wordsA = rawA.split(' ').filter(Boolean);
  const wordsT = rawT.split(' ').filter(Boolean);
  if (
    wordsA.length > 2 &&
    wordsA.length === wordsT.length &&
    [...wordsA].sort().join(' ') === [...wordsT].sort().join(' ')
  ) {
    return 'You have all the right words — check word order! Short clitics (sem, si, je, se, ga, bi) must sit in Slot #2 right after the first stressed unit.';
  }

  // 3. Common ending hints
  if (grammarTag === 'accusative' || (rawT.endsWith('o') && rawA.endsWith('a'))) {
    return 'Case tip: Feminine nouns ending in -a (kava, voda, miza) shift to -o in the Accusative direct object (kavo, vodo, mizo).';
  }
  if (grammarTag === 'genitive' || /brez |nimam |ni /.test(rawT)) {
    return 'Negation / "brez" trigger: Remember that negation (nimam, ni) and "brez / iz" require the Genitive case.';
  }
  if (grammarTag === 'dual' || /\b(sva|sta|bova|dve|dva)\b/.test(rawT)) {
    return 'Dual tip: Whenever exactly two people or objects are involved, pair verbs (-va / -ta) and feminine nouns/numerals (dve + -i).';
  }
  if (grammarTag === 'locative' || /\b(v|na|pri|o)\b/.test(rawT)) {
    return 'Location tip: Static position with v / na / pri takes the Locative case (often -u for masc./neut., -i for fem.).';
  }

  // 4. Close edit distance hint
  if (Math.abs(rawA.length - rawT.length) <= 2 && rawA[0] === rawT[0]) {
    return `Close! Compare your ending carefully against "${target}" — in Slovene, final vowels mark case, gender, and number.`;
  }

  return `Check the structure of "${target}" and listen closely to the audio example below.`;
}
