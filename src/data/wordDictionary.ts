import type { CEFRTier, UserState } from '../types';
import { MODULES, STORIES } from './curriculum';
import { STORY_CHAPTERS } from './stories';

export interface WordEntry {
  en: string;
  base?: string;
  pos?: string;
}

const RAW_DICTIONARY: Record<string, WordEntry> = {
  // Common function words, pronouns, prepositions, conjunctions
  a: { en: 'but / yet', pos: 'conjunction' },
  ali: { en: 'or / (question marker)', pos: 'conjunction / particle' },
  bi: { en: 'would (conditional auxiliary)', pos: 'auxiliary' },
  bil: { en: 'was (masc. sg.)', base: 'biti', pos: 'verb (past)' },
  bila: { en: 'was (fem. sg.)', base: 'biti', pos: 'verb (past)' },
  bile: { en: 'were (fem. pl.)', base: 'biti', pos: 'verb (past)' },
  bili: { en: 'were (masc./mixed pl.)', base: 'biti', pos: 'verb (past)' },
  bilo: { en: 'was / were (neut. sg.)', base: 'biti', pos: 'verb (past)' },
  biti: { en: 'to be', pos: 'verb' },
  bo: { en: 'will be', base: 'biti', pos: 'future aux.' },
  bolj: { en: 'more', pos: 'adverb' },
  brez: { en: 'without (+ genitive)', pos: 'preposition' },
  če: { en: 'if', pos: 'conjunction' },
  da: { en: 'that / yes / in order to', pos: 'conjunction' },
  dan: { en: 'day', pos: 'noun (m.)' },
  danes: { en: 'today', pos: 'adverb' },
  do: { en: 'until / up to / to (+ genitive)', pos: 'preposition' },
  doma: { en: 'at home', pos: 'adverb' },
  domov: { en: 'homeward / home (direction)', pos: 'adverb' },
  ga: { en: 'him / it (gen./acc.)', base: 'on', pos: 'pronoun' },
  gre: { en: 'goes / is going', base: 'iti', pos: 'verb (3rd sg.)' },
  grem: { en: 'I go / I am going', base: 'iti', pos: 'verb (1st sg.)' },
  in: { en: 'and', pos: 'conjunction' },
  iz: { en: 'from / out of (+ genitive)', pos: 'preposition' },
  je: { en: 'is / has (3rd sg.)', base: 'biti', pos: 'verb' },
  ji: { en: 'to her (dative)', base: 'ona', pos: 'pronoun' },
  jih: { en: 'them (acc./gen.)', base: 'oni', pos: 'pronoun' },
  kaj: { en: 'what', pos: 'pronoun' },
  kako: { en: 'how', pos: 'adverb' },
  ker: { en: 'because', pos: 'conjunction' },
  ki: { en: 'who / which / that', pos: 'relative pronoun' },
  kljub: { en: 'despite (+ dative)', pos: 'preposition' },
  ko: { en: 'when', pos: 'conjunction' },
  kod: { en: 'where (od kod = from where)', pos: 'adverb' },
  kot: { en: 'as / like / than', pos: 'conjunction' },
  lahko: { en: 'can / easily / possible', pos: 'modal adverb' },
  le: { en: 'only / just', pos: 'particle' },
  manj: { en: 'less / fewer', pos: 'adverb' },
  med: { en: 'between / among / honey', pos: 'preposition / noun' },
  mi: { en: 'to me (dative) / we', base: 'jaz', pos: 'pronoun' },
  na: { en: 'on / onto / to', pos: 'preposition' },
  ne: { en: 'not / no', pos: 'particle' },
  ni: { en: 'is not', base: 'biti', pos: 'verb (neg.)' },
  nima: { en: 'does not have', base: 'imeti', pos: 'verb (neg.)' },
  ob: { en: 'at (time) / along / by', pos: 'preposition' },
  od: { en: 'from / of (+ genitive)', pos: 'preposition' },
  pa: { en: 'and / while / however', pos: 'conjunction' },
  po: { en: 'after / along / by', pos: 'preposition' },
  preden: { en: 'before (conjunction)', pos: 'conjunction' },
  pri: { en: 'at / near / by (+ locative)', pos: 'preposition' },
  s: { en: 'with (+ inst.) / from (+ gen.)', pos: 'preposition' },
  samo: { en: 'only / just', pos: 'adverb / particle' },
  se: { en: 'oneself (reflexive particle)', pos: 'reflexive' },
  sem: { en: 'I am / (past aux.)', base: 'biti', pos: 'verb (1st sg.)' },
  si: { en: 'to oneself / you are', pos: 'reflexive / verb' },
  skupaj: { en: 'together', pos: 'adverb' },
  smo: { en: 'we are / (past aux.)', base: 'biti', pos: 'verb (1st pl.)' },
  so: { en: 'they are / (past aux.)', base: 'biti', pos: 'verb (3rd pl.)' },
  še: { en: 'still / also / another', pos: 'adverb / particle' },
  šele: { en: 'only when / not until', pos: 'particle' },
  takrat: { en: 'then / at that time', pos: 'adverb' },
  tam: { en: 'there', pos: 'adverb' },
  tem: { en: 'that (locative: ob tem = alongside that)', base: 'ta', pos: 'pronoun' },
  temu: { en: 'that (kljub temu = despite that)', base: 'ta', pos: 'pronoun' },
  temveč: { en: 'but rather', pos: 'conjunction' },
  tisti: { en: 'that (specific)', pos: 'demonstrative' },
  tudi: { en: 'also / too', pos: 'adverb' },
  v: { en: 'in / into', pos: 'preposition' },
  včasih: { en: 'sometimes', pos: 'adverb' },
  vedno: { en: 'always', pos: 'adverb' },
  vendar: { en: 'however / yet', pos: 'conjunction' },
  vsak: { en: 'every / each', pos: 'pronoun' },
  vsako: { en: 'every (neut. / fem. acc.)', base: 'vsak', pos: 'pronoun' },
  vseh: { en: 'all (genitive/locative pl.)', base: 'ves', pos: 'pronoun' },
  z: { en: 'with (+ inst.) / from (+ gen.)', pos: 'preposition' },
  za: { en: 'for / behind', pos: 'preposition' },
  zakaj: { en: 'why', pos: 'adverb' },
  zato: { en: 'therefore / that’s why', pos: 'conjunction' },
  zelo: { en: 'very', pos: 'adverb' },
  zgolj: { en: 'solely / merely', pos: 'adverb' },

  // Reading s1: Jutro v Ljubljani
  jutro: { en: 'morning', pos: 'noun (n.)' },
  zbudim: { en: 'I wake up', base: 'zbuditi se', pos: 'verb (1st sg.)' },
  sedmih: { en: 'seven (o’clock) (locative)', base: 'sedem', pos: 'numeral' },
  najprej: { en: 'first / first of all', pos: 'adverb' },
  odprem: { en: 'I open', base: 'odpreti', pos: 'verb (1st sg.)' },
  odpre: { en: 'opens', base: 'odpreti', pos: 'verb (3rd sg.)' },
  okno: { en: 'window', pos: 'noun (n.)' },
  pripravim: { en: 'I prepare', base: 'pripraviti', pos: 'verb (1st sg.)' },
  pripravi: { en: 'prepares', base: 'pripraviti', pos: 'verb (3rd sg.)' },
  zajtrk: { en: 'breakfast', pos: 'noun (m.)' },
  najraje: { en: 'most of all / preferably', pos: 'adverb' },
  pijem: { en: 'I drink', base: 'piti', pos: 'verb (1st sg.)' },
  kavo: { en: 'coffee (accusative)', base: 'kava', pos: 'noun (f.)' },
  ovsenim: { en: 'oat (instrumental)', base: 'ovsen', pos: 'adjective' },
  mlekom: { en: 'milk (instrumental)', base: 'mleko', pos: 'noun (n.)' },
  poslušam: { en: 'I listen to', base: 'poslušati', pos: 'verb (1st sg.)' },
  posluša: { en: 'listens to', base: 'poslušati', pos: 'verb (3rd sg.)' },
  radio: { en: 'radio', pos: 'noun (m.)' },
  glasbo: { en: 'music (accusative)', base: 'glasba', pos: 'noun (f.)' },
  službi: { en: 'work / job (locative)', base: 'služba', pos: 'noun (f.)' },
  osmih: { en: 'eight (o’clock) (locative)', base: 'osem', pos: 'numeral' },
  odpravim: { en: 'I set off / head out', base: 'odpraviti se', pos: 'verb (1st sg.)' },
  peš: { en: 'on foot', pos: 'adverb' },
  avtobusne: { en: 'bus (adj., genitive)', base: 'avtobusen', pos: 'adjective' },
  postaje: { en: 'station / stop (genitive)', base: 'postaja', pos: 'noun (f.)' },
  avtobus: { en: 'bus', pos: 'noun (m.)' },
  dežuje: { en: 'it is raining', base: 'deževati', pos: 'verb (3rd sg.)' },
  vzamem: { en: 'I take', base: 'vzeti', pos: 'verb (1st sg.)' },
  vzame: { en: 'takes', base: 'vzeti', pos: 'verb (3rd sg.)' },
  dežnik: { en: 'umbrella', pos: 'noun (m.)' },
  sončna: { en: 'sun (adj., pl.)', base: 'sončen', pos: 'adjective' },
  očala: { en: 'glasses (sunglasses = sončna očala)', pos: 'noun (n. pl.)' },
  knjigo: { en: 'book (accusative)', base: 'knjiga', pos: 'noun (f.)' },
  všeč: { en: 'pleasing / liked (všeč mi je = I like)', pos: 'adverb' },
  mesto: { en: 'city / town', pos: 'noun (n.)' },
  zgodaj: { en: 'early', pos: 'adverb' },
  zjutraj: { en: 'in the morning', pos: 'adverb' },
  precej: { en: 'quite / fairly', pos: 'adverb' },
  mirno: { en: 'calm / peaceful / quietly', base: 'miren', pos: 'adj. / adv.' },
  oseba: { en: 'person', pos: 'noun (f.)' },
  naredi: { en: 'does / makes', base: 'narediti', pos: 'verb (3rd sg.)' },
  besedilo: { en: 'text / passage', pos: 'noun (n.)' },
  pravi: { en: 'says / states', base: 'praviti', pos: 'verb (3rd sg.)' },

  // Reading s2: Izlet na Bled
  soboto: { en: 'Saturday (accusative)', base: 'sobota', pos: 'noun (f.)' },
  vlakom: { en: 'train (instrumental)', base: 'vlak', pos: 'noun (m.)' },
  vlak: { en: 'train', pos: 'noun (m.)' },
  avtom: { en: 'car (instrumental)', base: 'avto', pos: 'noun (m.)' },
  avtobusom: { en: 'bus (instrumental)', base: 'avtobus', pos: 'noun (m.)' },
  odpravili: { en: 'set off (past pl.)', base: 'odpraviti se', pos: 'verb (past)' },
  odpravil: { en: 'set off', base: 'odpraviti se', pos: 'verb (past)' },
  bled: { en: 'Lake Bled (town/lake)', pos: 'proper noun' },
  prispeli: { en: 'arrived (past pl.)', base: 'prispeti', pos: 'verb (past)' },
  prišli: { en: 'came / arrived (past pl.)', base: 'priti', pos: 'verb (past)' },
  sprehodili: { en: 'walked / strolled (past pl.)', base: 'sprehoditi se', pos: 'verb (past)' },
  jezeru: { en: 'lake (locative)', base: 'jezero', pos: 'noun (n.)' },
  vreme: { en: 'weather', pos: 'noun (n.)' },
  sončno: { en: 'sunny', base: 'sončen', pos: 'adjective' },
  izposodili: { en: 'rented / borrowed (past pl.)', base: 'izposoditi si', pos: 'verb (past)' },
  čoln: { en: 'boat / rowboat', pos: 'noun (m.)' },
  odveslali: { en: 'rowed away (past pl.)', base: 'odveslati', pos: 'verb (past)' },
  otoka: { en: 'island (genitive)', base: 'otok', pos: 'noun (m.)' },
  ogledali: { en: 'looked around / visited (past pl.)', base: 'ogledati si', pos: 'verb (past)' },
  cerkev: { en: 'church', pos: 'noun (f.)' },
  pozvonili: { en: 'rang (past pl.)', base: 'pozvoniti', pos: 'verb (past)' },
  zvon: { en: 'bell', pos: 'noun (m.)' },
  želja: { en: 'wishes (genitive pl.)', base: 'želja', pos: 'noun (f.)' },
  popoldne: { en: 'in the afternoon', pos: 'adverb' },
  pojedli: { en: 'ate (past pl.)', base: 'pojesti', pos: 'verb (past)' },
  kosilo: { en: 'lunch', pos: 'noun (n.)' },
  majhni: { en: 'small (locative fem.)', base: 'majhen', pos: 'adjective' },
  gostilni: { en: 'inn / traditional restaurant (locative)', base: 'gostilna', pos: 'noun (f.)' },
  gostilna: { en: 'inn / traditional restaurant', pos: 'noun (f.)' },
  zaprta: { en: 'closed (fem.)', base: 'zaprt', pos: 'adjective' },
  zamudili: { en: 'missed / were late for (past pl.)', base: 'zamuditi', pos: 'verb (past)' },
  vrnili: { en: 'returned (past pl.)', base: 'vrniti se', pos: 'verb (past)' },
  utrujeni: { en: 'tired (pl.)', base: 'utrujen', pos: 'adjective' },
  zadovoljni: { en: 'satisfied / pleased (pl.)', base: 'zadovoljen', pos: 'adjective' },
  povezuje: { en: 'connects / links', base: 'povezovati', pos: 'verb (3rd sg.)' },
  odločitvijo: { en: 'decision (instrumental)', base: 'odločitev', pos: 'noun (f.)' },

  // Reading s3: Na tržnici
  sobotni: { en: 'Saturday (adj., locative)', base: 'soboten', pos: 'adjective' },
  tržnici: { en: 'market / farmers’ market (locative)', base: 'tržnica', pos: 'noun (f.)' },
  živahno: { en: 'lively / bustling', base: 'živahen', pos: 'adj. / adv.' },
  stojnicami: { en: 'stalls (instrumental pl.)', base: 'stojnica', pos: 'noun (f.)' },
  stojnici: { en: 'stall (locative sg.)', base: 'stojnica', pos: 'noun (f.)' },
  sprehajali: { en: 'were strolling (past pl.)', base: 'sprehajati se', pos: 'verb (past)' },
  domačini: { en: 'locals', base: 'domačin', pos: 'noun (m. pl.)' },
  domači: { en: 'homemade / local', base: 'domač', pos: 'adjective' },
  obiskovalci: { en: 'visitors', base: 'obiskovalec', pos: 'noun (m. pl.)' },
  prodajalka: { en: 'saleswoman / female vendor', pos: 'noun (f.)' },
  priporočila: { en: 'recommended (past fem.)', base: 'priporočiti', pos: 'verb (past)' },
  sveže: { en: 'fresh (acc. pl.)', base: 'svež', pos: 'adjective' },
  jagode: { en: 'strawberries', base: 'jagoda', pos: 'noun (f. pl.)' },
  posebej: { en: 'especially', pos: 'adverb' },
  sladke: { en: 'sweet (pl.)', base: 'sladek', pos: 'adjective' },
  kupil: { en: 'bought (past masc.)', base: 'kupiti', pos: 'verb (past)' },
  sir: { en: 'cheese', pos: 'noun (m.)' },
  kruh: { en: 'bread', pos: 'noun (m.)' },
  šopek: { en: 'bouquet / bunch', pos: 'noun (m.)' },
  rož: { en: 'flowers (genitive pl.)', base: 'roža', pos: 'noun (f.)' },
  sosednji: { en: 'neighbouring / next-door (locative)', base: 'sosednji', pos: 'adjective' },
  prodajali: { en: 'were selling (past pl.)', base: 'prodajati', pos: 'verb (past)' },
  prodaja: { en: 'sells / is selling', base: 'prodajati', pos: 'verb (3rd sg.)' },
  bližnjih: { en: 'nearby (genitive pl.)', base: 'bližnji', pos: 'adjective' },
  hribov: { en: 'hills (genitive pl.)', base: 'hrib', pos: 'noun (m.)' },
  odšel: { en: 'left / went away (past masc.)', base: 'oditi', pos: 'verb (past)' },
  ustavil: { en: 'stopped by (past masc.)', base: 'ustaviti se', pos: 'verb (past)' },
  prijatelju: { en: 'friend (locative)', base: 'prijatelj', pos: 'noun (m.)' },
  sezonsko: { en: 'seasonal (accusative)', base: 'sezonski', pos: 'adjective' },
  zelenjavo: { en: 'vegetables (accusative)', base: 'zelenjava', pos: 'noun (f.)' },
  zelenjavno: { en: 'vegetable (adj., acc.)', base: 'zelenjaven', pos: 'adjective' },
  juho: { en: 'soup (accusative)', base: 'juha', pos: 'noun (f.)' },
  tujine: { en: 'abroad (iz tujine = from abroad)', base: 'tujina', pos: 'noun (f.)' },
  mestne: { en: 'city / town (adj., gen.)', base: 'mesten', pos: 'adjective' },
  trgovine: { en: 'shop / store (genitive)', base: 'trgovina', pos: 'noun (f.)' },
  omenja: { en: 'mentions', base: 'omenjati', pos: 'verb (3rd sg.)' },

  // Reading s4: Delo od doma
  delo: { en: 'work', pos: 'noun (n.)' },
  dela: { en: 'works / does', base: 'delati', pos: 'verb (3rd sg.)' },
  delajo: { en: 'work (3rd pl.)', base: 'delati', pos: 'verb (3rd pl.)' },
  omogoča: { en: 'enables / allows', base: 'omogočati', pos: 'verb (3rd sg.)' },
  večjo: { en: 'greater / larger (accusative)', base: 'večji', pos: 'adjective' },
  prilagodljivost: { en: 'flexibility', pos: 'noun (f.)' },
  zahteva: { en: 'requires / demands', base: 'zahtevati', pos: 'verb (3rd sg.)' },
  dobro: { en: 'good (accusative)', base: 'dober', pos: 'adjective' },
  organizacijo: { en: 'organisation (accusative)', base: 'organizacija', pos: 'noun (f.)' },
  maja: { en: 'Maja (first name)', pos: 'proper noun' },
  maji: { en: 'to Maja (dative)', base: 'Maja', pos: 'proper noun' },
  seznam: { en: 'list', pos: 'noun (m.)' },
  nalog: { en: 'tasks (genitive pl.)', base: 'naloga', pos: 'noun (f.)' },
  določi: { en: 'sets / determines', base: 'določiti', pos: 'verb (3rd sg.)' },
  čas: { en: 'time', pos: 'noun (m.)' },
  odmore: { en: 'breaks (accusative pl.)', base: 'odmor', pos: 'noun (m.)' },
  poti: { en: 'commute / path / way (genitive)', base: 'pot', pos: 'noun (f.)' },
  pisarno: { en: 'office (accusative)', base: 'pisarna', pos: 'noun (f.)' },
  začne: { en: 'begins / starts', base: 'začeti', pos: 'verb (3rd sg.)' },
  manjka: { en: 'is missing / lacks', base: 'manjkati', pos: 'verb (3rd sg.)' },
  osebni: { en: 'personal / in-person', base: 'oseben', pos: 'adjective' },
  stik: { en: 'contact / touch', pos: 'noun (m.)' },
  sodelavci: { en: 'colleagues (instrumental pl.)', base: 'sodelavec', pos: 'noun (m.)' },
  ekipa: { en: 'team', pos: 'noun (f.)' },
  sredah: { en: 'Wednesdays (ob sredah = on Wednesdays)', base: 'sreda', pos: 'noun (f.)' },
  sestane: { en: 'meets (3rd sg.)', base: 'sestati se', pos: 'verb' },
  sestanek: { en: 'meeting', pos: 'noun (m.)' },
  sestankov: { en: 'meetings (genitive pl.)', base: 'sestanek', pos: 'noun (m.)' },
  živo: { en: 'live / in person (v živo)', base: 'živ', pos: 'adverbial phrase' },
  petkih: { en: 'Fridays (ob petkih = on Fridays)', base: 'petek', pos: 'noun (m.)' },
  pregleda: { en: 'reviews / checks', base: 'pregledati', pos: 'verb (3rd sg.)' },
  opravljeno: { en: 'completed / accomplished', base: 'opravljen', pos: 'adjective' },
  načrte: { en: 'plans (accusative pl.)', base: 'načrt', pos: 'noun (m.)' },
  naslednji: { en: 'next / following', pos: 'adjective' },
  teden: { en: 'week', pos: 'noun (m.)' },
  spletnih: { en: 'online (genitive pl.)', base: 'spleten', pos: 'adjective' },
  več: { en: 'more', pos: 'adverb / quantifier' },
  pomaga: { en: 'helps', base: 'pomagati', pos: 'verb (3rd sg.)' },
  ohranjati: { en: 'to maintain / preserve', pos: 'verb' },
  imeli: { en: 'had / would have (pl.)', base: 'imeti', pos: 'verb (past)' },

  // Reading s5: Mesto in trajnost
  trajnostni: { en: 'sustainable', pos: 'adjective' },
  razvoj: { en: 'development', pos: 'noun (m.)' },
  mest: { en: 'of cities (genitive pl.)', base: 'mesto', pos: 'noun (n.)' },
  odvisen: { en: 'dependent', pos: 'adjective' },
  novih: { en: 'new (genitive pl.)', base: 'nov', pos: 'adjective' },
  tehnologij: { en: 'technologies (genitive pl.)', base: 'tehnologija', pos: 'noun (f.)' },
  sodelovanja: { en: 'cooperation / participation (genitive)', base: 'sodelovanje', pos: 'noun (n.)' },
  sodelovanje: { en: 'cooperation / collaboration', pos: 'noun (n.)' },
  prebivalcev: { en: 'residents (genitive pl.)', base: 'prebivalec', pos: 'noun (m.)' },
  občina: { en: 'municipality / city council', pos: 'noun (f.)' },
  uredi: { en: 'arranges / builds / sets up', base: 'urediti', pos: 'verb (3rd sg.)' },
  varne: { en: 'safe (accusative pl.)', base: 'varen', pos: 'adjective' },
  kolesarske: { en: 'cycling / bike (adj., pl.)', base: 'kolesarski', pos: 'adjective' },
  izboljša: { en: 'improves', base: 'izboljšati', pos: 'verb (3rd sg.)' },
  javni: { en: 'public', base: 'javen', pos: 'adjective' },
  javnih: { en: 'public (genitive pl.)', base: 'javen', pos: 'adjective' },
  prevoz: { en: 'transport / transit', pos: 'noun (m.)' },
  spremembe: { en: 'changes', base: 'sprememba', pos: 'noun (f. pl.)' },
  zaživijo: { en: 'come to life / take root', base: 'zaživeti', pos: 'verb (3rd pl.)' },
  ljudje: { en: 'people', pos: 'noun (m. pl.)' },
  sprejmejo: { en: 'accept / adopt', base: 'sprejeti', pos: 'verb (3rd pl.)' },
  del: { en: 'part', pos: 'noun (m.)' },
  vsakdanjega: { en: 'everyday (genitive)', base: 'vsakdanji', pos: 'adjective' },
  življenja: { en: 'life (genitive)', base: 'življenje', pos: 'noun (n.)' },
  nekaterih: { en: 'some (locative pl.)', base: 'nekateri', pos: 'pronoun' },
  soseskah: { en: 'neighbourhoods (locative pl.)', base: 'soseska', pos: 'noun (f.)' },
  ustanovili: { en: 'founded / established (past pl.)', base: 'ustanoviti', pos: 'verb (past)' },
  skupnostne: { en: 'community (adj., acc. pl.)', base: 'skupnosten', pos: 'adjective' },
  vrtove: { en: 'gardens (accusative pl.)', base: 'vrt', pos: 'noun (m.)' },
  knjižnice: { en: 'libraries (accusative pl.)', base: 'knjižnica', pos: 'noun (f.)' },
  reči: { en: 'things (genitive pl.: knjižnice reči = library of things)', base: 'reč', pos: 'noun (f.)' },
  lokalne: { en: 'local (accusative pl.)', base: 'lokalen', pos: 'adjective' },
  lokalni: { en: 'local (nominative pl.)', base: 'lokalen', pos: 'adjective' },
  pobude: { en: 'initiatives', base: 'pobuda', pos: 'noun (f. pl.)' },
  odpadkov: { en: 'waste / rubbish (genitive pl.)', base: 'odpadek', pos: 'noun (m.)' },
  takšni: { en: 'such / this kind of', base: 'takšen', pos: 'pronoun' },
  projekti: { en: 'projects', base: 'projekt', pos: 'noun (m. pl.)' },
  rešujejo: { en: 'solve (3rd pl.)', base: 'reševati', pos: 'verb' },
  okoljskih: { en: 'environmental (genitive pl.)', base: 'okoljski', pos: 'adjective' },
  izzivov: { en: 'challenges (genitive pl.)', base: 'izziv', pos: 'noun (m.)' },
  krepijo: { en: 'strengthen (3rd pl.)', base: 'krepiti', pos: 'verb' },
  okrepijo: { en: 'strengthen / reinforce', base: 'okrepiti', pos: 'verb (3rd pl.)' },
  zaupanje: { en: 'trust', pos: 'noun (n.)' },
  občutek: { en: 'feeling / sense', pos: 'noun (m.)' },
  skupne: { en: 'shared / common (genitive)', base: 'skupen', pos: 'adjective' },
  skupno: { en: 'shared / joint (accusative)', base: 'skupen', pos: 'adjective' },
  odgovornosti: { en: 'responsibility (genitive)', base: 'odgovornost', pos: 'noun (f.)' },
  odgovornost: { en: 'responsibility', pos: 'noun (f.)' },
  poleg: { en: 'besides / in addition to (+ genitive)', pos: 'preposition' },
  tehnologije: { en: 'technology (genitive)', base: 'tehnologija', pos: 'noun (f.)' },
  pomembno: { en: 'important', base: 'pomemben', pos: 'adjective' },
  parkirišč: { en: 'parking spaces (genitive pl.)', base: 'parkirišče', pos: 'noun (n.)' },
  površin: { en: 'areas / spaces (genitive pl.)', base: 'površina', pos: 'noun (f.)' },
  poudari: { en: 'emphasizes / highlights', base: 'poudariti', pos: 'verb (3rd sg.)' },
  prometne: { en: 'traffic (adj., acc. pl.)', base: 'prometen', pos: 'adjective' },
  zastoje: { en: 'traffic jams / congestion (acc. pl.)', base: 'zastoj', pos: 'noun (m.)' },
  porabo: { en: 'consumption (accusative)', base: 'poraba', pos: 'noun (f.)' },
  energije: { en: 'energy (genitive)', base: 'energija', pos: 'noun (f.)' },
  zaključek: { en: 'conclusion', pos: 'noun (m.)' },
  izpostavi: { en: 'highlights / brings up', base: 'izpostaviti', pos: 'verb (3rd sg.)' },

  // Beginner A1–A2 Readings (s0a, s0b, s1, s2a, s2b)
  živjo: { en: 'hi / hello (informal)', pos: 'interjection' },
  jaz: { en: 'I', pos: 'pronoun' },
  luka: { en: 'Luka (male name)', pos: 'proper noun' },
  ljubljane: { en: 'Ljubljana (genitive)', base: 'Ljubljana', pos: 'proper noun' },
  imam: { en: 'I have', base: 'imeti', pos: 'verb (1st sg.)' },
  majhnega: { en: 'small (masc. acc./gen.)', base: 'majhen', pos: 'adjective' },
  belega: { en: 'white (masc. acc./gen.)', base: 'bel', pos: 'adjective' },
  mačka: { en: 'cat (accusative)', base: 'maček', pos: 'noun (m.)' },
  maček: { en: 'cat (masc.)', pos: 'noun (m.)' },
  njegovo: { en: 'his (neuter)', base: 'njegov', pos: 'possessive' },
  ime: { en: 'name', pos: 'noun (n.)' },
  bel: { en: 'white', pos: 'adjective' },
  rad: { en: 'gladly / like to (masc.)', pos: 'adverb / adj.' },
  topel: { en: 'warm', pos: 'adjective' },
  čaj: { en: 'tea', pos: 'noun (m.)' },
  berem: { en: 'I read', base: 'brati', pos: 'verb (1st sg.)' },
  kratko: { en: 'short (fem. acc.)', base: 'kratek', pos: 'adjective' },
  dober: { en: 'good', pos: 'adjective' },
  ta: { en: 'this', pos: 'demonstrative' },
  miza: { en: 'table', pos: 'noun (f.)' },
  prosta: { en: 'free / available (fem.)', base: 'prost', pos: 'adjective' },
  izvolite: { en: 'here you go / please (formal)', pos: 'polite phrase' },
  želite: { en: 'would you like / wish', base: 'želeti', pos: 'verb (2nd pl.)' },
  eno: { en: 'one (fem. acc.)', base: 'en', pos: 'numeral' },
  en: { en: 'one (masc.)', pos: 'numeral' },
  svež: { en: 'fresh', pos: 'adjective' },
  rogljiček: { en: 'croissant', pos: 'noun (m.)' },
  prosim: { en: 'please / you’re welcome', pos: 'polite phrase' },
  prijateljica: { en: 'female friend', pos: 'noun (f.)' },
  zeleni: { en: 'green (masc. def.)', base: 'zelen', pos: 'adjective' },
  dobra: { en: 'good (fem.)', base: 'dober', pos: 'adjective' },
  račun: { en: 'bill / receipt', pos: 'noun (m.)' },
  pet: { en: 'five', pos: 'numeral' },
  evrov: { en: 'euros (genitive pl.)', base: 'evro', pos: 'noun (m.)' },
  hvala: { en: 'thank you', pos: 'noun / interjection' },
  lepa: { en: 'lovely / very much (hvala lepa)', base: 'lep', pos: 'adjective' },
  nasvidenje: { en: 'goodbye', pos: 'interjection' },
  vstanem: { en: 'I get up', base: 'vstati', pos: 'verb (1st sg.)' },
  preprost: { en: 'simple', pos: 'adjective' },
  avtobusno: { en: 'bus (adj., acc.)', base: 'avtobusen', pos: 'adjective' },
  postajo: { en: 'station / stop (acc.)', base: 'postaja', pos: 'noun (f.)' },
  zunaj: { en: 'outside', pos: 'adverb' },
  moder: { en: 'blue / deep blue', pos: 'adjective' },
  tiho: { en: 'quiet / silently', base: 'tih', pos: 'adj. / adv.' },
  jutri: { en: 'tomorrow', pos: 'adverb' },
  nedelja: { en: 'Sunday', pos: 'noun (f.)' },
  končno: { en: 'finally', pos: 'adverb' },
  prost: { en: 'free / off-duty', pos: 'adjective' },
  vremenska: { en: 'weather (adj., fem.)', base: 'vremenski', pos: 'adjective' },
  napoved: { en: 'forecast', pos: 'noun (f.)' },
  obljublja: { en: 'promises', base: 'obljubljati', pos: 'verb (3rd sg.)' },
  toplo: { en: 'warm (neuter)', base: 'topel', pos: 'adjective' },
  sonce: { en: 'sun / sunshine', pos: 'noun (n.)' },
  vetra: { en: 'wind (genitive)', base: 'veter', pos: 'noun (m.)' },
  počasi: { en: 'slowly', pos: 'adverb' },
  zajtrkovali: { en: 'have breakfast (l-participle pl.)', base: 'zajtrkovati', pos: 'verb' },
  vrtu: { en: 'garden (locative)', base: 'vrt', pos: 'noun (m.)' },
  nato: { en: 'then / afterwards', pos: 'adverb' },
  obiskali: { en: 'visit / visited (l-participle pl.)', base: 'obiskati', pos: 'verb' },
  babico: { en: 'grandmother (acc.)', base: 'babica', pos: 'noun (f.)' },
  praznuje: { en: 'celebrates', base: 'praznovati', pos: 'verb (3rd sg.)' },
  rojstni: { en: 'birth (rojstni dan = birthday)', pos: 'adjective' },
  dolg: { en: 'long', pos: 'adjective' },
  sprehod: { en: 'walk / stroll', pos: 'noun (m.)' },
  reki: { en: 'river (locative)', base: 'reka', pos: 'noun (f.)' },
  sladoled: { en: 'ice cream', pos: 'noun (m.)' },
  gospa: { en: 'madam / Mrs.', pos: 'noun (f.)' },
  že: { en: 'already / for (+ duration)', pos: 'adverb' },
  dva: { en: 'two (masc.)', pos: 'numeral' },
  dni: { en: 'days (dual/gen. pl.)', base: 'dan', pos: 'noun (m.)' },
  me: { en: 'me (accusative)', base: 'jaz', pos: 'pronoun' },
  močno: { en: 'strongly / badly', base: 'močen', pos: 'adverb' },
  boli: { en: 'hurts / aches', base: 'boleti', pos: 'verb (3rd sg.)' },
  grlo: { en: 'throat', pos: 'noun (n.)' },
  malo: { en: 'a little', pos: 'adverb' },
  kašljam: { en: 'I cough / am coughing', base: 'kašljati', pos: 'verb (1st sg.)' },
  nimam: { en: 'I do not have', base: 'imeti', pos: 'verb (neg.)' },
  vročine: { en: 'fever (genitive)', base: 'vročina', pos: 'noun (f.)' },
  imate: { en: 'you have (pl./formal)', base: 'imeti', pos: 'verb (2nd pl.)' },
  kakšen: { en: 'some / any / what kind of', pos: 'pronoun' },
  sirup: { en: 'syrup', pos: 'noun (m.)' },
  pastile: { en: 'lozenges', base: 'pastila', pos: 'noun (f. pl.)' },
  recepta: { en: 'prescription (genitive)', base: 'recept', pos: 'noun (m.)' },
  farmacevtka: { en: 'pharmacist (female)', pos: 'noun (f.)' },
  priporoči: { en: 'recommends', base: 'priporočiti', pos: 'verb (3rd sg.)' },
  zeliščne: { en: 'herbal (acc. pl.)', base: 'zeliščen', pos: 'adjective' },
  reče: { en: 'says', base: 'reči', pos: 'verb (3rd sg.)' },
  vzemite: { en: 'take (imperative pl./formal)', base: 'vzeti', pos: 'verb' },
  pastilo: { en: 'lozenge (acc.)', base: 'pastila', pos: 'noun (f.)' },
  vsake: { en: 'every (acc. pl.)', base: 'vsak', pos: 'pronoun' },
  štiri: { en: 'four', pos: 'numeral' },
  ure: { en: 'hours (pl.)', base: 'ura', pos: 'noun (f.)' },
  ter: { en: 'and / as well as', pos: 'conjunction' },
  popijte: { en: 'drink up (imperative)', base: 'popiti', pos: 'verb' },
  veliko: { en: 'a lot of / plenty of (+ gen.)', pos: 'quantifier' },
  toplega: { en: 'warm (masc. gen.)', base: 'topel', pos: 'adjective' },
  čaja: { en: 'tea (genitive)', base: 'čaj', pos: 'noun (m.)' },
  medom: { en: 'honey (instrumental)', base: 'med', pos: 'noun (m.)' },
  bolje: { en: 'better', pos: 'adverb' },
  torka: { en: 'Tuesday (genitive)', base: 'torek', pos: 'noun (m.)' },
  obiščite: { en: 'visit (imperative)', base: 'obiskati', pos: 'verb' },
  zdravnika: { en: 'doctor (accusative)', base: 'zdravnik', pos: 'noun (m.)' },

  // Upper Readings (s4b, s5b, s6, s7)
  planinske: { en: 'alpine / mountain (adj.)', base: 'planinski', pos: 'adjective' },
  koče: { en: 'mountain hut (genitive)', base: 'koča', pos: 'noun (f.)' },
  triglavom: { en: 'Mount Triglav (instrumental)', base: 'Triglav', pos: 'proper noun' },
  dolino: { en: 'valley (instrumental)', base: 'dolina', pos: 'noun (f.)' },
  dvignila: { en: 'rose / lifted (past fem.)', base: 'dvigniti se', pos: 'verb (past)' },
  gosta: { en: 'dense / thick (fem.)', base: 'gost', pos: 'adjective' },
  megla: { en: 'mist / fog', pos: 'noun (f.)' },
  žarki: { en: 'rays / sunbeams', base: 'žarek', pos: 'noun (m. pl.)' },
  osvetlili: { en: 'lit up / illuminated (past pl.)', base: 'osvetliti', pos: 'verb (past)' },
  kamnite: { en: 'rocky / stone (acc. pl.)', base: 'kamnit', pos: 'adjective' },
  vrhove: { en: 'peaks / summits (acc. pl.)', base: 'vrh', pos: 'noun (m.)' },
  pričakali: { en: 'welcomed / waited for (past pl.)', base: 'pričakati', pos: 'verb (past)' },
  dišečim: { en: 'fragrant (instrumental)', base: 'dišeč', pos: 'adjective' },
  joto: { en: 'jota (traditional bean-sauerkraut stew)', base: 'jota', pos: 'noun (f.)' },
  gorah: { en: 'mountains (locative pl.)', base: 'gora', pos: 'noun (f.)' },
  pravilo: { en: 'rule', pos: 'noun (n.)' },
  planinci: { en: 'hikers / mountaineers', base: 'planinec', pos: 'noun (m. pl.)' },
  pozdravijo: { en: 'greet (3rd pl.)', base: 'pozdraviti', pos: 'verb' },
  nihče: { en: 'nobody', pos: 'pronoun' },
  osamljenega: { en: 'lonely (genitive)', base: 'osamljen', pos: 'adjective' },
  opaža: { en: 'is observed / noticed', base: 'opažati', pos: 'verb' },
  dosegljivost: { en: 'availability / reachability', pos: 'noun (f.)' },
  izčrpava: { en: 'exhausts / drains', base: 'izčrpavati', pos: 'verb' },
  pozornost: { en: 'attention', pos: 'noun (f.)' },
  briše: { en: 'erases / blurs', base: 'brisati', pos: 'verb' },
  mejo: { en: 'boundary (accusative)', base: 'meja', pos: 'noun (f.)' },
  odklop: { en: 'unplugging / detox', pos: 'noun (m.)' },
  čeprav: { en: 'although / even though', pos: 'conjunction' },
  nemir: { en: 'restlessness / unease', pos: 'noun (m.)' },
  obvestil: { en: 'notifications (genitive pl.)', base: 'obvestilo', pos: 'noun (n.)' },
  zbranost: { en: 'focus / concentration', pos: 'noun (f.)' },
  pristen: { en: 'genuine / authentic', pos: 'adjective' },
  zasnova: { en: 'design / conception', pos: 'noun (f.)' },
  tog: { en: 'rigid / stiff', pos: 'adjective' },
  marveč: { en: 'but rather (elevated)', pos: 'conjunction' },
  obrežja: { en: 'riverbanks (acc. pl.)', base: 'obrežje', pos: 'noun (n.)' },
  mostove: { en: 'bridges (acc. pl.)', base: 'most', pos: 'noun (m.)' },
  sprehajališče: { en: 'promenade / walkway', pos: 'noun (n.)' },
  dvojina: { en: 'dual grammatical number', pos: 'noun (f.)' },
  bližine: { en: 'closeness / intimacy (genitive)', base: 'bližina', pos: 'noun (f.)' },
  ostajava: { en: 'the two of us remain', base: 'ostajati', pos: 'verb (1st dual)' },
  midva: { en: 'the two of us (dual pronoun)', pos: 'pronoun (dual)' },
  trdoživosti: { en: 'resilience (genitive)', base: 'trdoživost', pos: 'noun (f.)' },
  dvoje: { en: 'two / in pairs (v dvoje = for two)', pos: 'numeral' },
  // Complete Reading Studio vocabulary coverage (A1–C2)
  bine: { en: 'Bine (Slovene masculine name)', pos: 'proper noun' },
  ana: { en: 'Ana (Slovene feminine name)', pos: 'proper noun' },
  pije: { en: 'drinks / is drinking (3rd sg.)', base: 'piti', pos: 'verb (3rd sg.)' },
  dopoldne: { en: 'in the morning / before noon', pos: 'adverb / noun (n.)' },
  opravkov: { en: 'errands / tasks (genitive pl.)', base: 'opravek', pos: 'noun (m.)' },
  kjer: { en: 'where (relative)', pos: 'conjunction' },
  dunaj: { en: 'Vienna', pos: 'proper noun (m.)' },
  zavijem: { en: 'I turn / I drop into (1st sg.)', base: 'zaviti', pos: 'verb (1st sg.)' },
  cvetličnega: { en: 'blossom / floral (masc./neut. genitive)', base: 'cvetličen', pos: 'adjective' },
  koncu: { en: 'end (locative/dative sg.: na koncu = finally)', base: 'konec', pos: 'noun (m.)' },
  plačam: { en: 'I pay (1st sg.)', base: 'plačati', pos: 'verb (1st sg.)' },
  vrnem: { en: 'I return (1st sg.)', base: 'vrniti', pos: 'verb (1st sg.)' },
  vsi: { en: 'everyone / all (masc. pl.)', base: 'ves', pos: 'pronoun' },
  dopoldanskem: { en: 'morning / pre-noon (locative)', base: 'dopoldanski', pos: 'adjective' },
  škofji: { en: 'Škofja (in Škofja Loka, locative)', base: 'Škofja Loka', pos: 'proper noun' },
  loki: { en: 'Loka (in Škofja Loka, locative)', base: 'Škofja Loka', pos: 'proper noun' },
  poiskali: { en: 'looked for / sought out (masc. pl. past)', base: 'poiskati', pos: 'verb (past)' },
  prijetno: { en: 'pleasant / cosy (fem. acc. / neut.)', base: 'prijeten', pos: 'adjective' },
  natakar: { en: 'waiter', pos: 'noun (m.)' },
  nam: { en: 'to us (dative pl.)', base: 'mi', pos: 'pronoun' },
  postregel: { en: 'served (masc. sg. past)', base: 'postreči', pos: 'verb (past)' },
  vročo: { en: 'hot (fem. accusative/instrumental)', base: 'vroč', pos: 'adjective' },
  ajdovimi: { en: 'buckwheat (instrumental pl.)', base: 'ajdov', pos: 'adjective' },
  žganci: { en: 'žganci (traditional cooked grain mush, instr. pl.)', base: 'žganec', pos: 'noun (m. pl.)' },
  nežno: { en: 'delicate / mild (fem. instr.)', base: 'nežen', pos: 'adjective' },
  omako: { en: 'sauce (instrumental/accusative)', base: 'omaka', pos: 'noun (f.)' },
  razdelili: { en: 'shared / divided (masc. pl. past)', base: 'razdeliti', pos: 'verb (past)' },
  jabolčnega: { en: 'apple (masc. genitive adj.)', base: 'jabolčen', pos: 'adjective' },
  soka: { en: 'juice (genitive sg.)', base: 'sok', pos: 'noun (m.)' },
  pod: { en: 'below / under (+ inst. / acc.)', pos: 'preposition' },
  nad: { en: 'above / over (+ inst. / acc.)', pos: 'preposition' },
  kmalu: { en: 'soon', pos: 'adverb' },
  nas: { en: 'us (accusative/genitive pl.)', base: 'mi', pos: 'pronoun' },
  zeliščnim: { en: 'herbal (masc. instrumental)', base: 'zeliščen', pos: 'adjective' },
  velja: { en: 'applies / holds true / is valid', base: 'veljati', pos: 'verb (3rd sg.)' },
  počuti: { en: 'feels (3rd sg.)', base: 'počutiti se', pos: 'verb (3rd sg.)' },
  digitalna: { en: 'digital (fem. nom.)', base: 'digitalen', pos: 'adjective' },
  naše: { en: 'our (fem. gen. / neut.)', base: 'naš', pos: 'possessive pronoun' },
  postopoma: { en: 'gradually / step by step', pos: 'adverb' },
  počitkom: { en: 'rest (instrumental sg.)', base: 'počitek', pos: 'noun (m.)' },
  koncih: { en: 'ends / weekends (ob koncih tedna, loc. pl.)', base: 'konec', pos: 'noun (m.)' },
  tedna: { en: 'week (genitive sg.)', base: 'teden', pos: 'noun (m.)' },
  zavestno: { en: 'consciously / deliberately', base: 'zavesten', pos: 'adverb' },
  privošči: { en: 'treats oneself / indulges in (3rd sg.)', base: 'privoščiti si', pos: 'verb (3rd sg.)' },
  digitalni: { en: 'digital (masc. sg.)', base: 'digitalen', pos: 'adjective' },
  sprva: { en: 'at first / initially', pos: 'adverb' },
  nastopi: { en: 'sets in / begins / performs', base: 'nastopiti', pos: 'verb (3rd sg.)' },
  rahel: { en: 'mild / light / slight', pos: 'adjective' },
  zaradi: { en: 'because of / due to (+ genitive)', pos: 'preposition' },
  tišine: { en: 'silence (genitive sg.)', base: 'tišina', pos: 'noun (f.)' },
  nekaj: { en: 'some / a few (+ genitive)', pos: 'pronoun / quantifier' },
  urah: { en: 'hours (locative pl.)', base: 'ura', pos: 'noun (f.)' },
  vrneta: { en: 'the two of them return (3rd dual)', base: 'vrniti se', pos: 'verb (3rd dual)' },
  globlja: { en: 'deeper (fem. comparative)', base: 'globok', pos: 'adjective' },
  ljudmi: { en: 'people (instrumental pl.)', base: 'človek / ljudje', pos: 'noun (m. pl.)' },
  neposredni: { en: 'direct / immediate (locative)', base: 'neposreden', pos: 'adjective' },
  plečnikove: { en: 'Plečnik’s (fem. genitive)', base: 'Plečnikov', pos: 'possessive adj.' },
  preteklosti: { en: 'the past (genitive/locative)', base: 'preteklost', pos: 'noun (f.)' },
  vsakdanjih: { en: 'everyday (genitive/locative pl.)', base: 'vsakdanji', pos: 'adjective' },
  mojster: { en: 'master (craftsman / architect)', pos: 'noun (m.)' },
  preuredil: { en: 'redesigned / rearranged (masc. past)', base: 'preurediti', pos: 'verb (past)' },
  posameznih: { en: 'individual (genitive pl.)', base: 'posamezen', pos: 'adjective' },
  stavb: { en: 'buildings (genitive pl.)', base: 'stavba', pos: 'noun (f.)' },
  ljubljanice: { en: 'of the Ljubljanica river (genitive)', base: 'Ljubljanica', pos: 'proper noun (f.)' },
  trge: { en: 'squares (accusative pl.)', base: 'trg', pos: 'noun (m.)' },
  povezal: { en: 'connected / linked (masc. past)', base: 'povezati', pos: 'verb (past)' },
  prepleta: { en: 'interplay / interweaving (genitive sg.)', base: 'preplet', pos: 'noun (m.)' },
  klasičnih: { en: 'classical (genitive pl.)', base: 'klasičen', pos: 'adjective' },
  motivov: { en: 'motifs (genitive pl.)', base: 'motiv', pos: 'noun (m.)' },
  kamna: { en: 'stone (genitive sg.)', base: 'kamen', pos: 'noun (m.)' },
  človeškega: { en: 'human (neut. genitive)', base: 'človeški', pos: 'adjective' },
  merila: { en: 'scale / measure (genitive sg.)', base: 'merilo', pos: 'noun (n.)' },
  ostaja: { en: 'remains (3rd sg.)', base: 'ostajati', pos: 'verb (3rd sg.)' },
  hkrati: { en: 'at the same time / simultaneously', pos: 'adverb' },
  slovesno: { en: 'solemn / ceremonial (neut.)', base: 'slovesen', pos: 'adjective' },
  presenetljivo: { en: 'surprisingly', base: 'presenetljiv', pos: 'adverb' },
  intimno: { en: 'intimate (neut.)', base: 'intimen', pos: 'adjective' },
  krhko: { en: 'fragile (neut. accusative)', base: 'krhek', pos: 'adjective' },
  kranjska: { en: 'Carniolan (fem. sg.)', base: 'kranjski', pos: 'adjective' },
  čebela: { en: 'honeybee', pos: 'noun (f.)' },
  čebelarji: { en: 'beekeepers (nom. pl.)', base: 'čebelar', pos: 'noun (m.)' },
  skrbno: { en: 'carefully / attentively', base: 'skrben', pos: 'adverb' },
  negujejo: { en: 'tend / care for (3rd pl.)', base: 'negovati', pos: 'verb (3rd pl.)' },
  stoletja: { en: 'centuries (accusative pl.)', base: 'stoletje', pos: 'noun (n.)' },
  opravi: { en: 'performs / carries out (3rd sg.)', base: 'opraviti', pos: 'verb (3rd sg.)' },
  neprecenljivo: { en: 'invaluable (neut. acc.)', base: 'neprecenljiv', pos: 'adjective' },
  opraševalno: { en: 'pollinating / pollination (neut. acc.)', base: 'opraševalen', pos: 'adjective' },
  sadovnjakov: { en: 'orchards (genitive pl.)', base: 'sadovnjak', pos: 'noun (m.)' },
  planin: { en: 'mountain pastures (genitive pl.)', base: 'planina', pos: 'noun (f.)' },
  podpremo: { en: 'we support (1st pl.)', base: 'podpreti', pos: 'verb (1st pl.)' },
  kmetijstvo: { en: 'agriculture', pos: 'noun (n.)' },
  travnike: { en: 'meadows (accusative pl.)', base: 'travnik', pos: 'noun (m.)' },
  nepotrebnih: { en: 'unnecessary (genitive pl.)', base: 'nepotreben', pos: 'adjective' },
  posegov: { en: 'interventions / intrusions (genitive pl.)', base: 'poseg', pos: 'noun (m.)' },
  varujemo: { en: 'we protect / safeguard (1st pl.)', base: 'varovati', pos: 'verb (1st pl.)' },
  čistost: { en: 'purity / cleanliness', pos: 'noun (f.)' },
  rodovitnost: { en: 'fertility / fecundity', pos: 'noun (f.)' },
  prihodnjih: { en: 'future (genitive pl.)', base: 'prihodnji', pos: 'adjective' },
  let: { en: 'years (genitive pl.)', base: 'leto', pos: 'noun (n.)' },
  govorca: { en: 'speaker (acc./gen. sg.)', base: 'govorec', pos: 'noun (m.)' },
  eksotična: { en: 'exotic (fem. sg.)', base: 'eksotičen', pos: 'adjective' },
  kategorija: { en: 'category', pos: 'noun (f.)' },
  tih: { en: 'quiet / silent (masc. sg.)', pos: 'adjective' },
  skoraj: { en: 'almost / nearly', pos: 'adverb' },
  neopazen: { en: 'imperceptible / unnoticeable', pos: 'adjective' },
  okvir: { en: 'framework / frame', pos: 'noun (m.)' },
  doživljanje: { en: 'experiencing / perception', pos: 'verbal noun (n.)' },
  kadar: { en: 'whenever / when', pos: 'conjunction' },
  šla: { en: 'went (dual masc./mixed past)', base: 'iti', pos: 'verb (past dual)' },
  najina: { en: 'our (belonging to two of us, fem.)', base: 'najin', pos: 'possessive dual' },
  pot: { en: 'path / way / journey', pos: 'noun (f.)' },
  jezik: { en: 'language / tongue', pos: 'noun (m.)' },
  pred: { en: 'before / in front of (+ inst. / acc.)', pos: 'preposition' },
  kakršno: { en: 'whatever / any kind of (fem. inst.)', base: 'kakršen koli', pos: 'pronoun' },
  koli: { en: '-ever (kakršen koli = any whatever)', pos: 'particle' },
  čustveno: { en: 'emotional (fem. inst.)', base: 'čustven', pos: 'adjective' },
  izpovedjo: { en: 'confession / avowal (instrumental)', base: 'izpoved', pos: 'noun (f.)' },
  vzpostavi: { en: 'establishes (3rd sg.)', base: 'vzpostaviti', pos: 'verb (3rd sg.)' },
  dveh: { en: 'two (genitive/locative)', base: 'dva', pos: 'numeral' },
  oseb: { en: 'persons / people (genitive pl.)', base: 'oseba', pos: 'noun (f.)' },
  morda: { en: 'perhaps / maybe', pos: 'adverb / particle' },
  tej: { en: 'this (fem. locative/dative)', base: 'ta', pos: 'demonstrative' },
  varčni: { en: 'sparing / economical (fem. locative)', base: 'varčen', pos: 'adjective' },
  natančnosti: { en: 'precision / accuracy (locative/genitive)', base: 'natančnost', pos: 'noun (f.)' },
  leži: { en: 'lies (3rd sg.)', base: 'ležati', pos: 'verb (3rd sg.)' },
  skrivnost: { en: 'secret / mystery', pos: 'noun (f.)' },
  njene: { en: 'its / her (fem. genitive)', base: 'njen', pos: 'possessive pronoun' },
  neprestano: { en: 'unceasingly / constantly', pos: 'adverb' },
  posplošuje: { en: 'generalises (3rd sg.)', base: 'posploševati', pos: 'verb (3rd sg.)' },
  množino: { en: 'the plural (accusative)', base: 'množina', pos: 'noun (f.)' },
  varuje: { en: 'protects / guards (3rd sg.)', base: 'varovati', pos: 'verb (3rd sg.)' },
  edinstvenost: { en: 'uniqueness', pos: 'noun (f.)' },
  srečanja: { en: 'encounter / meeting (genitive sg.)', base: 'srečanje', pos: 'noun (n.)' },
  krasu: { en: 'the Karst region (locative)', base: 'Kras', pos: 'proper noun (m.)' },
  piha: { en: 'blows (wind, 3rd sg.)', base: 'pihati', pos: 'verb (3rd sg.)' },
  trmasta: { en: 'stubborn / persistent (fem. sg.)', base: 'trmast', pos: 'adjective' },
  tišina: { en: 'silence', pos: 'noun (f.)' },
  nikoli: { en: 'never', pos: 'adverb' },
  zdi: { en: 'seems (se zdi, 3rd sg.)', base: 'zdeti se', pos: 'verb (3rd sg.)' },
  prazna: { en: 'empty (fem. sg.)', base: 'prazen', pos: 'adjective' },
  pesniki: { en: 'poets (nominative pl.)', base: 'pesnik', pos: 'noun (m.)' },
  srečka: { en: 'Srečko (genitive)', base: 'Srečko Kosovel', pos: 'proper noun (m.)' },
  kosovela: { en: 'Kosovel (genitive)', base: 'Srečko Kosovel', pos: 'proper noun (m.)' },
  naprej: { en: 'onward / forward', pos: 'adverb' },
  ostri: { en: 'austere / sharp (fem. locative)', base: 'oster', pos: 'adjective' },
  niso: { en: 'did not / are not (3rd pl. neg.)', base: 'biti', pos: 'verb (neg.)' },
  slišali: { en: 'heard (masc. pl. past)', base: 'slišati', pos: 'verb (past)' },
  človeške: { en: 'human (fem. genitive)', base: 'človeški', pos: 'adjective' },
  krhkosti: { en: 'fragility (genitive sg.)', base: 'krhkost', pos: 'noun (f.)' },
  vztrajnosti: { en: 'resilience / perseverance (genitive sg.)', base: 'vztrajnost', pos: 'noun (f.)' },
  borovci: { en: 'pine trees (instrumental pl.)', base: 'borovec', pos: 'noun (m.)' },
  dvigne: { en: 'rises (se dvigne, 3rd sg.)', base: 'dvigniti se', pos: 'verb (3rd sg.)' },
  tenka: { en: 'thin / fine (fem. sg.)', base: 'tenek', pos: 'adjective' },
  meglica: { en: 'mist / thin fog', pos: 'noun (f.)' },
  zazdi: { en: 'seems / feels (se zazdi, 3rd sg.)', base: 'zazdeti se', pos: 'verb (3rd sg.)' },
  beseda: { en: 'word', pos: 'noun (f.)' },
  enkrat: { en: 'once (še enkrat = once more)', pos: 'adverb' },
  uči: { en: 'learns / teaches (3rd sg.)', base: 'učiti se', pos: 'verb (3rd sg.)' },
  skromnosti: { en: 'modesty / humility (genitive sg.)', base: 'skromnost', pos: 'noun (f.)' },
  naravo: { en: 'nature (instrumental sg.)', base: 'narava', pos: 'noun (f.)' },
};

