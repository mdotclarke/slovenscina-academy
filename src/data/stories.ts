import type { StoryChapter } from "../types";

export const STORY_CHAPTERS: StoryChapter[] = [
  // ================= A1 · BEGINNER FOUNDATIONS (4 CHAPTERS) =================
  {
    id: 1,
    tier: "A1",
    chNum: "A1.1",
    title: "Arrival at Dragon Bridge",
    slTitle: "A1.1 · Prihod na Zmajski most",
    summary: "Meet Triglavček in Ljubljana, greet a bookseller, and introduce yourself.",
    scenes: [
      {
        type: "cloze",
        narrative: "You arrive by the Ljubljanica river early in the day and greet the bookseller at his stall.",
        promptBefore: "Dobro",
        promptAfter: "! Dobrodošli v sončni Ljubljani.",
        answer: "jutro",
        options: ["jutro", "večer", "noč", "ime"],
        translation: "Good morning! Welcome to sunny Ljubljana.",
        hint: "Matches the morning setting with neuter adjective 'dobro'."
      },
      {
        type: "cloze",
        narrative: "The bookseller smiles and introduces the friendly town behind the stone bridge.",
        promptBefore: "To mesto",
        promptAfter: "zelo staro, a živahno in lepo.",
        answer: "je",
        options: ["je", "sem", "si", "so"],
        translation: "This city is very old, yet lively and beautiful.",
        hint: "3rd-person singular of 'biti' (to be) with 'to mesto'."
      },
      {
        type: "cloze",
        narrative: "Suddenly, a small dragon figurine beside his books winks and greets you warmly.",
        promptBefore: "Živjo! Ime",
        promptAfter: "je Triglavček in rad spoznavam goste.",
        answer: "mi",
        options: ["mi", "me", "ti", "ga"],
        translation: "Hi! My name is Triglavček and I like meeting guests.",
        hint: "Dative pronoun 'mi' ('to me') forms 'Ime mi je...'."
      },
      {
        type: "cloze",
        narrative: "Triglavček hops onto your shoulder and shares where his home is.",
        promptBefore: "Jaz",
        promptAfter: "iz Slovenije in zdaj živim v centru.",
        answer: "sem",
        options: ["sem", "je", "smo", "nisem"],
        translation: "I am from Slovenia and now live in the center.",
        hint: "1st-person singular of 'biti' with 'jaz' is 'sem'."
      },
      {
        type: "cloze",
        narrative: "He looks at your travel notebook and asks how your Slovene is coming along.",
        promptBefore: "Ali že malo",
        promptAfter: "slovensko?",
        answer: "govoriš",
        options: ["govoriš", "govorim", "govorijo", "govorite"],
        translation: "Do you already speak a little Slovene?",
        hint: "Informal 2nd-person singular ('ti') ends in '-š'."
      },
      {
        type: "cloze",
        narrative: "You nod proudly and point toward the cathedral towers across the river.",
        promptBefore: "Da, učim se vsak",
        promptAfter: "in zdaj iščem staro knjižnico.",
        answer: "dan",
        options: ["dan", "ura", "teden", "noč"],
        translation: "Yes, I study every day and now I am looking for the old library.",
        hint: "Masculine singular noun matching 'vsak' is 'dan' (day)."
      },
      {
        type: "cloze",
        narrative: "Before you head toward the square, you thank the bookseller politely and say goodbye.",
        promptBefore: "Hvala",
        promptAfter: "za prijazen pogovor in nasvidenje!",
        answer: "lepa",
        options: ["lepa", "lep", "lepo", "lepi"],
        translation: "Thank you very much for the kind conversation and goodbye!",
        hint: "'Hvala' is feminine singular, so the polite pairing is 'Hvala lepa'."
      }
    ]
  },
  {
    id: 2,
    tier: "A1",
    chNum: "A1.2",
    title: "Breakfast by the River",
    slTitle: "A1.2 · Zajtrk ob Ljubljanici",
    summary: "Sit down at a sunny Ljubljana café and order coffee, bread, and water.",
    scenes: [
      {
        type: "cloze",
        narrative: "You and Triglavček spot a sunny café terrace overlooking the green river.",
        promptBefore: "Dober dan! Imate prosto",
        promptAfter: "ob vodi?",
        answer: "mizo",
        options: ["mizo", "miza", "stol", "mesto"],
        translation: "Good day! Do you have a free table by the water?",
        hint: "Feminine 'miza' changes -a → -o after 'imate' (Accusative object)."
      },
      {
        type: "cloze",
        narrative: "The waiter nods kindly and invites both of you to sit right down.",
        promptBefore: "Seveda, izvolite",
        promptAfter: "tukaj v prijetni senci.",
        answer: "sesti",
        options: ["sesti", "sedim", "jedli", "piti"],
        translation: "Of course, please sit down here in the pleasant shade.",
        hint: "'Izvolite' + infinitive ('sesti' = to sit down) is a polite invitation."
      },
      {
        type: "cloze",
        narrative: "You open the breakfast menu and choose your favorite morning drink.",
        promptBefore: "Rad bi eno belo",
        promptAfter: ", prosim.",
        answer: "kavo",
        options: ["kavo", "kava", "kavi", "čaj"],
        translation: "I would like one white coffee, please.",
        hint: "When ordering feminine 'kava', change -a → -o ('eno belo kavo')."
      },
      {
        type: "cloze",
        narrative: "Since the morning breeze feels warm, you ask for a glass of cool water too.",
        promptBefore: "Prinesite mi prosim tudi kozarec sveže",
        promptAfter: ".",
        answer: "vode",
        options: ["vode", "voda", "vodo", "vino"],
        translation: "Please bring me a glass of fresh water as well.",
        hint: "Quantities ('kozarec' = a glass of) take Genitive singular ('sveže vode')."
      },
      {
        type: "cloze",
        narrative: "For breakfast, you add something freshly baked and savory to share with Triglavček.",
        promptBefore: "Vzel bi še topel",
        promptAfter: "in malo domačega sira.",
        answer: "kruh",
        options: ["kruh", "voda", "juha", "kava"],
        translation: "I would also take warm bread and a little local cheese.",
        hint: "'Topel' is masculine and matches masculine inanimate 'kruh'."
      },
      {
        type: "cloze",
        narrative: "Minutes later, the waiter sets the tray down on the white tablecloth.",
        promptBefore: "Izvolite, vaš zajtrk —",
        promptAfter: "tek obema!",
        answer: "dober",
        options: ["dober", "dobro", "dobra", "dobri"],
        translation: "Here you are, your breakfast — enjoy your meal, both of you!",
        hint: "'Tek' (appetite) is masculine singular, giving 'Dober tek!'."
      },
      {
        type: "cloze",
        narrative: "When breakfast is finished, you signal the waiter to check the total.",
        promptBefore: "Oprostite, koliko",
        promptAfter: "vse skupaj? Plačam s kartico.",
        answer: "stane",
        options: ["stane", "ima", "je", "gre"],
        translation: "Excuse me, how much does it all cost? I'll pay by card.",
        hint: "'Koliko stane?' asks for the price."
      }
    ]
  },
  {
    id: 3,
    tier: "A1",
    chNum: "A1.3",
    title: "The Central Market",
    slTitle: "A1.3 · Na glavni tržnici",
    summary: "Ask directions through the old town and count fruit in the Slovene dual.",
    scenes: [
      {
        type: "cloze",
        narrative: "Leaving the café, you ask a friendly baker which street leads toward Plečnik's market.",
        promptBefore: "Pojdite",
        promptAfter: "po tej ulici in pri mostu zavijte levo.",
        answer: "naravnost",
        options: ["naravnost", "kdaj", "zakaj", "včeraj"],
        translation: "Go straight ahead along this street and turn left by the bridge.",
        hint: "Direction adverb meaning 'straight ahead'."
      },
      {
        type: "cloze",
        narrative: "Soon you hear lively voices and smell fresh herbs drifting from the square.",
        promptBefore: "Na tržnici kupujemo sveže",
        promptAfter: "in domačo zelenjavo.",
        answer: "sadje",
        options: ["sadje", "mleko", "kruh", "mizo"],
        translation: "At the market we buy fresh fruit and local vegetables.",
        hint: "'Sadje' (fruit) pairs with 'zelenjavo'."
      },
      {
        type: "cloze",
        narrative: "A farmer in a woven hat greets you behind baskets of orchard fruit.",
        promptBefore: "Danes imamo sladke",
        promptAfter: "in hruške z našega vrta.",
        answer: "češnje",
        options: ["češnje", "sir", "kava", "čaje"],
        translation: "Today we have sweet cherries and pears from our garden.",
        hint: "Plural feminine accusative matching 'sladke' and 'hruške'."
      },
      {
        type: "cloze",
        narrative: "Since there are just the two of you, you choose exactly two shiny apples.",
        promptBefore: "Prosim, vzel bi",
        promptAfter: "rdeči jabolki za pot.",
        answer: "dve",
        options: ["dve", "dva", "ena", "pet"],
        translation: "Please, I would take two red apples for the road.",
        hint: "Neuter noun 'jabolko' takes 'dve' in the dual number."
      },
      {
        type: "cloze",
        narrative: "Triglavček peeks at a jar of amber forest honey sitting next to the scales.",
        promptBefore: "Ta slovenski",
        promptAfter: "diši čudovito!",
        answer: "med",
        options: ["med", "voda", "kruh", "jajce"],
        translation: "This Slovene honey smells wonderful!",
        hint: "Masculine noun 'med' (honey) matches 'ta slovenski'."
      },
      {
        type: "cloze",
        narrative: "You check your pockets and realize you left your coins back at the hotel.",
        promptBefore: "Ali lahko pri vas plačam s",
        promptAfter: "?",
        answer: "kartico",
        options: ["kartico", "kartica", "gotovina", "račun"],
        translation: "Can I pay by card at your stall?",
        hint: "Preposition 's' takes Instrumental (-o) on feminine 'kartica'."
      },
      {
        type: "cloze",
        narrative: "The farmer taps his small terminal cheerfully and drops a bonus plum into your bag.",
        promptBefore: "Seveda, ni",
        promptAfter: "— lep preostanek dneva vama želim!",
        answer: "problema",
        options: ["problema", "problem", "časa", "denar"],
        translation: "Of course, no problem — I wish you two a lovely rest of the day!",
        hint: "Negated existence takes Genitive singular: 'ni problema'."
      }
    ]
  },
  {
    id: 4,
    tier: "A1",
    chNum: "A1.4",
    title: "Afternoon Train to Kranj",
    slTitle: "A1.4 · Popoldanski vlak v Kranj",
    summary: "Check the clock, locate the station, and catch an afternoon train north.",
    scenes: [
      {
        type: "cloze",
        narrative: "After lunch, Triglavček glances up at the tall clock tower above the square.",
        promptBefore: "Oprostite, koliko je",
        promptAfter: "zdaj?",
        answer: "ura",
        options: ["ura", "čas", "dan", "ime"],
        translation: "Excuse me, what time is it now?",
        hint: "Literally 'How much is the hour/clock?'"
      },
      {
        type: "cloze",
        narrative: "A local passerby checks his watch and points north toward the boulevard.",
        promptBefore: "Zdaj je ura natanko",
        promptAfter: "treh.",
        answer: "pol",
        options: ["pol", "ob", "do", "ura"],
        translation: "Right now it is exactly half past two.",
        hint: "Slovene counts half hours toward the next hour: 'pol treh' = 2:30 (literally 'half of three')."
      },
      {
        type: "cloze",
        narrative: "You realize your afternoon train leaves soon, so you ask where the station stands.",
        promptBefore: "Povejte prosim,",
        promptAfter: "je glavna železniška postaja?",
        answer: "kje",
        options: ["kje", "kdo", "kaj", "zakaj"],
        translation: "Please tell me, where is the main train station?",
        hint: "'Kje' asks for static location ('where is')."
      },
      {
        type: "cloze",
        narrative: "Walking briskly through the park, you step inside the bright ticket hall.",
        promptBefore: "Prosim, dve povratni",
        promptAfter: "do Kranja.",
        answer: "vozovnici",
        options: ["vozovnici", "vozovnica", "mesto", "vlaka"],
        translation: "Please, two return tickets to Kranj.",
        hint: "'Dve' (two) takes feminine dual '-i' on 'vozovnica'."
      },
      {
        type: "cloze",
        narrative: "The clerk stamps your tickets and tells you the exact departure time.",
        promptBefore: "Vlak v Kranj gre",
        promptAfter: "treh popoldne s tretjega tira.",
        answer: "ob",
        options: ["ob", "v", "iz", "brez"],
        translation: "The train to Kranj leaves at three in the afternoon from platform three.",
        hint: "Exact clock hours use the preposition 'ob'."
      },
      {
        type: "cloze",
        narrative: "You find two sunny window seats just as the conductor blows the whistle.",
        promptBefore: "Danes",
        promptAfter: "z vlakom na zeleno Gorenjsko!",
        answer: "gremo",
        options: ["gremo", "govorimo", "nimamo", "pijemo"],
        translation: "Today we are going by train to green Gorenjska!",
        hint: "Plural present form of 'iti' (to go) is 'gremo'."
      },
      {
        type: "cloze",
        narrative: "Outside the window, snow-dusted peaks appear while Triglavček beams with excitement.",
        promptBefore: "Kmalu bova",
        promptAfter: "visoke Alpe nad dolino.",
        answer: "videla",
        options: ["videla", "videl", "vidimo", "gledati"],
        translation: "Soon the two of us will see the high Alps above the valley.",
        hint: "1st-person dual future uses '-la' participle ('bova videla')."
      }
    ]
  },

  // ================= A2 · ELEMENTARY COMMUNICATION (4 CHAPTERS) =================
  {
    id: 5,
    tier: "A2",
    chNum: "A2.1",
    title: "Crossing Lake Bled",
    slTitle: "A2.1 · Čez Blejsko jezero",
    summary: "Row to Bled Island and narrate yesterday's arrival using past tense and Locative.",
    scenes: [
      {
        type: "cloze",
        narrative: "Morning light glistens across Lake Bled as wooden pletna boats glide toward the island.",
        promptBefore: "Včeraj",
        promptAfter: "prispela na Bled pozno zvečer.",
        answer: "sva",
        options: ["sva", "sem", "smo", "sta"],
        translation: "Yesterday the two of us arrived at Bled late in the evening.",
        hint: "1st-person dual ('the two of us') uses auxiliary 'sva'."
      },
      {
        type: "cloze",
        narrative: "Your friend Maja joins you by the pier and tells you where she waited out a rain shower.",
        promptBefore: "Včeraj sem",
        promptAfter: "v mali kavarni ob jezeru.",
        answer: "bila",
        options: ["bila", "bil", "bili", "bilo"],
        translation: "Yesterday I (female) was in a small café by the lake.",
        hint: "Feminine singular past participle ends in '-la'."
      },
      {
        type: "cloze",
        narrative: "She ordered the town's famous vanilla-and-custard pastry to warm up.",
        promptBefore: "Poskusila sem znamenito blejsko",
        promptAfter: "in vroči čaj.",
        answer: "kremšnito",
        options: ["kremšnito", "kremšnita", "kava", "juho"],
        translation: "I tried the famous Bled cream cake and hot tea.",
        hint: "Direct object of feminine noun changes -a → -o ('kremšnito')."
      },
      {
        type: "cloze",
        narrative: "Together you board a quiet pletna boat gliding smoothly toward the island shore.",
        promptBefore: "Čoln počasi pluje proti majhnemu",
        promptAfter: "sredi jezera.",
        answer: "otoku",
        options: ["otoku", "otok", "otoka", "otokom"],
        translation: "The boat glides slowly toward the small island in the middle of the lake.",
        hint: "Preposition 'proti' (toward) always governs Dative ('-u' for masc. singular)."
      },
      {
        type: "cloze",
        narrative: "Inside the island porch, you notice an old leather notebook sitting beside a copper bell.",
        promptBefore: "Staro pismo je ležalo",
        promptAfter: "leseni mizi ob oknu.",
        answer: "na",
        options: ["na", "z", "od", "k"],
        translation: "The old letter was lying on the wooden table by the window.",
        hint: "Resting on top of a surface takes 'na' + Locative ('na mizi')."
      },
      {
        type: "cloze",
        narrative: "You ring the wishing bell three times while Triglavček makes a secret wish.",
        promptBefore: "Potem sva",
        promptAfter: "pozvonila za srečo na najini poti.",
        answer: "skupaj",
        options: ["skupaj", "včeraj", "brez", "nikomur"],
        translation: "Then the two of us rang together for good luck on our journey.",
        hint: "Adverb meaning 'together' is 'skupaj'."
      },
      {
        type: "cloze",
        narrative: "Climbing back down the 99 stone steps, you plan how to spend the sunny afternoon.",
        promptBefore: "Popoldne",
        promptAfter: "šla peš okoli celega jezera.",
        answer: "bova",
        options: ["bova", "sva", "bom", "bomo"],
        translation: "In the afternoon the two of us will go on foot around the whole lake.",
        hint: "1st-person dual future uses auxiliary 'bova'."
      }
    ]
  },
  {
    id: 6,
    tier: "A2",
    chNum: "A2.2",
    title: "The Courier's Clue at Bled Castle",
    slTitle: "A2.2 · Kurirjev namig na gradu",
    summary: "Follow clues across prepositions governing Genitive, Dative, and Instrumental.",
    scenes: [
      {
        type: "cloze",
        narrative: "High on the cliff at Bled Castle, you and Triglavček open the courier's leather pouch and examine a riddle.",
        promptBefore: "Kurir je potoval po gorah",
        promptAfter: "zemljevida in kompasa.",
        answer: "brez",
        options: ["brez", "s", "k", "pri"],
        translation: "The courier traveled through the mountains without a map or compass.",
        hint: "'Brez' (without) governs Genitive singular ('zemljevida')."
      },
      {
        type: "cloze",
        narrative: "The second line explains where he stopped as twilight settled over the valley.",
        promptBefore: "Zvečer je šel naravnost",
        promptAfter: "staremu prijatelju v dolino.",
        answer: "k",
        options: ["k", "iz", "od", "čez"],
        translation: "In the evening he went straight to an old friend's place in the valley.",
        hint: "Motion toward a person uses 'k' + Dative ('k prijatelju')."
      },
      {
        type: "cloze",
        narrative: "Outside the gatehouse, the castle keeper recalls spotting a dusty coat by the well.",
        promptBefore: "Kratek čas je počival",
        promptAfter: "kamnitem vodnjaku na dvorišču.",
        answer: "pri",
        options: ["pri", "do", "od", "brez"],
        translation: "For a short time he rested by the stone well in the courtyard.",
        hint: "'Pri' (+ Locative '-u') means 'by / near'."
      },
      {
        type: "cloze",
        narrative: "Before sunrise, the courier caught the first morning transport heading westward.",
        promptBefore: "Nato se je odpeljal naprej",
        promptAfter: "vlakom proti Bohinju.",
        answer: "z",
        options: ["z", "v", "brez", "na"],
        translation: "Then he rode onward by train toward Bohinj.",
        hint: "Means of transport uses 'z/s' + Instrumental ('z vlakom')."
      },
      {
        type: "cloze",
        narrative: "A stamped receipt tucked inside the pouch shows where he bought warm bread.",
        promptBefore: "To potrdilo je prinesel",
        promptAfter: "majhne pekarne v vasi.",
        answer: "iz",
        options: ["iz", "pri", "na", "k"],
        translation: "He brought this receipt out of a small bakery in the village.",
        hint: "Origin from inside a place uses 'iz' + Genitive ('pekarne')."
      },
      {
        type: "cloze",
        narrative: "On the back of the parchment, a faded arrow points toward a pine forest trail.",
        promptBefore: "Steza vodi naravnost",
        promptAfter: "temni gozd do bistrega potoka.",
        answer: "skozi",
        options: ["skozi", "pri", "od", "s"],
        translation: "The path leads straight through the dark forest to a clear stream.",
        hint: "'Skozi' (through) governs Accusative ('temni gozd')."
      },
      {
        type: "cloze",
        narrative: "Triglavček taps a clawed finger on the bottom of the page, where a friendly note invites you both to follow his route.",
        promptBefore: "Če",
        promptAfter: "imeli čas, obiščite še slap Savica!",
        answer: "boste",
        options: ["boste", "bi", "bo", "so"],
        translation: "If you have time, also visit Savica Waterfall!",
        hint: "A real condition followed by an imperative uses the future: 'če boste imeli' (if you will have). 'Če bi' is only for hypotheticals."
      }
    ]
  },
  {
    id: 7,
    tier: "A2",
    chNum: "A2.3",
    title: "Rain & Tea at Bohinj",
    slTitle: "A2.3 · Dež in čaj v Bohinju",
    summary: "Contrast ongoing vs. completed verbs and compare Alpine landscapes.",
    scenes: [
      {
        type: "cloze",
        narrative: "Soft rain taps against the wooden hut at Lake Bohinj while you brew warm herbal tea.",
        promptBefore: "Zjutraj sem dolgo",
        promptAfter: "knjigo, preden je nehalo deževati.",
        answer: "bral",
        options: ["bral", "prebral", "berem", "bom bral"],
        translation: "In the morning I was reading a book for a long time before it stopped raining.",
        hint: "An ongoing process ('dolgo') calls for imperfective 'bral'."
      },
      {
        type: "cloze",
        narrative: "Beside the stove, Triglavček carefully jots notes into his dry travel journal.",
        promptBefore: "Medtem je Triglavček mirno",
        promptAfter: "kratko pismo prijatelju.",
        answer: "pisal",
        options: ["pisal", "napisal", "piševa", "bo pisal"],
        translation: "Meanwhile Triglavček was calmly writing a short letter to a friend.",
        hint: "Simultaneous background action ('medtem') calls for imperfective 'pisal'."
      },
      {
        type: "cloze",
        narrative: "By noon, the clouds clear—and you triumphantly finish the final page of the diary.",
        promptBefore: "Končno sem",
        promptAfter: "celo zgodbo do zadnje vrstice!",
        answer: "prebral",
        options: ["prebral", "bral", "pisal", "pijem"],
        translation: "I finally finished reading the whole story to the very last line!",
        hint: "A completed whole action ('celo zgodbo') calls for perfective 'prebral'."
      },
      {
        type: "cloze",
        narrative: "Stepping onto the porch, you compare the quiet waters of Bohinj with lively Bled.",
        promptBefore: "Bohinjsko jezero je mirnejše",
        promptAfter: "Blejsko jezero, a obe sta čudoviti.",
        answer: "kot",
        options: ["kot", "ker", "da", "zato"],
        translation: "Lake Bohinj is calmer than Lake Bled, yet both are wonderful.",
        hint: "Comparisons with '-ejši/-ši' adjectives pair with 'kot' (than)."
      },
      {
        type: "cloze",
        narrative: "A fellow hiker walks past with walking poles and asks which trail has better views.",
        promptBefore: "Pot ob jezeru je",
        promptAfter: ", ker ponuja razgled na visoke vrhove.",
        answer: "lepša",
        options: ["lepša", "lepa", "lep", "najlepše"],
        translation: "The path by the lake is prettier because it offers a view of the high peaks.",
        hint: "Feminine comparative of 'lep' matching 'pot' is 'lepša'."
      },
      {
        type: "cloze",
        narrative: "Looking upward toward Mount Vogel, you admire the brightest vista in the valley.",
        promptBefore: "Od zgoraj je bil zares",
        promptAfter: "razgled v celi dolini.",
        answer: "najlepši",
        options: ["najlepši", "lepši", "lepa", "najbolj"],
        translation: "From up top there was truly the prettiest view in the whole valley.",
        hint: "Superlative prefix 'naj-' + masculine singular 'lepši' → 'najlepši'."
      },
      {
        type: "cloze",
        narrative: "Triglavček stretches his wings in the afternoon sunshine, energized for the next leg.",
        promptBefore: "Danes se",
        promptAfter: "res odlično — greva naprej!",
        answer: "počutim",
        options: ["počutim", "spomnim", "bojim", "učim"],
        translation: "Today I feel really great — let's keep going!",
        hint: "Reflexive 'počutiti se' means 'to feel'."
      }
    ]
  },
  {
    id: 8,
    tier: "A2",
    chNum: "A2.4",
    title: "Packing for the Coast",
    slTitle: "A2.4 · Priprave na obalo",
    summary: "Make polite requests, follow rules, and explain plans with 'čeprav' and 'ker'.",
    scenes: [
      {
        type: "cloze",
        narrative: "Before leaving the alpine valley, you check your backpack list so nothing key is left behind.",
        promptBefore: "Pred dolgo potjo",
        promptAfter: "napolniti telefon in vzeti toplo jakno.",
        answer: "moramo",
        options: ["moramo", "smemo", "nočemo", "vemo"],
        translation: "Before the long trip we must charge the phone and take a warm jacket.",
        hint: "Modal 'morati' expresses necessity ('must')."
      },
      {
        type: "cloze",
        narrative: "Triglavček wants to climb onto the roof rack, so you read the safety rule on the sign.",
        promptBefore: "Oprostite, tukaj ne",
        promptAfter: "parkirati avta ob cesti.",
        answer: "smete",
        options: ["smete", "znate", "greste", "ste"],
        translation: "Excuse me, you are not allowed to park the car here beside the road.",
        hint: "'Ne smeti' means 'must not / not allowed to'."
      },
      {
        type: "cloze",
        narrative: "Before boarding the bus south, you pause at a small café and make a polite request.",
        promptBefore: "Bi mi",
        promptAfter: "podali sladkor in žličko, prosim?",
        answer: "lahko",
        options: ["lahko", "moral", "rad", "že"],
        translation: "Could you pass me the sugar and a spoon, please?",
        hint: "'Bi mi lahko...' is the standard polite conditional request."
      },
      {
        type: "cloze",
        narrative: "The friendly driver places your heavy rucksack neatly into the luggage bay.",
        promptBefore: "Rad bi",
        promptAfter: "svojo torbo pod sedež, če je prostor.",
        answer: "dal",
        options: ["dal", "dam", "dali", "dala"],
        translation: "I would like to put my bag under the seat if there is room.",
        hint: "'Rad bi' uses masculine singular '-l' participle ('dal')."
      },
      {
        type: "cloze",
        narrative: "Even though cool clouds still hover in the north, you look forward to the Adriatic sun.",
        promptBefore: "Šli smo na pot,",
        promptAfter: "je zjutraj še malo deževalo.",
        answer: "čeprav",
        options: ["čeprav", "ker", "ko", "da"],
        translation: "We set out on the trip even though it still rained a little in the morning.",
        hint: "'Čeprav' introduces contrast ('although / even though')."
      },
      {
        type: "cloze",
        narrative: "Soon the highway winds down through karst pines because the sea lies just ahead.",
        promptBefore: "Zelo se veseliva obale,",
        promptAfter: "še nikoli nisva videla Pirana.",
        answer: "ker",
        options: ["ker", "čeprav", "preden", "dokler"],
        translation: "The two of us are excited for the coast because we have never seen Piran yet.",
        hint: "'Ker' introduces a clear reason ('because')."
      },
      {
        type: "cloze",
        narrative: "As turquoise water sparkles on the horizon, you both smile at the sea breeze.",
        promptBefore: "Poglej, tam spodaj",
        promptAfter: "že vidi modro Jadransko morje!",
        answer: "se",
        options: ["se", "je", "bo", "bi"],
        translation: "Look, down there the blue Adriatic Sea is already visible!",
        hint: "Impersonal 'se vidi' translates 'is visible / can be seen'."
      }
    ]
  },

  // ================= B1 · INDEPENDENT COMMUNICATION (4 CHAPTERS) =================
  {
    id: 9,
    tier: "B1",
    chNum: "B1.1",
    title: "The Venetian Vault of Piran",
    slTitle: "B1.1 · Beneški trezor v Piranu",
    summary: "Locate an old coastal chronicle using relative clauses with 'ki' and purpose clauses.",
    scenes: [
      {
        type: "cloze",
        narrative: "Salt wind sweeps across Tartini Square as you and Triglavček enter Piran's stone archive searching for a chronicle.",
        promptBefore: "Knjiga, ki",
        promptAfter: "iščeva, je shranjena v zgornji sobi.",
        answer: "jo",
        options: ["jo", "ga", "jih", "mu"],
        translation: "The book that the two of us are looking for is stored in the upper room.",
        hint: "Feminine singular object pronoun after 'ki' is 'jo' (matching 'knjiga')."
      },
      {
        type: "cloze",
        narrative: "The archivist greets you warmly and unrolls a weathered parchment chart across the desk.",
        promptBefore: "Zemljevid, ki",
        promptAfter: "vidite na mizi, je iz leta 1750.",
        answer: "ga",
        options: ["ga", "jo", "jih", "ji"],
        translation: "The map that you see on the table is from the year 1750.",
        hint: "Masculine singular 'zemljevid' takes Accusative pronoun 'ga'."
      },
      {
        type: "cloze",
        narrative: "She points toward three leather-bound sea logs resting on a high cedar shelf.",
        promptBefore: "Rokopisi, ki",
        promptAfter: "hranimo tukaj, pričajo o starem pomorstvu.",
        answer: "jih",
        options: ["jih", "ga", "jo", "mu"],
        translation: "The manuscripts that we preserve here testify to old seafaring.",
        hint: "Masculine plural 'rokopisi' requires Accusative plural pronoun 'jih'."
      },
      {
        type: "cloze",
        narrative: "You explain why you walked up the cobblestone hill before the bell struck nine.",
        promptBefore: "Prišel sem zgodaj,",
        promptAfter: "se mirno pripravil na raziskavo.",
        answer: "da bi",
        options: ["da bi", "ker sem", "zato da", "čeprav bi"],
        translation: "I came early in order to prepare calmly for the research.",
        hint: "'Da bi' + '-l' participle expresses purpose ('in order to')."
      },
      {
        type: "cloze",
        narrative: "While copying a coastal place name, you ask a question about the faint Venetian ink.",
        promptBefore: "Arhivistka,",
        promptAfter: "pokazal zapisek, je takoj prepoznala pisavo.",
        answer: "ki sem ji",
        options: ["ki sem ji", "ki sem jo", "ki mi je", "da sem ji"],
        translation: "The archivist to whom I showed the note immediately recognized the handwriting.",
        hint: "Dative 'to her' in a relative clause is 'ki sem ji'."
      },
      {
        type: "cloze",
        narrative: "Once your notes are safely packed away, the archivist reminds you of the vault lock.",
        promptBefore: "Prosim,",
        promptAfter: "odideš iz arhiva, dobro zakleni vrata.",
        answer: "preden",
        options: ["preden", "medtem ko", "potem ko", "saj"],
        translation: "Please, before you leave the archive, lock the door carefully.",
        hint: "'Preden' means 'before (doing something)'."
      },
      {
        type: "cloze",
        narrative: "Stepping back onto the sunny piazza with Triglavček perched proudly on your satchel, you both celebrate finding the route.",
        promptBefore: "Zdaj končno veva, kam",
        promptAfter: "nadaljevati pot vzdolž obale.",
        answer: "morava",
        options: ["morava", "moramo", "mora", "moram"],
        translation: "Now the two of us finally know where we must continue the journey along the coast.",
        hint: "1st-person dual of 'morati' (must) is 'morava'."
      }
    ]
  },
  {
    id: 10,
    tier: "B1",
    chNum: "B1.2",
    title: "The Salt Pans & Clitic Order",
    slTitle: "B1.2 · Sečoveljske soline",
    summary: "Explore Sečovlje while weaving multi-clitic chains and time clauses smoothly.",
    scenes: [
      {
        type: "cloze",
        narrative: "At the Sečovlje salt pans, a retired curator welcomes you with a sealed brass cylinder.",
        promptBefore: "Stari kustos",
        promptAfter: "ga je izročil takoj po zajtrku.",
        answer: "mi",
        options: ["mi", "je", "se", "ga"],
        translation: "The old curator handed it to me right after breakfast.",
        hint: "Clitic order: Dative ('mi') + Accusative ('ga') + auxiliary ('je')."
      },
      {
        type: "cloze",
        narrative: "Inside sits a map showing wooden dikes and white pyramids of sea salt.",
        promptBefore: "Fotografijo sem takoj poslal prijateljici, ki",
        promptAfter: "je shranila v svojo zbirko zgodb.",
        answer: "jo",
        options: ["jo", "je", "ji", "ga"],
        translation: "I immediately sent the photo to my friend, who saved it in her story collection.",
        hint: "Feminine Accusative 'fotografijo' takes object clitic 'jo'."
      },
      {
        type: "cloze",
        narrative: "Reading his handwritten note, you and Triglavček choose the path along the canal.",
        promptBefore: "Midva",
        promptAfter: "se takoj odločila za obalno pot.",
        answer: "sva",
        options: ["sva", "sta", "smo", "je"],
        translation: "The two of us immediately decided on the coastal trail.",
        hint: "Dual reflexive past puts auxiliary 'sva' right before 'se'."
      },
      {
        type: "cloze",
        narrative: "Warm wind ripples across the shallow pools while salt harvesters rake glistening crystals.",
        promptBefore: "Delavci so pobirali sol,",
        promptAfter: "sva midva opazovala morske ptice.",
        answer: "medtem ko",
        options: ["medtem ko", "dokler", "zato da", "preden"],
        translation: "The workers were harvesting salt while the two of us watched sea birds.",
        hint: "'Medtem ko' connects two simultaneous actions ('while')."
      },
      {
        type: "cloze",
        narrative: "Golden hour settles over the dikes, and the curator asks you to wait by the gate.",
        promptBefore: "Počakaj tukaj ob klopi,",
        promptAfter: "se ne vrnem s ključem muzeja.",
        answer: "dokler",
        options: ["dokler", "preden", "kadar", "čeprav"],
        translation: "Wait here by the bench until I return with the museum key.",
        hint: "'Dokler ... ne' translates 'until' in Slovene."
      },
      {
        type: "cloze",
        narrative: "Because the curator trusts your care for local heritage, he opens the archive drawer.",
        promptBefore: "Pokazala sva mu najina potna lista,",
        promptAfter: "nama je takoj zaupal.",
        answer: "zato",
        options: ["zato", "čeprav", "medtem", "preden"],
        translation: "The two of us showed him our (two) passports, therefore he trusted us two immediately.",
        hint: "'Zato' introduces a clear consequence ('therefore')."
      },
      {
        type: "cloze",
        narrative: "Returning the brass tube intact, you leave the salt pans richer in coastal history.",
        promptBefore: "Če bi imel več časa,",
        promptAfter: "še enkrat prišel poleti.",
        answer: "bi",
        options: ["bi", "sem", "bom", "bo"],
        translation: "If I had more time, I would come again in the summer.",
        hint: "Conditional clause repeats invariant particle 'bi' in Slot #2."
      }
    ]
  },
  {
    id: 11,
    tier: "B1",
    chNum: "B1.3",
    title: "Debating Sustainability in Koper",
    slTitle: "B1.3 · Razprava o trajnostnem razvoju",
    summary: "Balance two-sided civic viewpoints with clear B1 discourse markers.",
    scenes: [
      {
        type: "cloze",
        narrative: "In Koper, coastal planners gather to debate expanding pedestrian zones and local rail.",
        promptBefore: "Po eni strani je avto hiter,",
        promptAfter: "pa je vlak veliko bolj trajnosten.",
        answer: "po drugi strani",
        options: ["po drugi strani", "kljub temu", "glede na", "zato ker"],
        translation: "On one hand the car is fast; on the other hand the train is far more sustainable.",
        hint: "'Po eni strani...' pairs naturally with 'po drugi strani pa...'."
      },
      {
        type: "cloze",
        narrative: "Several commuters point out that coastal villages need reliable connections every hour.",
        promptBefore: "Za delavce je redni vozni red",
        promptAfter: "pomena vsako jutro.",
        answer: "velikega",
        options: ["velikega", "veliko", "velik", "veliki"],
        translation: "For workers, a regular timetable is of great importance every morning.",
        hint: "Qualitative Genitive ('of great importance') takes masculine '-ega'."
      },
      {
        type: "cloze",
        narrative: "Despite lively disagreements at the start of the roundtable, the panel finds common ground.",
        promptBefore: "Razprava je bila dolga,",
        promptAfter: "smo dosegli dober dogovor.",
        answer: "kljub temu",
        options: ["kljub temu", "zaradi", "dokler", "preden"],
        translation: "The debate was long; nevertheless we reached a good agreement.",
        hint: "'Kljub temu' signals 'nevertheless / despite that'."
      },
      {
        type: "cloze",
        narrative: "You raise your hand to share a practical pilot idea before the final city vote.",
        promptBefore: "Glede na naše izkušnje",
        promptAfter: ", da najprej testiramo poletni vozni red.",
        answer: "predlagam",
        options: ["predlagam", "čakam", "kupim", "spi"],
        translation: "Given our experience, I suggest that we first test the summer timetable.",
        hint: "'Predlagam, da...' is the standard collaborative proposal phrase."
      },
      {
        type: "cloze",
        narrative: "A young architect adds that shaded bike lanes would also ease tourist traffic.",
        promptBefore: "Poleg tega bi kolesarska steza",
        promptAfter: "varnost za družine in otroke.",
        answer: "povečala",
        options: ["povečala", "povečal", "poveča", "povečati"],
        translation: "In addition, a bike path would increase safety for families and children.",
        hint: "Feminine subject 'steza' pairs with '-la' conditional participle."
      },
      {
        type: "cloze",
        narrative: "After the vote passes unanimously, the coordinator asks how everyone views the outcome.",
        promptBefore: "Zelo smo zadovoljni, saj bo ta",
        promptAfter: "podprl trajnostni razvoj obale.",
        answer: "projekt",
        options: ["projekt", "projekta", "rešitve", "mesto"],
        translation: "We are very satisfied, as this project will support sustainable coastal development.",
        hint: "Masculine singular Nominative matching 'ta' and 'podprl'."
      },
      {
        type: "cloze",
        narrative: "Leaving the town hall, Triglavček notes how well Slovene helps in real civic dialogue.",
        promptBefore: "Skupno načrtovanje vedno",
        promptAfter: "boljše rešitve za vse občane.",
        answer: "prinese",
        options: ["prinese", "prinesel", "prineso", "prinašati"],
        translation: "Joint planning always brings better solutions for all residents.",
        hint: "3rd-person singular present agreeing with neuter 'načrtovanje'."
      }
    ]
  },
  {
    id: 12,
    tier: "B1",
    chNum: "B1.4",
    title: "Echoes Along the Soča",
    slTitle: "B1.4 · Zgodbe ob reki Soči",
    summary: "Use geographical prepositions, irregular plurals, and cultural idioms on an alpine trek.",
    scenes: [
      {
        type: "cloze",
        narrative: "Heading north along the turquoise Soča River, you admire the rugged mountain borderlands.",
        promptBefore: "Na",
        promptAfter: "so ceste zavite, na Gorenjskem pa vrhovi še višji.",
        answer: "Primorskem",
        options: ["Primorskem", "Primorski", "Ljubljani", "Mariboru"],
        translation: "In the Littoral region the roads wind, while in Gorenjska peaks rise even higher.",
        hint: "Regions ending in '-sko' take neuter Locative '-em' after 'na'."
      },
      {
        type: "cloze",
        narrative: "Across the wooden suspension bridge, hikers and families gather above the emerald gorge.",
        promptBefore: "Ob reki je bilo danes veliko",
        promptAfter: "in veselih otrok.",
        answer: "ljudi",
        options: ["ljudi", "človekov", "ljudje", "otrok"],
        translation: "By the river today there were many people and happy children.",
        hint: "'Veliko' requires the irregular Genitive plural 'ljudi' (from 'človek → ljudje')."
      },
      {
        type: "cloze",
        narrative: "From a stone trail marker, you spot mountain goats climbing effortlessly over limestone ledges.",
        promptBefore: "Visoko na steni smo opazovali",
        promptAfter: "divje živali v jutranji megli.",
        answer: "gorske",
        options: ["gorske", "gorska", "gorski", "gorsko"],
        translation: "High on the cliff we observed mountain wild animals in the morning mist.",
        hint: "Feminine plural Accusative adjective modifying 'živali' ends in '-e'."
      },
      {
        type: "cloze",
        narrative: "In a riverside village, an innkeeper serves sheep cheese and trout with mountain warmth.",
        promptBefore: "Domačini so znani po pristni",
        promptAfter: "in bogati dediščini.",
        answer: "gostoljubnosti",
        options: ["gostoljubnosti", "gostoljubnost", "planinarjenje", "praznik"],
        translation: "Locals are known for genuine hospitality and rich heritage.",
        hint: "Preposition 'po' + feminine Locative keeps '-i' on '-ost' nouns."
      },
      {
        type: "cloze",
        narrative: "Sharing dumplings at a long oak table, everyone listens to stories of old alpine shepherds.",
        promptBefore: "Babica nam je povedala staro",
        promptAfter: "o Zlatorogu pod Triglavom.",
        answer: "pripoved",
        options: ["pripoved", "pripovedi", "pesmi", "zgodb"],
        translation: "Grandmother told us an old tale about Zlatorog beneath Triglav.",
        hint: "Feminine i-stem noun 'pripoved' takes zero ending in Accusative singular."
      },
      {
        type: "cloze",
        narrative: "Walking back toward the hut at dusk, you remind Triglavček to guard his own notebook.",
        promptBefore: "Vsak pohodnik mora paziti na",
        promptAfter: "opremo v gorah.",
        answer: "svojo",
        options: ["svojo", "njegovo", "moje", "naš"],
        translation: "Every hiker must watch over their own gear in the mountains.",
        hint: "Reflexive possessive 'svojo' refers back to the subject ('vsak pohodnik')."
      },
      {
        type: "cloze",
        narrative: "Under clear stars above Bovec, the sound of rushing emerald water closes the day.",
        promptBefore: "Takšni večeri v naravi ostanejo",
        promptAfter: "v lepem spominu.",
        answer: "za vedno",
        options: ["za vedno", "včasih", "nikoli", "pogosto"],
        translation: "Such evenings in nature stay forever in fond memory.",
        hint: "'Za vedno' means 'forever'."
      }
    ]
  },

  // ================= B2 · UPPER-INTERMEDIATE PROFICIENCY (4 CHAPTERS) =================
  {
    id: 13,
    tier: "B2",
    chNum: "B2.1",
    title: "The Vršič Pass Observatory",
    slTitle: "B2.1 · Observatorij na prelazu Vršič",
    summary: "Navigate formal weather station logs using passive structures and verbal nouns.",
    scenes: [
      {
        type: "cloze",
        narrative: "Inside the stone observatory at 1,611 meters, Triglavček dusts snow off his scales beside an open archival ledger.",
        promptBefore: "Uradna pogodba o sodelovanju je bila",
        promptAfter: "že prejšnji mesec.",
        answer: "podpisana",
        options: ["podpisana", "podpisati", "podpisal", "podpisan"],
        translation: "The official cooperation agreement was signed already last month.",
        hint: "Feminine passive participle agrees with 'pogodba' (-na)."
      },
      {
        type: "cloze",
        narrative: "A brass plaque by the entrance welcomes researchers visiting the alpine ridge.",
        promptBefore: "Na naši raziskovalni postaji",
        promptAfter: "tekoče govorijo trije jeziki.",
        answer: "se",
        options: ["se", "je", "bo", "bi"],
        translation: "At our research station, three languages are spoken fluently.",
        hint: "Dynamic reflexive passive uses 'se' + plural verb agreeing with 'trije jeziki'."
      },
      {
        type: "cloze",
        narrative: "The senior meteorologist explains that reading high-altitude storms demands patience.",
        promptBefore: "Natančno",
        promptAfter: "vremenskih podatkov zahteva leta izkušenj.",
        answer: "razumevanje",
        options: ["razumevanje", "razumeti", "razumel", "razumejo"],
        translation: "Accurate understanding of weather data requires years of experience.",
        hint: "Verbal nouns ending in '-nje' act as the neuter subject."
      },
      {
        type: "cloze",
        narrative: "Each hour, instruments record shifting barometric pressure across the Julian Alps.",
        promptBefore: "Vse spremembe temperature so",
        promptAfter: "v digitalnem dnevniku postaje.",
        answer: "zabeležene",
        options: ["zabeležene", "zabeležiti", "zabeležil", "zabeležena"],
        translation: "All temperature changes are recorded in the station's digital log.",
        hint: "Feminine plural passive participle agrees with 'vse spremembe' (-e)."
      },
      {
        type: "cloze",
        narrative: "She notes that comparing historical winters prevents misinterpreting sudden gusts.",
        promptBefore: "Brez skrbnega",
        promptAfter: "arhivov bi bile napovedi preveč tvegane.",
        answer: "pregledovanja",
        options: ["pregledovanja", "pregledovati", "pregled", "pregledati"],
        translation: "Without careful reviewing of the archives, forecasts would be too risky.",
        hint: "Verbal noun after 'brez' takes Genitive singular '-a' ('pregledovanja')."
      },
      {
        type: "cloze",
        narrative: "You sign the observatory logbook before stepping outside into crisp mountain air.",
        promptBefore: "Ekipa bo odšla navzdol,",
        promptAfter: "vse nove vremenske okoliščine.",
        answer: "upoštevajoč",
        options: ["upoštevajoč", "upoštevati", "upošteval", "upoštevana"],
        translation: "The team will descend, taking into account all new weather circumstances.",
        hint: "Adverbial participle 'upoštevajoč' stays invariant regardless of subject."
      },
      {
        type: "cloze",
        narrative: "Looking back toward the sunlit ridge with Triglavček gliding at shoulder height, you feel proud of mastering technical Slovene.",
        promptBefore: "Takšno terensko delo ponuja",
        promptAfter: "vpogled v življenje visokogorja.",
        answer: "dragocen",
        options: ["dragocen", "dragoceno", "dragocena", "dragoceni"],
        translation: "Such fieldwork offers valuable insight into high-mountain life.",
        hint: "Masculine singular Accusative adjective modifying inanimate 'vpogled'."
      }
    ]
  },
  {
    id: 14,
    tier: "B2",
    chNum: "B2.2",
    title: "Reported Messages from the Ridge",
    slTitle: "B2.2 · Poročani govor z grebena",
    summary: "Relay instructions, indirect questions, and rumours without backshifting tenses.",
    scenes: [
      {
        type: "cloze",
        narrative: "Radio static crackles at the hut desk while Triglavček perks his ears for tomorrow's schedule.",
        promptBefore: "Vodja je sporočil, da",
        promptAfter: "ekspedicija nadaljevala pot ob zori.",
        answer: "bo",
        options: ["bo", "bi", "je", "bojo"],
        translation: "The lead announced that the expedition would continue the route at dawn.",
        hint: "Slovene does NOT backshift tenses—keep future 'bo'!"
      },
      {
        type: "cloze",
        narrative: "At the radio desk, your colleague turns to confirm everyone caught the new coordinates.",
        promptBefore: "Vprašala me je,",
        promptAfter: "že razumemo nova navodila za spust.",
        answer: "ali",
        options: ["ali", "če", "da", "ker"],
        translation: "She asked me whether we already understood the new descent instructions.",
        hint: "Standard indirect yes/no questions take 'ali' (whether)."
      },
      {
        type: "cloze",
        narrative: "You jot down the emergency shelter code so no team member misses the relay.",
        promptBefore: "Dežurni je poudaril, naj",
        promptAfter: "radijsko zvezo vsako polno uro.",
        answer: "preverimo",
        options: ["preverimo", "preveriti", "preverili", "preverjamo"],
        translation: "The duty officer stressed that we should check the radio link every hour on the hour.",
        hint: "Reported command/instruction uses 'naj' + present tense ('preverimo')."
      },
      {
        type: "cloze",
        narrative: "Over warm soup, hikers share an unconfirmed rumour about the newly rebuilt hut.",
        promptBefore: "Nova planinska koča",
        promptAfter: "se odprla že prihodnji teden.",
        answer: "naj bi",
        options: ["naj bi", "bi naj", "je naj", "bo naj"],
        translation: "The new mountain hut is supposedly opening next week.",
        hint: "'Naj bi' + '-l' participle marks unverified hearsay."
      },
      {
        type: "cloze",
        narrative: "An experienced guide cautions against relying solely on rumors when autumn storms roll in.",
        promptBefore: "Opozoril nas je, da so",
        promptAfter: "spremembe v gorah vedno nenadne.",
        answer: "vremenske",
        options: ["vremenske", "vremenski", "vremensko", "vreme"],
        translation: "He warned us that weather changes in the mountains are always sudden.",
        hint: "Feminine plural Nominative adjective modifying 'spremembe'."
      },
      {
        type: "cloze",
        narrative: "Before turning in, you note how checking official bulletins prevents costly detours.",
        promptBefore: "Z zgodnjim pregledom se želimo",
        promptAfter: "vsem napakam na poti.",
        answer: "izogniti",
        options: ["izogniti", "prispevati", "podpisati", "prepisati"],
        translation: "With an early check we want to avoid all mistakes on the trail.",
        hint: "'Izogniti se' (+ Dative) means 'to avoid'."
      },
      {
        type: "cloze",
        narrative: "Triglavček curls warmly beside the lantern as you make sure every message is logged clearly.",
        promptBefore: "Jutri zjutraj bomo točno vedeli,",
        promptAfter: "odprava nadaljuje vzpon.",
        answer: "kako",
        options: ["kako", "kdo", "čigav", "koliko"],
        translation: "Tomorrow morning we will know exactly how the expedition continues the ascent.",
        hint: "Indirect manner clause uses 'kako' (how)."
      }
    ]
  },
  {
    id: 15,
    tier: "B2",
    chNum: "B2.3",
    title: "Green Mobility in Maribor",
    slTitle: "B2.3 · Zelena mobilnost v Mariboru",
    summary: "Argue policy trade-offs using high-register cause, compliance, and concession markers.",
    scenes: [
      {
        type: "cloze",
        narrative: "Arriving in Maribor for an urban forum, you and Triglavček review the city's public transport brief.",
        promptBefore: "Mesto deluje v",
        promptAfter: "z evropsko okoljsko zakonodajo.",
        answer: "skladu",
        options: ["skladu", "primeru", "okvir", "kljub"],
        translation: "The city operates in accordance with European environmental legislation.",
        hint: "'V skladu z' (+ Instrumental) means 'in accordance with'."
      },
      {
        type: "cloze",
        narrative: "Measurements from the traffic office show a clear connection between bike lanes and cleaner air.",
        promptBefore: "Promet v središču upada,",
        promptAfter: "se izboljšuje kakovost zraka.",
        answer: "posledično",
        options: ["posledično", "čeprav", "kljub", "saj"],
        translation: "Traffic in the center is dropping; consequently air quality is improving.",
        hint: "'Posledično' marks cause-to-effect consequence cleanly."
      },
      {
        type: "cloze",
        narrative: "Still, outlying neighborhoods ask for faster electric shuttles during morning rush hours.",
        promptBefore: "Predmestja potrebujejo pogostejše linije,",
        promptAfter: "zmanjšali odvisnost od osebnih vozil.",
        answer: "da bi",
        options: ["da bi", "ker so", "preden", "kljub temu"],
        translation: "Suburbs need more frequent lines in order to reduce dependence on private cars.",
        hint: "Goal/purpose clause uses 'da bi' + plural '-l' participle."
      },
      {
        type: "cloze",
        narrative: "A skeptical journalist brings up winter rain, yet you highlight steady rider numbers.",
        promptBefore: "Projekt je zahteven, a",
        promptAfter: "dolgoročno zelo izvedljiv.",
        answer: "vendarle",
        options: ["vendarle", "zaradi", "da bi", "naj bi"],
        translation: "The project is demanding, yet nevertheless very achievable long-term.",
        hint: "'Vendarle' delivers balanced concessive contrast ('nevertheless / after all')."
      },
      {
        type: "cloze",
        narrative: "A local shopkeeper adds that calmer streets actually encourage pedestrians to linger.",
        promptBefore: "Odkar je trg zaprt za avtomobile, obisk malih trgovin",
        promptAfter: "vidno raste.",
        answer: "namreč",
        options: ["namreč", "ampak", "čeprav", "naj"],
        translation: "Since the square closed to cars, visits to small shops have visibly grown, you see.",
        hint: "Explanatory particle 'namreč' adds supporting evidence; it never opens a clause, so it follows the first phrase."
      },
      {
        type: "cloze",
        narrative: "At the close of the forum, the moderator asks what truly drives lasting urban change.",
        promptBefore: "Ključ je v kritičnem",
        promptAfter: "in dostopnem javnem prevozu za vse.",
        answer: "razmišljanju",
        options: ["razmišljanju", "razmišljati", "razmišljal", "misli"],
        translation: "The key lies in critical thinking and accessible public transport for all.",
        hint: "Preposition 'v' + neuter verbal noun in Locative ends in '-u'."
      },
      {
        type: "cloze",
        narrative: "Strolling with Triglavček beside the Old Vine along the Drava River, you note how natural Slovene feels now.",
        promptBefore: "Uspešen dialog zahteva",
        promptAfter: "poslušanje različnih mnenj.",
        answer: "pozorno",
        options: ["pozorno", "pozoren", "pozorni", "pozorna"],
        translation: "Successful dialogue requires attentive listening to diverse opinions.",
        hint: "Neuter Accusative adjective modifying 'poslušanje'."
      }
    ]
  },
  {
    id: 16,
    tier: "B2",
    chNum: "B2.4",
    title: "Restoration of Celje Castle",
    slTitle: "B2.4 · Obnova Celjskega gradu",
    summary: "Combine verbal nouns, concession, and formal collaboration in cultural preservation.",
    scenes: [
      {
        type: "cloze",
        narrative: "High above the Savinja river, Triglavček peeks over the battlements as heritage architects unveil Celje's restored towers.",
        promptBefore: "Po",
        promptAfter: "novega načrta so se dela začela spomladi.",
        answer: "sprejetju",
        options: ["sprejetju", "sprejeti", "sprejel", "sprejme"],
        translation: "After adoption of the new plan, work began in the spring.",
        hint: "Verbal noun 'sprejetje' takes Locative singular '-u' after 'po'."
      },
      {
        type: "cloze",
        narrative: "Rain pelts the courtyard stones during the ceremony, yet visitors fill the battlements.",
        promptBefore: "",
        promptAfter: "slabemu vremenu je dogodek popolnoma uspel.",
        answer: "Kljub",
        options: ["Kljub", "Zaradi", "Med", "Brez"],
        translation: "Despite the bad weather, the event completely succeeded.",
        hint: "'Kljub' + Dative ('slabemu vremenu') means 'despite'."
      },
      {
        type: "cloze",
        narrative: "The lead architect credits careful craftwork using traditional lime mortar and local oak.",
        promptBefore: "Obnova je potekala",
        promptAfter: "z navodili zavoda za varstvo dediščine.",
        answer: "skladno",
        options: ["skladno", "nasprotno", "ločeno", "počasi"],
        translation: "The restoration proceeded in line with heritage protection guidelines.",
        hint: "'Skladno z' (+ Instrumental) means 'in alignment with'."
      },
      {
        type: "cloze",
        narrative: "The curator warmly praises regional volunteers who restored wooden beams by hand.",
        promptBefore: "Vsak prostovoljec je dragoceno",
        promptAfter: "k ohranitvi dediščine.",
        answer: "prispeval",
        options: ["prispeval", "izognil", "rekel", "kupil"],
        translation: "Every volunteer contributed valuably to preserving heritage.",
        hint: "'Prispevati k' (+ Dative) means 'to contribute to'."
      },
      {
        type: "cloze",
        narrative: "Inside the Friderik Tower, interactive exhibits bring medieval letters vividly to life.",
        promptBefore: "Obiskovalci lahko spoznajo",
        promptAfter: "zgodovino celjskih grofov.",
        answer: "bogato",
        options: ["bogato", "bogata", "bogati", "bogatem"],
        translation: "Visitors can get to know the rich history of the Counts of Celje.",
        hint: "Feminine Accusative singular adjective modifying 'zgodovino'."
      },
      {
        type: "cloze",
        narrative: "As lanterns glow along the watchtower, you note the castle's thriving cultural program.",
        promptBefore: "Celje postaja hitro",
        promptAfter: "središče zgodovinskega turizma.",
        answer: "rastoče",
        options: ["rastoče", "rasti", "rasel", "rast"],
        translation: "Celje is becoming a fast-growing hub of historical tourism.",
        hint: "Neuter active participle 'rastoče' agrees with neuter 'središče'."
      },
      {
        type: "cloze",
        narrative: "Before descending to the old town together, you and Triglavček promise to return for next summer's festival.",
        promptBefore: "Takšna skrb za kulturo krepi",
        promptAfter: "identiteto celotne regije.",
        answer: "skupno",
        options: ["skupno", "skupna", "skupen", "skupnih"],
        translation: "Such care for culture strengthens the shared identity of the whole region.",
        hint: "Feminine Accusative singular adjective matching 'identiteto'."
      }
    ]
  },

  // ================= C1 · ADVANCED LANGUAGE COMPETENCE (4 CHAPTERS) =================
  {
    id: 17,
    tier: "C1",
    chNum: "C1.1",
    title: "Evening in Plečnik's Library",
    slTitle: "C1.1 · Večer v NUK-u",
    summary: "Switch between literary and spoken registers using the supine and pragmatic particles.",
    scenes: [
      {
        type: "cloze",
        narrative: "Sunlight fades across the dark marble columns of Plečnik's library as Triglavček settles quietly beside your notebook.",
        promptBefore: "Pridi hitro",
        promptAfter: ", kaj sem našel v starem časopisu!",
        answer: "pogledat",
        options: ["pogledat", "pogledati", "gledam", "pogledal"],
        translation: "Come take a quick look at what I found in the old newspaper!",
        hint: "Verbs of motion ('pridi') take the supine ending '-t' without final '-i'."
      },
      {
        type: "cloze",
        narrative: "She points to an amusing weather column from fifty years ago and laughs softly.",
        promptBefore: "Danes je res mrzlo —",
        promptAfter: "bo jutri zjutraj že prvi sneg.",
        answer: "menda",
        options: ["menda", "zato", "kljub", "saj"],
        translation: "Today is really cold — supposedly the first snow will already arrive tomorrow morning.",
        hint: "Evidential particle 'menda' ('supposedly / apparently') expresses hearsay nuance."
      },
      {
        type: "cloze",
        narrative: "When you marvel at how packed the grand reading hall stays after nine, she nods warmly.",
        promptBefore: "",
        promptAfter: "veš, kako to gre pred zimskimi izpiti.",
        answer: "Saj",
        options: ["Saj", "Čeprav", "Preden", "Kljub"],
        translation: "You know how it goes before winter exams, after all.",
        hint: "'Saj' appeals to shared background understanding ('after all / as you know')."
      },
      {
        type: "cloze",
        narrative: "Downstairs in the stairwell café, two students switch smoothly between colloquial and formal speech.",
        promptBefore: "V vsakdanjem pogovoru pogosto",
        promptAfter: "krajše oblike, pri izpitu pa knjižni jezik.",
        answer: "rabimo",
        options: ["rabimo", "rabiti", "rabil", "rabijo"],
        translation: "In everyday speech we often use shorter forms, whereas in an exam we use literary language.",
        hint: "1st-person plural present verb ('we use')."
      },
      {
        type: "cloze",
        narrative: "Your partner asks whether you feel like grabbing one last espresso before closing.",
        promptBefore: "Bi šel še",
        promptAfter: "kratko kavo na vogal?",
        answer: "spit",
        options: ["spit", "spiti", "pijem", "pil"],
        translation: "Would you go drink a quick coffee around the corner?",
        hint: "Motion verb 'šel' triggers the supine 'spit' (dropping '-i')."
      },
      {
        type: "cloze",
        narrative: "Realizing you still have an early train, you thank her kindly and decline.",
        promptBefore: "Hvala, ampak najbrž je bolje, da grem",
        promptAfter: "domov.",
        answer: "naravnost",
        options: ["naravnost", "naključno", "menda", "komaj"],
        translation: "Thanks, though it is probably better that I head straight home.",
        hint: "Adverb 'naravnost' means 'straight / directly'."
      },
      {
        type: "cloze",
        narrative: "The librarian dims the tall brass desk lamps while Triglavček tucks safely into your satchel for the night.",
        promptBefore: "Pozno je že, z veseljem grem",
        promptAfter: ".",
        answer: "spat",
        options: ["spat", "spati", "spim", "spal"],
        translation: "It's already late, I'm gladly going to sleep.",
        hint: "Motion verb 'grem' takes the supine 'spat'."
      }
    ]
  },
  {
    id: 18,
    tier: "C1",
    chNum: "C1.2",
    title: "The Research Brief",
    slTitle: "C1.2 · Raziskovalno poročilo",
    summary: "Compress relative clauses into participial attributes and deploy measured academic hedging.",
    scenes: [
      {
        type: "cloze",
        narrative: "In the institute seminar room, you open an executive summary while Triglavček inspects the alpine climate charts.",
        promptBefore: "Lani",
        promptAfter: "podatki jasno kažejo na nov temperaturni trend.",
        answer: "zbrani",
        options: ["zbrani", "zbrati", "zbirajo", "zbranih"],
        translation: "The data collected last year clearly point to a new temperature trend.",
        hint: "Pre-modifying participle 'zbrani' condenses 'podatki, ki so bili zbrani'."
      },
      {
        type: "cloze",
        narrative: "Rather than overstating certainty, the author introduces cautious academic framing.",
        promptBefore: "Najnovejši",
        promptAfter: "raziskave nakazujejo potrebo po prenovi modelov.",
        answer: "izsledki",
        options: ["izsledki", "izsledkov", "razlog", "zveza"],
        translation: "The latest research findings indicate a need to renew the models.",
        hint: "'Izsledki raziskave' is the standard C1 academic noun phrase for findings."
      },
      {
        type: "cloze",
        narrative: "Wait-free verification across neighboring stations adds credibility to the working paper.",
        promptBefore: "Primerjava z dolgotrajnimi",
        promptAfter: "potrjuje zanesljivost uporabljenih meritev.",
        answer: "opazovanji",
        options: ["opazovanji", "opazovanje", "opazovati", "opazoval"],
        translation: "Comparison with long-term observations confirms the reliability of the measurements used.",
        hint: "Instrumental plural of neuter '-nje' nouns ends in '-nji' after 'z'."
      },
      {
        type: "cloze",
        narrative: "At the same time, you acknowledge one methodological limitation honestly in the margin.",
        promptBefore: "Kljub skrbnemu vzorčenju pa ostaja",
        promptAfter: "stopnja merilne negotovosti.",
        answer: "določena",
        options: ["določena", "določen", "določeni", "določeno"],
        translation: "Despite careful sampling, however, a certain degree of measurement uncertainty remains.",
        hint: "Feminine singular Nominative matching 'stopnja'."
      },
      {
        type: "cloze",
        narrative: "In the recommendations section, you propose a prudent next step before budget allocation.",
        promptBefore: "Glede na negotovost bi bilo",
        promptAfter: "oceniti dolgoročna tveganja.",
        answer: "smiselno",
        options: ["smiselno", "prepovedano", "pozno", "jasno"],
        translation: "Given the uncertainty, it would be advisable to assess long-term risks.",
        hint: "'Bi bilo smiselno...' means 'it would be advisable to'."
      },
      {
        type: "cloze",
        narrative: "Your co-author suggests circulating the draft to external reviewers for peer feedback.",
        promptBefore: "Neodvisna recenzija bo",
        promptAfter: "k še večji jasnosti končnega besedila.",
        answer: "pripomogla",
        options: ["pripomogla", "pripomogel", "pripomoči", "pomaga"],
        translation: "Independent review will contribute to even greater clarity of the final text.",
        hint: "Feminine future '-la' participle agreeing with 'recenzija'."
      },
      {
        type: "cloze",
        narrative: "With Triglavček stamping his tiny wax seal on the cover sheet, you verify empirical evidence backs every conclusion.",
        promptBefore: "Stališče smo podrobno",
        promptAfter: "z neodvisnimi dokazi.",
        answer: "utemeljili",
        options: ["utemeljili", "izognili", "poslali", "prebrali"],
        translation: "We substantiated our position in detail with independent evidence.",
        hint: "'Utemeljiti stališče' means to back up a stance with rigorous arguments."
      }
    ]
  },
  {
    id: 19,
    tier: "C1",
    chNum: "C1.3",
    title: "Market Idioms in Ptuj",
    slTitle: "C1.3 · Frazemi na Ptujskem sejmu",
    summary: "Weave vivid Slovene idioms naturally into lively street conversations.",
    scenes: [
      {
        type: "cloze",
        narrative: "Wandering through Slovenia's oldest town, Ptuj, you and Triglavček meet an antique book dealer known for blunt honesty.",
        promptBefore: "Mojster vedno pove svoje mnenje brez",
        promptAfter: "na jeziku.",
        answer: "dlake",
        options: ["dlake", "besede", "strahu", "misli"],
        translation: "The master always states his opinion without mincing words.",
        hint: "Idiom: 'brez dlake na jeziku' (lit. without a hair on the tongue)."
      },
      {
        type: "cloze",
        narrative: "He warns shoppers never to buy sealed crates without inspecting the binding inside first.",
        promptBefore: "Najprej poglej notri, da ne kupiš",
        promptAfter: "v žaklju!",
        answer: "mačka",
        options: ["mačka", "ključa", "knjige", "čaja"],
        translation: "Look inside first so you don't buy a pig (cat) in a poke!",
        hint: "In Slovene, you buy a 'maček v žaklju' (animate Accusative 'mačka')."
      },
      {
        type: "cloze",
        narrative: "Over tea, he recalls how skeptical neighbors initially discouraged his restoration shop.",
        promptBefore: "Nekateri tekmeci so nam sprva metali",
        promptAfter: "pod noge.",
        answer: "polena",
        options: ["polena", "kamenje", "knjige", "mize"],
        translation: "At first some rivals threw obstacles (logs) in our path.",
        hint: "Idiom 'metati polena pod noge' means to sabotage / hinder someone."
      },
      {
        type: "cloze",
        narrative: "Fortunately, persistence paid off, and the family bookshop steadily regained its footing.",
        promptBefore: "Po napornih letih je knjigarna končno prišla na",
        promptAfter: "vejo.",
        answer: "zeleno",
        options: ["zeleno", "modro", "visoko", "staro"],
        translation: "After demanding years, the bookshop finally prospered (got on the green branch).",
        hint: "Idiom: 'priti na zeleno vejo'."
      },
      {
        type: "cloze",
        narrative: "He laughs when spotting a careless repair on an old atlas, reminding you that rushing backfires.",
        promptBefore: "Po toči zvoniti je",
        promptAfter: ", zato raje preveri dvakrat.",
        answer: "prepozno",
        options: ["prepozno", "prezgodaj", "enostavno", "koristno"],
        translation: "It is too late to ring bells after hail has fallen, so better check twice.",
        hint: "Proverbial idiom: 'Po toči zvoniti je prepozno'."
      },
      {
        type: "cloze",
        narrative: "Hearing about your Slovene oral exam tomorrow, the dealer smiles at Triglavček and wishes you warm success.",
        promptBefore: "Zjutraj bomo vsi držali",
        promptAfter: "zate, saj si veliko vadil!",
        answer: "pesti",
        options: ["pesti", "dlani", "knjige", "oči"],
        translation: "In the morning we will all keep our fingers (fists) crossed for you, since you practiced hard!",
        hint: "Slovene 'keep fingers crossed' is 'držati pesti'."
      },
      {
        type: "cloze",
        narrative: "You shake his hand gratefully, reflecting on the patience behind genuine fluency.",
        promptBefore: "Hvala, saj veste —",
        promptAfter: "dela mojstra!",
        answer: "vaja",
        options: ["vaja", "sreča", "beseda", "pot"],
        translation: "Thank you — you know, practice makes the master!",
        hint: "Timeless Slovene proverb: 'Vaja dela mojstra'."
      }
    ]
  },
  {
    id: 20,
    tier: "C1",
    chNum: "C1.4",
    title: "The Editorial Desk Debate",
    slTitle: "C1.4 · Uredniški sestanek",
    summary: "Edit institutional briefs using executive Slovene terminology and causal precision.",
    scenes: [
      {
        type: "cloze",
        narrative: "Around the editorial table in Ljubljana, Triglavček helps straighten a thick policy report awaiting final print approval.",
        promptBefore: "Tako zapleten družbeni pojav zahteva",
        promptAfter: "obravnavo vseh vidikov.",
        answer: "celostno",
        options: ["celostno", "kratko", "površno", "tiho"],
        translation: "Such a complex social phenomenon demands comprehensive treatment of all aspects.",
        hint: "Feminine Accusative 'celostno obravnavo' means holistic/comprehensive treatment."
      },
      {
        type: "cloze",
        narrative: "When a reviewer questions the evidence behind a chart, the lead editor cites the regression.",
        promptBefore: "Statistika je razkrila jasno",
        promptAfter: "zvezo med obema pojavoma.",
        answer: "vzročno-posledično",
        options: ["vzročno-posledično", "počasno", "narečno", "slučajno"],
        translation: "Statistics revealed a clear causal link between the two phenomena.",
        hint: "Compound adjective 'vzročno-posledična zveza' denotes causality."
      },
      {
        type: "cloze",
        narrative: "A legal advisor reminds the room that terminology must stay consistent across chapters.",
        promptBefore: "Pojme je treba definirati",
        promptAfter: ", da ne pride do napačnih razlag.",
        answer: "nedvoumno",
        options: ["nedvoumno", "slučajno", "površno", "tiho"],
        translation: "Terms must be defined unambiguously so no misinterpretations arise.",
        hint: "Adverb 'nedvoumno' means 'unambiguously / clearly'."
      },
      {
        type: "cloze",
        narrative: "You propose adding a concise executive summary so busy readers grasp core points at once.",
        promptBefore: "Uvodni povzetek naj bo hkrati",
        promptAfter: "in vsebinsko natančen.",
        answer: "jedrnat",
        options: ["jedrnat", "dolg", "nejasen", "okoren"],
        translation: "Let the opening summary be both concise and substantively accurate.",
        hint: "'Jedrnat' means pithy / concise (to the core 'jedro')."
      },
      {
        type: "cloze",
        narrative: "Before circulating the printed brief to partner ministries, one legal formality remains.",
        promptBefore: "Pred objavo potrebujemo še pisno",
        promptAfter: "vseh sodelujočih avtorjev.",
        answer: "soglasje",
        options: ["soglasje", "mnenje", "vprašanje", "poročilo"],
        translation: "Before publication we still need written consent from all contributing authors.",
        hint: "'Pisno soglasje' is formal written consent."
      },
      {
        type: "cloze",
        narrative: "Once the proofs are signed, the coordinator prepares the official distribution cover sheet.",
        promptBefore: "Gradivo je pripravljeno v",
        promptAfter: "z uredniškimi standardi zavoda.",
        answer: "skladu",
        options: ["skladu", "primeru", "obsegu", "okviru"],
        translation: "The material has been prepared in accordance with the institute's editorial standards.",
        hint: "'V skladu z' (+ Instrumental) means 'in accordance with'."
      },
      {
        type: "cloze",
        narrative: "The secretary attaches a routing note while Triglavček grins proudly at your polished editorial team.",
        promptBefore: "Dokument pošiljamo vsem oddelkom v",
        promptAfter: "in ravnanje.",
        answer: "vednost",
        options: ["vednost", "hvalo", "pomoč", "prilogo"],
        translation: "We are sending the document to all departments for information and action.",
        hint: "Executive set phrase: 'v vednost in ravnanje'."
      }
    ]
  },

  // ================= C2 · NEAR-NATIVE MASTERY (4 CHAPTERS) =================
  {
    id: 21,
    tier: "C2",
    chNum: "C2.1",
    title: "Voices Across Seven Regions",
    slTitle: "C2.1 · Sedem narečnih baz",
    summary: "Recognize regional lexicon, pitch accent, and sociolect shifts across Slovenia.",
    scenes: [
      {
        type: "cloze",
        narrative: "Along a hut porch below Triglav, Triglavček greets hikers from across seven Slovene regions over hot jota.",
        promptBefore: "Čeprav je Slovenija majhna, slovi po izjemni",
        promptAfter: "raznolikosti.",
        answer: "narečni",
        options: ["narečni", "kratki", "enaki", "tihi"],
        translation: "Although Slovenia is small, it is renowned for extraordinary dialectal diversity.",
        hint: "Feminine Locative adjective 'narečni' modifies 'raznolikosti'."
      },
      {
        type: "cloze",
        narrative: "Two cheerful mountaineers from Maribor wave you over with a classic Styrian greeting.",
        promptBefore: "»",
        promptAfter: ", pubec, a greš z nama na vrh?« sta zaklicala Štajerca.",
        answer: "Čuj",
        options: ["Čuj", "Prosim", "Menda", "Vendar"],
        translation: "'Hey lad, are you coming to the summit with the two of us?' the two Styrians called out.",
        hint: "'Čuj, pubec' is the hallmark Styrian informal greeting."
      },
      {
        type: "cloze",
        narrative: "A hiker from Piran describes how her family preserves warm coastal terms at home.",
        promptBefore: "Pri nas na Primorskem še vedno rečemo",
        promptAfter: "in nono.",
        answer: "nona",
        options: ["nona", "teta", "sestra", "hči"],
        translation: "Back home in Primorska we still say 'nona' and 'nono' (grandma and grandpa).",
        hint: "Romance-influenced Coastal Slovene uses 'nona / nono'."
      },
      {
        type: "cloze",
        narrative: "Someone from Ljubljana laughs about how everyday urban speech softens final vowels.",
        promptBefore: "V pogovorni slovenščini pogosto",
        promptAfter: "nenaglašene samoglasnike, kadar hitro govorimo.",
        answer: "izpustimo",
        options: ["izpustimo", "dodamo", "podaljšamo", "napišemo"],
        translation: "In spoken Slovene we often drop unstressed vowels when speaking fast.",
        hint: "'Izpustiti' means to omit / drop (as in 'govort' vs. 'govoriti')."
      },
      {
        type: "cloze",
        narrative: "From Prekmurje in the far east, a botanist explains how open vowels color local folk songs.",
        promptBefore: "Vsaka pokrajina ohranja svoj",
        promptAfter: "zven in edinstveno besedišče.",
        answer: "značilni",
        options: ["značilni", "značilno", "značilna", "značilnih"],
        translation: "Each region preserves its characteristic ring and unique vocabulary.",
        hint: "Masculine Accusative singular adjective modifying 'zven'."
      },
      {
        type: "cloze",
        narrative: "Yet whenever a mountaineer writes an official report, local dialect yields gracefully to standard norm.",
        promptBefore: "Pri javnem nastopu pa vsi upoštevamo",
        promptAfter: "knjižno izreko.",
        answer: "enotno",
        options: ["enotno", "enotni", "enoten", "enotnem"],
        translation: "In public address, however, we all follow a unified literary pronunciation.",
        hint: "Feminine Accusative singular adjective modifying 'izreko'."
      },
      {
        type: "cloze",
        narrative: "Triglavček beams as you effortlessly appreciate C2 nuance across central, coastal, and alpine speakers.",
        promptBefore: "Pravi mojster suvereno prehaja med knjižnim in pogovornim",
        promptAfter: ".",
        answer: "jezikom",
        options: ["jezikom", "jezik", "jezika", "jeziku"],
        translation: "A true master transitions effortlessly between literary and spoken language.",
        hint: "Preposition 'med' (between) triggers Instrumental '-om' ('jezikom')."
      }
    ]
  },
  {
    id: 22,
    tier: "C2",
    chNum: "C2.2",
    title: "Information Structure & Poet's Focus",
    slTitle: "C2.2 · Členitev po aktualnosti",
    summary: "Shape theme–rheme focus and rhetorical cadence with near-native word-order intuition.",
    scenes: [
      {
        type: "cloze",
        narrative: "Examining Ivan Cankar's prose beside Triglavček, you trace how new focus lands cleanly at the end.",
        promptBefore: "To znamenito knjigo je napisal",
        promptAfter: "Cankar, ne kdo drug.",
        answer: "prav",
        options: ["prav", "že", "tudi", "pač"],
        translation: "This famous book was written by Cankar himself, nobody else.",
        hint: "Focus particle 'prav' sharpens end-focus on the new rheme ('jedro')."
      },
      {
        type: "cloze",
        narrative: "Notice how putting known context first shifts subtle emotional emphasis without extra words.",
        promptBefore: "Vrstni red besed v slovenščini ni naključen, temveč",
        promptAfter: "pomenski poudarek stavka.",
        answer: "usmerja",
        options: ["usmerja", "briše", "skriva", "ustavlja"],
        translation: "Word order in Slovene is not random, rather it directs the semantic emphasis of a sentence.",
        hint: "'Usmerjati poudarek' means to direct emphasis."
      },
      {
        type: "cloze",
        narrative: "Over coffee, a literary critic explains what elevates living prose above rigid translation.",
        promptBefore: "Takšen slog zahteva",
        promptAfter: "občutek za ritem stavka.",
        answer: "pretanjen",
        options: ["pretanjen", "kratek", "hiter", "glasen"],
        translation: "Such style demands a refined intuition for sentence rhythm.",
        hint: "Collocation: 'pretanjen občutek' (refined / subtle intuition)."
      },
      {
        type: "cloze",
        narrative: "Turning to Srečko Kosovel's Karst verses, you hear how terse imagery rings like percussion.",
        promptBefore: "Pesem navdušuje s svojo",
        promptAfter: "večplastnostjo in tihim uporom.",
        answer: "metaforično",
        options: ["metaforično", "navadno", "vsakdanjo", "prazno"],
        translation: "The poem impresses with its metaphorical multilayeredness and quiet defiance.",
        hint: "Instrumental feminine '-o' matches 'večplastnostjo' after 's'."
      },
      {
        type: "cloze",
        narrative: "Every pause between stanzas leaves room for the reader's imagination to complete the image.",
        promptBefore: "Včasih največ pove prav",
        promptAfter: ", kar ostane neizrečeno.",
        answer: "tisto",
        options: ["tisto", "tisti", "tista", "tega"],
        translation: "Sometimes precisely that which remains unspoken says the most.",
        hint: "Neuter demonstrative pronoun 'tisto' pairs with relative 'kar'."
      },
      {
        type: "cloze",
        narrative: "At the lecture's climax, the speaker leans forward with a pointed question to the hall.",
        promptBefore: "Govornik je z",
        promptAfter: "vprašanjem pritegnil celotno občinstvo.",
        answer: "retoričnim",
        options: ["retoričnim", "tiho", "enostavnim", "hitrim"],
        translation: "The speaker engaged the entire audience with a rhetorical question.",
        hint: "Neuter Instrumental '-im' matches 'vprašanjem' after 'z'."
      },
      {
        type: "cloze",
        narrative: "Walking into the cool Ljubljana evening with Triglavček glowing beside you, you feel cadence shapes persuasion as much as lexicon.",
        promptBefore: "Prava moč jezika se razodene v",
        promptAfter: "sozvočju misli in besede.",
        answer: "skladnem",
        options: ["skladnem", "glasnem", "naključnem", "togem"],
        translation: "The true power of language reveals itself in the harmonious accord of thought and word.",
        hint: "Neuter Locative adjective '-em' agrees with 'sozvočju' after 'v'."
      }
    ]
  },
  {
    id: 23,
    tier: "C2",
    chNum: "C2.3",
    title: "Midnight Ink & Irony",
    slTitle: "C2.3 · Med vrsticami",
    summary: "Decode subtle pragmatics, irony, and polished essay craft.",
    scenes: [
      {
        type: "cloze",
        narrative: "Over midnight tea, Triglavček taps his pen beside a Saturday column where calm verbs conceal sharp critique.",
        promptBefore: "Če želiš razumeti pravi ton članka, moraš brati med",
        promptAfter: ".",
        answer: "vrsticami",
        options: ["vrsticami", "besedami", "knjigami", "stranmi"],
        translation: "If you want to grasp the article's true tone, you must read between the lines.",
        hint: "Idiom: 'brati med vrsticami' (Instrumental plural '-ami')."
      },
      {
        type: "cloze",
        narrative: "Your mentor circles an understated adverb that flips praise into dry irony.",
        promptBefore: "Navidezna pohvala v besedilu pravzaprav",
        promptAfter: "prikrito kritiko avtorja.",
        answer: "skriva",
        options: ["skriva", "potrjuje", "briše", "slavi"],
        translation: "The apparent praise in the text actually conceals the author's veiled critique.",
        hint: "'Skrivati' means 'to hide / conceal'."
      },
      {
        type: "cloze",
        narrative: "Turning to your own draft, she highlights passages where transitions glide effortlessly.",
        promptBefore: "Njen esej odlikuje izjemno",
        promptAfter: "slog brez odvečnih mašil.",
        answer: "izpiljen",
        options: ["izpiljen", "neroden", "nejasen", "suhoparen"],
        translation: "Her essay is distinguished by an extraordinarily honed style without excess filler.",
        hint: "'Izpiljen slog' means finely polished / honed style."
      },
      {
        type: "cloze",
        narrative: "Together you replace two borrowed buzzwords with crisp native Slovene expressions.",
        promptBefore: "Namesto praznih tujk raje poiščiva",
        promptAfter: "domačo ustreznico.",
        answer: "natančno",
        options: ["natančno", "dolgo", "tuja", "naključno"],
        translation: "Instead of empty loanwords let's rather find a precise native equivalent.",
        hint: "Feminine Accusative singular adjective modifying 'ustreznico'."
      },
      {
        type: "cloze",
        narrative: "She notes how shared care for clear expression strengthens public trust over time.",
        promptBefore: "Skrb za",
        promptAfter: "kulturo bogati celotno skupnost.",
        answer: "jezikovno",
        options: ["jezikovno", "kratko", "zunanjo", "naključno"],
        translation: "Care for language cultivation enriches the entire community.",
        hint: "Collocation: 'jezikovna kultura' (Accusative '-o' after 'za')."
      },
      {
        type: "cloze",
        narrative: "By midnight, only the sharpest arguments survive your final editing pass.",
        promptBefore: "Šele",
        promptAfter: "analiza razkrije skrite pomenske vzorce.",
        answer: "poglobljena",
        options: ["poglobljena", "površna", "hitra", "slučajna"],
        translation: "Only an in-depth analysis reveals hidden patterns of meaning.",
        hint: "'Poglobljena analiza' means in-depth analysis."
      },
      {
        type: "cloze",
        narrative: "Closing the notebook as Triglavček nods in admiration, you see how patient editing turns raw ideas into lasting prose.",
        promptBefore: "Vsaka tehtna misel zasluži jasno",
        promptAfter: "in premišljeno obliko.",
        answer: "strukturo",
        options: ["strukturo", "zmedo", "oviro", "napako"],
        translation: "Every weighty thought deserves a clear structure and deliberate form.",
        hint: "Feminine Accusative singular after 'zasluži' ends in '-o'."
      }
    ]
  },
  {
    id: 24,
    tier: "C2",
    chNum: "C2.4",
    title: "Aljaž Tower Summit",
    slTitle: "C2.4 · Vrh Triglava: sinteza in pregovori",
    summary: "Celebrate native-level synthesis and timeless Slovene proverbs atop Mount Triglav.",
    scenes: [
      {
        type: "cloze",
        narrative: "Above a sea of silver clouds at 2,864 meters, Triglavček perches proudly beside Aljaž Tower.",
        promptBefore: "Resnično jezikovno mojstrstvo je neločljivo povezano z medkulturno",
        promptAfter: ".",
        answer: "zmožnostjo",
        options: ["zmožnostjo", "oviro", "tišino", "napako"],
        translation: "True linguistic mastery is inseparably linked with intercultural competence.",
        hint: "'Zmožnost' takes Instrumental '-jo' after 'z'."
      },
      {
        type: "cloze",
        narrative: "Opening the bronze summit ledger, you read an engraving celebrating patient persistence.",
        promptBefore: "Brez muje se še",
        promptAfter: "ne obuje.",
        answer: "čevelj",
        options: ["čevelj", "klobuk", "plašč", "nahrbtnik"],
        translation: "Without effort, not even a shoe puts itself on.",
        hint: "Classic Slovene proverb: 'Brez muje se še čevelj ne obuje.'"
      },
      {
        type: "cloze",
        narrative: "Below it, an alpine guide inscribed the proverb praising early rising and preparation.",
        promptBefore: "Kdor prej pride, prej",
        promptAfter: ".",
        answer: "melje",
        options: ["melje", "spi", "pade", "molči"],
        translation: "First come, first served (lit. Whoever arrives first grinds first).",
        hint: "Village mill proverb: 'Kdor prej pride, prej melje'."
      },
      {
        type: "cloze",
        narrative: "On the facing page, a choir from Bohinj added a proverb reminding travelers to speak kindly.",
        promptBefore: "Lepa beseda lepo",
        promptAfter: "najde.",
        answer: "mesto",
        options: ["mesto", "hišo", "pot", "kavo"],
        translation: "A kind word finds a kind welcome (place).",
        hint: "Classic Slovene saying: 'Lepa beseda lepo mesto najde'."
      },
      {
        type: "cloze",
        narrative: "Triglavček recalls every town you visited—from Dragon Bridge and Bled to Piran and Ptuj.",
        promptBefore: "Vsako srečanje na poti nam je odprlo novo",
        promptAfter: "v svet slovenščine.",
        answer: "okno",
        options: ["okno", "steno", "streho", "ključ"],
        translation: "Every encounter on the road opened a new window into the world of Slovene.",
        hint: "Neuter Accusative singular matching 'novo' is 'okno'."
      },
      {
        type: "cloze",
        narrative: "Even from the highest peak in Slovenia, you know language learning stays a joyful lifelong journey.",
        promptBefore: "Več jezikov ko znaš, več",
        promptAfter: ".",
        answer: "veljaš",
        options: ["veljaš", "sprašuješ", "čakaš", "iščeš"],
        translation: "The more languages you know, the more you are worth.",
        hint: "Famous Slovene proverb: 'Več jezikov znaš, več veljaš'."
      },
      {
        type: "cloze",
        narrative: "You sign your own name below Triglavček's clawprint with three timeless words.",
        promptBefore: "Vaja dela",
        promptAfter: "— iskrene čestitke za mojstrstvo!",
        answer: "mojstra",
        options: ["mojstra", "učenca", "gosta", "potnika"],
        translation: "Practice makes the master — sincere congratulations on your mastery!",
        hint: "'Vaja dela mojstra' (Genitive/Accusative 'mojstra')."
      }
    ]
  }
];