const STORY_CLOZE_GLOSSES: Record<string, WordEntry> = {
  jutro: { en: 'morning', pos: 'noun (n.)' },
  je: { en: 'is (3rd sg.)', base: 'biti', pos: 'verb' },
  sem: { en: 'am (1st sg.)', base: 'biti', pos: 'verb' },
  mizo: { en: 'table (accusative)', base: 'miza', pos: 'noun (f.)' },
  kavo: { en: 'coffee (accusative)', base: 'kava', pos: 'noun (f.)' },
  kruh: { en: 'bread', pos: 'noun (m.)' },
  stane: { en: 'costs (3rd sg.)', base: 'stati', pos: 'verb' },
  naravnost: { en: 'straight ahead', pos: 'adverb' },
  sadje: { en: 'fruit', pos: 'noun (n.)' },
  dve: { en: 'two (fem./neut.)', base: 'dva', pos: 'numeral' },
  kartico: { en: 'card (instrumental: s kartico)', base: 'kartica', pos: 'noun (f.)' },
  ura: { en: 'hour / o’clock / watch', pos: 'noun (f.)' },
  kje: { en: 'where', pos: 'adverb' },
  ob: { en: 'at (time) / along / by', pos: 'preposition' },
  gremo: { en: 'we go / let’s go', base: 'iti', pos: 'verb (1st pl.)' },
  sva: { en: 'the two of us are (dual)', base: 'biti', pos: 'verb (1st dual)' },
  bila: { en: 'was (fem. sg.)', base: 'biti', pos: 'verb (past)' },
  na: { en: 'on / onto / at', pos: 'preposition' },
  bova: { en: 'the two of us will (dual future)', base: 'biti', pos: 'future aux.' },
  brez: { en: 'without (+ genitive)', pos: 'preposition' },
  k: { en: 'toward / to (+ dative)', pos: 'preposition' },
  z: { en: 'with (+ instrumental)', pos: 'preposition' },
  bi: { en: 'would (conditional aux.)', pos: 'auxiliary' },
  bral: { en: 'was reading / read (imperfective)', base: 'brati', pos: 'verb (past)' },
  prebral: { en: 'finished reading (perfective)', base: 'prebrati', pos: 'verb (past)' },
  počutim: { en: 'I feel (se počutiti)', base: 'počutiti se', pos: 'verb (1st sg.)' },
  moramo: { en: 'we must / have to', base: 'morati', pos: 'verb (1st pl.)' },
  smete: { en: 'you may / are allowed to', base: 'smeti', pos: 'verb (2nd pl.)' },
  lahko: { en: 'can / may / easily', pos: 'modal adverb' },
  čeprav: { en: 'although / even though', pos: 'conjunction' },
  jo: { en: 'her / it (fem. acc.)', base: 'ona', pos: 'pronoun' },
  ga: { en: 'him / it (masc./neut. acc./gen.)', base: 'on', pos: 'pronoun' },
  'da bi': { en: 'in order to / so that', pos: 'conjunction' },
  preden: { en: 'before (conjunction)', pos: 'conjunction' },
  mi: { en: 'to me (dative)', base: 'jaz', pos: 'pronoun' },
  dokler: { en: 'until / as long as', pos: 'conjunction' },
  zato: { en: 'therefore / so', pos: 'conjunction' },
  'po drugi strani': { en: 'on the other hand', pos: 'discourse marker' },
  'kljub temu': { en: 'nevertheless / despite that', pos: 'conjunction' },
  predlagam: { en: 'I suggest / propose', base: 'predlagati', pos: 'verb (1st sg.)' },
  primorskem: { en: 'Littoral region (locative)', base: 'Primorska', pos: 'proper noun' },
  ljudi: { en: 'people (genitive pl.)', base: 'ljudje', pos: 'noun (m. pl.)' },
  gostoljubnosti: { en: 'hospitality (loc./gen.)', base: 'gostoljubnost', pos: 'noun (f.)' },
  svojo: { en: 'one’s own (fem. acc.)', base: 'svoj', pos: 'reflexive possessive' },
  podpisana: { en: 'signed (fem. passive part.)', base: 'podpisati', pos: 'participle' },
  se: { en: 'oneself / passive marker', pos: 'reflexive clitic' },
  razumevanje: { en: 'understanding / comprehension', pos: 'noun (n.)' },
  upoštevajoč: { en: 'taking into account', base: 'upoštevati', pos: 'gerund' },
  bo: { en: 'will (future auxiliary)', base: 'biti', pos: 'future aux.' },
  ali: { en: 'whether / or / question particle', pos: 'conjunction' },
  'naj bi': { en: 'supposedly / is said to', pos: 'modal particle' },
  izogniti: { en: 'to avoid (izogniti se)', pos: 'verb (infinitive)' },
  skladu: { en: 'accordance (v skladu z)', base: 'sklad', pos: 'noun (m.)' },
  posledično: { en: 'consequently / as a result', pos: 'adverb' },
  vendarle: { en: 'nevertheless / after all', pos: 'conjunction' },
  sprejetju: { en: 'adoption / acceptance (loc.)', base: 'sprejetje', pos: 'noun (n.)' },
  kljub: { en: 'despite (+ dative)', pos: 'preposition' },
  prispeval: { en: 'contributed', base: 'prispevati', pos: 'verb (past)' },
  rastoče: { en: 'growing (fem./neut.)', base: 'rastoč', pos: 'participle / adj.' },
  pogledat: { en: 'to come take a look (supine)', base: 'pogledati', pos: 'verb (supine)' },
  menda: { en: 'supposedly / apparently', pos: 'particle' },
  saj: { en: 'after all / for / since', pos: 'particle' },
  spat: { en: 'to go to sleep (supine)', base: 'spati', pos: 'verb (supine)' },
  zbrani: { en: 'collected / gathered (masc. pl.)', base: 'zbran', pos: 'participle' },
  izsledki: { en: 'research findings / results', base: 'izsledek', pos: 'noun (m. pl.)' },
  smiselno: { en: 'sensible / advisable', base: 'smiseln', pos: 'adjective' },
  utemeljili: { en: 'substantiated / justified', base: 'utemeljiti', pos: 'verb (past)' },
  dlake: { en: 'hair (brez dlake na jeziku = bluntly)', base: 'dlaka', pos: 'noun (f.)' },
  mačka: { en: 'cat (acc.: kupiti mačka v žaklju)', base: 'maček', pos: 'noun (m.)' },
  zeleno: { en: 'green (priti na zeleno vejo = prosper)', base: 'zelen', pos: 'adjective' },
  celostno: { en: 'comprehensive / holistic', base: 'celosten', pos: 'adjective' },
  'vzročno-posledično': { en: 'causal (cause-and-effect)', base: 'vzročno-posledičen', pos: 'adjective' },
  soglasje: { en: 'consent / agreement', pos: 'noun (n.)' },
  vednost: { en: 'information / awareness (v vednost)', pos: 'noun (f.)' },
  narečni: { en: 'dialectal', base: 'narečen', pos: 'adjective' },
  čuj: { en: 'hey / listen (Styrian colloquial)', base: 'čuti', pos: 'interjection' },
  nona: { en: 'grandma (Primorska regional)', pos: 'noun (f.)' },
  jezikom: { en: 'language (instrumental)', base: 'jezik', pos: 'noun (m.)' },
  prav: { en: 'precisely / very / right', pos: 'particle / adverb' },
  pretanjen: { en: 'refined / subtle / delicate', pos: 'adjective' },
  metaforično: { en: 'metaphorical', base: 'metaforičen', pos: 'adjective' },
  retoričnim: { en: 'rhetorical (instrumental)', base: 'retoričen', pos: 'adjective' },
  vrsticami: { en: 'lines (brati med vrsticami)', base: 'vrstica', pos: 'noun (f. pl.)' },
  izpiljen: { en: 'honed / polished', pos: 'adjective' },
  jezikovno: { en: 'linguistic / language-related', base: 'jezikoven', pos: 'adjective' },
  poglobljena: { en: 'in-depth / deepened', base: 'poglobljen', pos: 'adjective' },
  zmožnostjo: { en: 'ability / competence (instr.)', base: 'zmožnost', pos: 'noun (f.)' },
  čevelj: { en: 'shoe (proverb: brez muje se še čevelj ne obuje)', pos: 'noun (m.)' },
  melje: { en: 'grinds (proverb: kdor prej pride, prej melje)', base: 'mleti', pos: 'verb (3rd sg.)' },
  mojstra: { en: 'master (gen./acc.: vaja dela mojstra)', base: 'mojster', pos: 'noun (m.)' },
  govoriš: { en: 'you speak (informal sg.)', base: 'govoriti', pos: 'verb (2nd sg.)' },
  sesti: { en: 'to sit down', pos: 'verb (infinitive)' },
  vode: { en: 'water (genitive sg.)', base: 'voda', pos: 'noun (f.)' },
  češnje: { en: 'cherries', base: 'češnja', pos: 'noun (f. pl.)' },
  problema: { en: 'problem (genitive sg.: ni problema)', base: 'problem', pos: 'noun (m.)' },
  uri: { en: 'hours / o’clock (dual: dve uri)', base: 'ura', pos: 'noun (f.)' },
  vozovnici: { en: 'tickets (dual: dve vozovnici)', base: 'vozovnica', pos: 'noun (f.)' },
  videla: { en: 'saw / will see (dual/fem. part.)', base: 'videti', pos: 'participle' },
  kremšnito: { en: 'cream cake (accusative)', base: 'kremšnita', pos: 'noun (f.)' },
  otoku: { en: 'island (dative/locative sg.)', base: 'otok', pos: 'noun (m.)' },
  skozi: { en: 'through (+ accusative)', pos: 'preposition' },
  pisal: { en: 'was writing (masc. past)', base: 'pisati', pos: 'verb (past)' },
  lepša: { en: 'prettier (fem. comparative)', base: 'lep', pos: 'adjective' },
  najlepši: { en: 'prettiest / most beautiful (masc. superlative)', base: 'lep', pos: 'adjective' },
  dal: { en: 'put / gave (masc. past)', base: 'dati', pos: 'verb (past)' },
  'ki sem ji': { en: 'to whom I (fem. dative relative)', pos: 'relative clause' },
  morava: { en: 'the two of us must / have to', base: 'morati', pos: 'verb (1st dual)' },
  velikega: { en: 'great / large (masc./neut. genitive)', base: 'velik', pos: 'adjective' },
  povečala: { en: 'increased / would increase (fem. part.)', base: 'povečati', pos: 'participle' },
  projekt: { en: 'project', pos: 'noun (m.)' },
  prinese: { en: 'brings (3rd sg.)', base: 'prinesti', pos: 'verb (3rd sg.)' },
  gorske: { en: 'mountain (fem. pl. adjective)', base: 'gorski', pos: 'adjective' },
  pripoved: { en: 'tale / narrative', pos: 'noun (f.)' },
  'za vedno': { en: 'forever', pos: 'adverbial phrase' },
  zabeležene: { en: 'recorded / noted (fem. pl. passive)', base: 'zabeležiti', pos: 'participle' },
  pregledovanja: { en: 'reviewing / inspecting (genitive)', base: 'pregledovanje', pos: 'verbal noun' },
  dragocen: { en: 'valuable / precious (masc.)', pos: 'adjective' },
  preverimo: { en: 'we check / let us verify', base: 'preveriti', pos: 'verb (1st pl.)' },
  vremenske: { en: 'weather-related (fem. pl.)', base: 'vremenski', pos: 'adjective' },
  namreč: { en: 'namely / for (explanatory particle)', pos: 'particle' },
  razmišljanju: { en: 'thinking / reflection (locative)', base: 'razmišljanje', pos: 'verbal noun' },
  pozorno: { en: 'attentive / carefully', base: 'pozoren', pos: 'adjective / adverb' },
  skladno: { en: 'harmoniously / in line with', base: 'skladen', pos: 'adverb' },
  bogato: { en: 'rich (fem. acc. / neut.)', base: 'bogat', pos: 'adjective' },
  rabimo: { en: 'we use / we need', base: 'rabiti', pos: 'verb (1st pl.)' },
  spit: { en: 'to go drink (supine)', base: 'spiti', pos: 'verb (supine)' },
  opazovanji: { en: 'observations (instrumental pl.)', base: 'opazovanje', pos: 'verbal noun' },
  določena: { en: 'certain / determined (fem.)', base: 'določen', pos: 'adjective' },
  pripomogla: { en: 'contributed / helped toward (fem. part.)', base: 'pripomoči', pos: 'participle' },
  polena: { en: 'logs (metati polena pod noge = hinder)', base: 'poleno', pos: 'noun (n. pl.)' },
  prepozno: { en: 'too late', pos: 'adverb' },
  pesti: { en: 'fists (držati pesti = keep fingers crossed)', base: 'pest', pos: 'noun (f. pl.)' },
  vaja: { en: 'practice (vaja dela mojstra)', pos: 'noun (f.)' },
  jedrnat: { en: 'concise / pithy', pos: 'adjective' },
  izpustimo: { en: 'we omit / drop', base: 'izpustiti', pos: 'verb (1st pl.)' },
  značilni: { en: 'characteristic (masc. sg. def.)', base: 'značilen', pos: 'adjective' },
  enotno: { en: 'unified / uniform (fem. acc.)', base: 'enoten', pos: 'adjective' },
  usmerja: { en: 'directs / guides (3rd sg.)', base: 'usmerjati', pos: 'verb (3rd sg.)' },
  tisto: { en: 'that (neut. demonstrative)', base: 'tisti', pos: 'pronoun' },
  skladnem: { en: 'harmonious (masc./neut. loc.)', base: 'skladen', pos: 'adjective' },
  skriva: { en: 'hides / conceals (3rd sg.)', base: 'skrivati', pos: 'verb (3rd sg.)' },
  natančno: { en: 'precise / accurately', base: 'natančen', pos: 'adjective / adverb' },
  strukturo: { en: 'structure (accusative)', base: 'struktura', pos: 'noun (f.)' },
  veljaš: { en: 'you are worth (2nd sg.)', base: 'veljati', pos: 'verb (2nd sg.)' },
};

const BUILT_INDEX: Record<string, WordEntry> = (() => {
  const map: Record<string, WordEntry> = {};

  const put = (raw: string, entry: WordEntry) => {
    const clean = raw
      .toLowerCase()
      .replace(/[.,!?…—–\-:;'"()«»]/g, '')
      .trim();
    if (!clean || clean.length < 1) return;
    if (!map[clean]) {
      map[clean] = entry;
    }
  };

  // Harvest module vocab items (single words & multi-word expressions)
  for (const mod of MODULES) {
    for (const w of mod.w) {
      put(w.sl, { en: w.en, pos: w.g ? `noun (${w.g}.)` : undefined });
      const firstPart = w.sl.split('/')[0].trim();
      if (!firstPart.includes(' ')) {
        put(firstPart, { en: w.en, pos: w.g ? `noun (${w.g}.)` : undefined });
      }
    }
  }

  // Harvest story reader word lists
  for (const st of STORIES) {
    for (const [sl, en] of st.words) {
      put(sl, { en });
    }
  }

  // Harvest annotated & cloze target words from Story Mode chapters
  for (const ch of STORY_CHAPTERS) {
    for (const sc of ch.scenes) {
      if (sc.type === 'annotate') {
        for (const tok of sc.tokens) {
          put(tok.w, { en: tok.gloss, pos: tok.note });
        }
      } else if (sc.type === 'cloze') {
        const key = sc.answer.toLowerCase().trim();
        const gloss = STORY_CLOZE_GLOSSES[key];
        if (gloss) {
          put(sc.answer, gloss);
        }
      }
    }
  }

  // Curated entries always take highest priority for reading precision
  for (const [k, v] of Object.entries(RAW_DICTIONARY)) {
    map[k] = v;
  }

  return map;
})();

const STRIP_DIACRITICS = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function normalizeSloveneSearch(s: string): string {
  return STRIP_DIACRITICS(s.toLowerCase().trim());
}

const CLEAN_TOKEN = (raw: string): string =>
  raw
    .replace(/^[.,!?…—–\-:;'"()«»\s]+|[.,!?…—–\-:;'"()«»\s]+$/g, '')
    .trim();

const CLEAN_KEY = (raw: string): string =>
  CLEAN_TOKEN(raw).toLowerCase();

const SUFFIXES = [
  'ami',
  'ama',
  'ema',
  'oma',
  'ega',
  'emu',
  'ih',
  'ah',
  'om',
  'em',
  'ov',
  'ev',
  'jo',
  'mo',
  'te',
  'li',
  'la',
  'le',
  'lo',
  'a',
  'e',
  'i',
  'o',
  'u',
];

export function lookupSloveneWord(rawToken: string): WordEntry | null {
  const cleaned = rawToken
    .toLowerCase()
    .replace(/[.,!?…—–\-:;'"()«»]/g, '')
    .trim();

  if (!cleaned) return null;
  if (BUILT_INDEX[cleaned]) return BUILT_INDEX[cleaned];

  // Try diacritic-insensitive match
  const plain = STRIP_DIACRITICS(cleaned);
  for (const [key, val] of Object.entries(BUILT_INDEX)) {
    if (STRIP_DIACRITICS(key) === plain) {
      return val;
    }
  }

  // Try common Slovene inflectional stem lookup for longer words
  if (cleaned.length >= 4) {
    for (const suf of SUFFIXES) {
      if (cleaned.endsWith(suf) && cleaned.length - suf.length >= 3) {
        const stem = cleaned.slice(0, cleaned.length - suf.length);
        if (BUILT_INDEX[stem]) return BUILT_INDEX[stem];
        for (const ext of ['', 'a', 'e', 'i', 'o', 'ti', 'en']) {
          if (BUILT_INDEX[stem + ext]) return BUILT_INDEX[stem + ext];
        }
      }
    }
  }

  return null;
}

export type DictionarySourceType = 'lesson' | 'story' | 'reading' | 'core' | 'saved';

export interface DictionarySourceRef {
  type: DictionarySourceType;
  label: string;
  tier?: CEFRTier;
  moduleId?: number;
  chapterId?: number;
  storyId?: string;
}

export interface DictionaryRefEntry {
  key: string;
  sl: string;
  en: string;
  pron?: string;
  gender?: '' | 'm' | 'f' | 'n';
  base?: string;
  pos?: string;
  exampleSl?: string;
  exampleEn?: string;
  tier?: CEFRTier;
  sources: DictionarySourceRef[];
  vocabKeys: string[];
  storyChapterIds: number[];
  readingIds: string[];
}

const TIER_RANK: Record<CEFRTier, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
};

function pickLowerTier(a?: CEFRTier, b?: CEFRTier): CEFRTier | undefined {
  if (!a) return b;
  if (!b) return a;
  return TIER_RANK[a] <= TIER_RANK[b] ? a : b;
}

const PURE_GRAMMAR_GLOSS = /^\((?:aux\.?|past aux\.?|refl\.?|reflexive|question)\)$/i;

export const ALL_DICTIONARY_ENTRIES: DictionaryRefEntry[] = (() => {
  const byKey = new Map<string, DictionaryRefEntry>();

  const ensureEntry = (
    rawSl: string,
    seed: {
      en: string;
      pron?: string;
      gender?: '' | 'm' | 'f' | 'n';
      base?: string;
      pos?: string;
      exampleSl?: string;
      exampleEn?: string;
      tier?: CEFRTier;
    }
  ): DictionaryRefEntry | null => {
    const displaySl = CLEAN_TOKEN(rawSl);
    const key = displaySl.toLowerCase();
    if (!key) return null;

    const existing = byKey.get(key);
    if (!existing) {
      const created: DictionaryRefEntry = {
        key,
        sl: displaySl,
        en: seed.en,
        pron: seed.pron || undefined,
        gender: seed.gender || undefined,
        base: seed.base || undefined,
        pos: seed.pos || (seed.gender ? `noun (${seed.gender}.)` : undefined),
        exampleSl: seed.exampleSl || undefined,
        exampleEn: seed.exampleEn || undefined,
        tier: seed.tier,
        sources: [],
        vocabKeys: [],
        storyChapterIds: [],
        readingIds: [],
      };
      byKey.set(key, created);
      return created;
    }

    if (!existing.pron && seed.pron) existing.pron = seed.pron;
    if (!existing.gender && seed.gender) existing.gender = seed.gender;
    if (!existing.base && seed.base) existing.base = seed.base;
    if (!existing.pos && seed.pos) existing.pos = seed.pos;
    if (!existing.exampleSl && seed.exampleSl) {
      existing.exampleSl = seed.exampleSl;
      existing.exampleEn = seed.exampleEn;
    }
    existing.tier = pickLowerTier(existing.tier, seed.tier);
    return existing;
  };

  const addSource = (entry: DictionaryRefEntry, src: DictionarySourceRef) => {
    const duplicate = entry.sources.some(
      (s) =>
        s.type === src.type &&
        s.moduleId === src.moduleId &&
        s.chapterId === src.chapterId &&
        s.storyId === src.storyId
    );
    if (!duplicate) entry.sources.push(src);
  };

  // 1. All structured module vocabulary items (64 modules)
  for (const mod of MODULES) {
    mod.w.forEach((w, idx) => {
      const entry = ensureEntry(w.sl, {
        en: w.en,
        pron: w.p,
        gender: w.g,
        pos: w.g ? `noun (${w.g}.)` : undefined,
        exampleSl: w.x,
        exampleEn: w.xe,
        tier: mod.tier,
      });
      if (!entry) return;
      const vKey = `${mod.id}:${idx}`;
      if (!entry.vocabKeys.includes(vKey)) entry.vocabKeys.push(vKey);
      addSource(entry, {
        type: 'lesson',
        label: `Mod ${mod.id}: ${mod.t}`,
        tier: mod.tier,
        moduleId: mod.id,
      });
    });
  }

  // 2. All Story Mode missing-word & annotated vocabulary across all 24 chapters
  for (const ch of STORY_CHAPTERS) {
    for (const sc of ch.scenes) {
      if (sc.type === 'cloze') {
        const fullSentence = `${sc.promptBefore} ${sc.answer} ${sc.promptAfter}`
          .replace(/\s+([.,!?…;:])/g, '$1')
          .replace(/\s{2,}/g, ' ')
          .trim();
        const ansKey = CLEAN_KEY(sc.answer);
        const rawGloss = STORY_CLOZE_GLOSSES[ansKey] || RAW_DICTIONARY[ansKey];
        const entry = ensureEntry(sc.answer, {
          en: rawGloss ? rawGloss.en : sc.translation,
          base: rawGloss?.base,
          pos: rawGloss?.pos,
          exampleSl: fullSentence,
          exampleEn: sc.translation,
          tier: ch.tier,
        });
        if (entry) {
          if (!entry.storyChapterIds.includes(ch.id)) entry.storyChapterIds.push(ch.id);
          addSource(entry, {
            type: 'story',
            label: `${ch.chNum}: ${ch.title}`,
            tier: ch.tier,
            chapterId: ch.id,
          });
        }
      } else if (sc.type === 'annotate') {
        for (const tok of sc.tokens) {
          const entry = ensureEntry(tok.w, {
            en: tok.gloss,
            pos: tok.note,
            tier: ch.tier,
          });
          if (entry) {
            if (!entry.storyChapterIds.includes(ch.id)) entry.storyChapterIds.push(ch.id);
            addSource(entry, {
              type: 'story',
              label: `${ch.chNum}: ${ch.title}`,
              tier: ch.tier,
              chapterId: ch.id,
            });
          }
        }
      }
    }
  }

  // 3. Reading Studio word lists
  for (const st of STORIES) {
    for (const [rawSl, rawEn] of st.words) {
      const cleanEn = CLEAN_TOKEN(rawEn);
      if (!cleanEn || PURE_GRAMMAR_GLOSS.test(cleanEn)) continue;
      const entry = ensureEntry(rawSl, {
        en: cleanEn,
        tier: st.tier,
      });
      if (!entry) continue;
      if (!entry.readingIds.includes(st.id)) entry.readingIds.push(st.id);
      addSource(entry, {
        type: 'reading',
        label: `Reading: ${st.t}`,
        tier: st.tier,
        storyId: st.id,
      });
    }
  }

  // 4. Core curated reference dictionary (enrich metadata + add standalone core forms)
  for (const [k, raw] of Object.entries(RAW_DICTIONARY)) {
    const cleanKey = CLEAN_KEY(k);
    if (!cleanKey) continue;
    const existing = byKey.get(cleanKey);
    if (existing) {
      if (!existing.base && raw.base) existing.base = raw.base;
      if (!existing.pos && raw.pos) existing.pos = raw.pos;
    } else {
      const entry = ensureEntry(cleanKey, {
        en: raw.en,
        base: raw.base,
        pos: raw.pos,
      });
      if (entry) {
        addSource(entry, {
          type: 'core',
          label: 'Core Slovene Reference',
        });
      }
    }
  }

  return Array.from(byKey.values()).sort((a, b) =>
    a.sl.localeCompare(b.sl, 'sl', { sensitivity: 'base' })
  );
})();

export type MasteryStatus = 'mastered' | 'practising' | 'weak' | 'exposed' | 'saved';

export interface ExposedDictionaryItem {
  entry: DictionaryRefEntry;
  status: MasteryStatus;
  srsBox?: number;
  mistakeCount: number;
  isSaved: boolean;
  exposureReasons: string[];
}

export function getExposedDictionaryEntries(state: UserState): ExposedDictionaryItem[] {
  const savedMap = state.savedWords || {};
  const results: ExposedDictionaryItem[] = [];
  const seenKeys = new Set<string>();

  for (const entry of ALL_DICTIONARY_ENTRIES) {
    const reasons: string[] = [];
    let hasLessonExposure = false;
    let bestBox = -1;
    let mistakeCount = 0;

    for (const vKey of entry.vocabKeys) {
      const modId = Number(vKey.split(':')[0]);
      const card = state.cards?.[vKey];
      const modDone = state.done?.[modId] != null;
      const misCount = state.mis?.[vKey] || 0;
      mistakeCount += misCount;

      if (card || modDone || misCount > 0) {
        hasLessonExposure = true;
        if (card && card.b > bestBox) bestBox = card.b;
        const lessonSrc = entry.sources.find((s) => s.moduleId === modId);
        if (lessonSrc && !reasons.includes(lessonSrc.label)) {
          reasons.push(lessonSrc.label);
        }
      }
    }

    let hasStoryExposure = false;
    for (const chId of entry.storyChapterIds) {
      if (state.storyDone?.[chId]) {
        hasStoryExposure = true;
        const storySrc = entry.sources.find((s) => s.chapterId === chId);
        if (storySrc && !reasons.includes(storySrc.label)) {
          reasons.push(storySrc.label);
        }
      }
    }

    let hasReadingExposure = false;
    for (const rId of entry.readingIds) {
      if ((state.readingsDone?.[rId] || 0) > 0) {
        hasReadingExposure = true;
        const readSrc = entry.sources.find((s) => s.storyId === rId);
        if (readSrc && !reasons.includes(readSrc.label)) {
          reasons.push(readSrc.label);
        }
      }
    }

    const isSaved = !!savedMap[entry.key];
    if (isSaved && !reasons.includes('Saved to Wordbook')) {
      reasons.push('Saved to Wordbook');
    }

    if (!hasLessonExposure && !hasStoryExposure && !hasReadingExposure && !isSaved) {
      continue;
    }

    let status: MasteryStatus = 'exposed';
    if (mistakeCount > 0 && bestBox < 2) {
      status = 'weak';
    } else if (bestBox >= 3) {
      status = 'mastered';
    } else if (hasLessonExposure || bestBox >= 0) {
      status = 'practising';
    } else if (isSaved && !hasStoryExposure && !hasReadingExposure) {
      status = 'saved';
    } else {
      status = 'exposed';
    }

    seenKeys.add(entry.key);
    results.push({
      entry,
      status,
      srsBox: bestBox >= 0 ? bestBox : undefined,
      mistakeCount,
      isSaved,
      exposureReasons: reasons,
    });
  }

  // Include any custom saved words not matched cleanly by ALL_DICTIONARY_ENTRIES
  for (const [wKey, saved] of Object.entries(savedMap)) {
    const cleanKey = CLEAN_KEY(wKey);
    if (!cleanKey || seenKeys.has(cleanKey)) continue;
    seenKeys.add(cleanKey);
    results.push({
      entry: {
        key: cleanKey,
        sl: saved.sl,
        en: saved.en,
        base: saved.base,
        pos: saved.pos,
        sources: [{ type: 'saved', label: 'Saved to Wordbook' }],
        vocabKeys: [],
        storyChapterIds: [],
        readingIds: [],
      },
      status: 'saved',
      mistakeCount: 0,
      isSaved: true,
      exposureReasons: ['Saved to Wordbook'],
    });
  }

  return results.sort((a, b) =>
    a.entry.sl.localeCompare(b.entry.sl, 'sl', { sensitivity: 'base' })
  );
}
