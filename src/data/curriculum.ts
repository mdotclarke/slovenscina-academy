import type { CEFRTier, CurriculumModule } from "../types";

export const CEFR_LEVELS: { code: CEFRTier; name: string; sl: string; desc: string }[] = [
  { code: "A1", name: "Beginner Foundations", sl: "Vstopna raven", desc: "Alphabet, pronunciation, gender, dual, basic cases, present tense & everyday survival." },
  { code: "A2", name: "Elementary Communication", sl: "Preživetvena raven", desc: "Full 6-case system, past/future tenses, conditional, imperative, verb aspect & comparison." },
  { code: "B1", name: "Independent Communication", sl: "Sporazumevalni prag", desc: "Complex case selection, advanced dual, verb classes, clitic clusters, relative & conditional clauses." },
  { code: "B2", name: "Upper-Intermediate Proficiency", sl: "Višja raven", desc: "Passive & participle structures, verbal nouns, nuanced aspect pairs, formal discourse & argumentation." },
  { code: "C1", name: "Advanced Competence", sl: "Raven učinkovitosti", desc: "Stylistic register shifts, complex syntax, idioms, academic & professional Slovene precision." },
  { code: "C2", name: "Near-Native Mastery", sl: "Mojstrstvo", desc: "Literary nuance, dialectal awareness, subtle pragmatic particles, rhetoric & native-level synthesis." }
];

// ================= COMPREHENSIVE A1–C2 CURRICULUM (64 MODULES) =================

const RAW_L: any[] = [
  {
    id: 1, tier: "A1", lvl: "A1 · Beginner Foundations", e: "🔤", t: "Alphabet, Pronunciation & Greetings", sl: "Abeceda, izgovorjava in pozdravi", tag: "pronunciation", dur: "12 min",
    desc: "Master the 25-letter Slovene alphabet, special characters (č, š, ž), and formal vs. informal greetings.",
    lessons: [
      { id: "1.1", title: "The Slovene Alphabet & Stress", summary: "Č, š, ž, vowel reduction, and stress patterns." },
      { id: "1.2", title: "Formal (vi) vs. Informal (ti) Greetings", summary: "Polite vs. casual greetings across the day." }
    ],
    g: {
      t: "Phonetics & The ti / vi Distinction",
      h: "<p>Slovene uses 25 letters (no q, w, x, y in native words). Key consonants: <b>č</b> (ch as in <i>church</i>), <b>š</b> (sh as in <i>shoe</i>), <b>ž</b> (zh as in <i>measure</i>), <b>c</b> (ts as in <i>cats</i>), and <b>j</b> (y as in <i>yes</i>).</p><p>Use <b>ti</b> with friends, children, and peers; use <b>vi</b> with strangers, elders, and in shops or offices.</p>"
    },
    w: [
      ["Živjo", "Hi / Bye (informal)", "ZHEEV-yo", "", "Živjo, kako si?", "Hi, how are you?"],
      ["Dober dan", "Good day (formal)", "DO-ber dahn", "", "Dober dan, gospod Novak.", "Good day, Mr Novak."],
      ["Dobro jutro", "Good morning", "DOH-bro YOO-tro", "", "Dobro jutro! Želite kavo?", "Good morning! Would you like coffee?"],
      ["Dober večer", "Good evening", "DO-ber VEH-cher", "", "Dober večer, dobrodošli.", "Good evening, welcome."],
      ["Nasvidenje", "Goodbye (formal)", "nah-svee-DEN-yeh", "", "Hvala in nasvidenje!", "Thank you and goodbye!"],
      ["Adijo", "Bye (informal)", "AH-dee-yo", "", "Adijo, se vidimo jutri!", "Bye, see you tomorrow!"],
      ["Hvala lepa", "Thank you very much", "HVAH-lah LEH-pa", "", "Najlepša hvala za pomoč.", "Thank you very much for your help."],
      ["Prosim / Izvolite", "Please / Here you are", "PRO-seem / eez-VO-lee-teh", "", "Izvolite, vaša kava.", "Here you are, your coffee."]
    ],
    lab: {
      dialogue: [
        ["Dobro jutro! Kako ste danes?", "Good morning! How are you today?"],
        ["Dobro jutro, gospod Novak! Hvala, dobro sem. Pa vi?", "Good morning, Mr Novak! Thanks, I am well. And you?"],
        ["Tudi jaz sem zelo dobro. Izvolite, vaša kava.", "I am also very well. Here you are, your coffee."],
        ["Hvala lepa! Želim vam lep dan in nasvidenje!", "Thank you very much! I wish you a nice day and goodbye!"]
      ],
      reading: "Zjutraj v kavarni v Ljubljani rečemo «Dobro jutro» in «Dober dan». Ko dobimo kavo, vljudno rečemo «Hvala lepa». Prijatelju rečemo «Živjo» in «Adijo», v pisarni ali trgovini pa vedno «Nasvidenje».",
      prompt: "Practise greeting both a close friend (using Živjo / Kako si?) and a shopkeeper or neighbour (using Dober dan / Kako ste?) aloud.",
      pron: "Keep č crisp (like 'ch' in church), š soft ('sh'), and ž voiced ('s' in measure). Note that c is always 'ts' as in cats, never 'k'.",
      culture: "Slovenes switch cleanly between 'ti' and 'vi'. Saying 'Dober dan' when entering small shops or bakeries and 'Nasvidenje' when leaving is a warmly appreciated everyday habit."
    }
  },
  {
    id: 2, tier: "A1", lvl: "A1 · Beginner Foundations", e: "🙋", t: "Pronouns & Verb 'biti' (To Be)", sl: "Zaimki in glagol biti", tag: "biti", dur: "14 min",
    desc: "Personal pronouns across singular, dual, and plural, plus affirmative and negated forms of 'biti'.",
    lessons: [
      { id: "2.1", title: "Personal Pronouns & Singular/Dual/Plural", summary: "Jaz, ti, on/ona, midva, mi, vi, oni." },
      { id: "2.2", title: "Affirmative & Negated 'biti' + Introductions", summary: "Sem / nisem and introducing origin & language." }
    ],
    g: {
      t: "Verb to be: biti (Affirmative & Negative)",
      h: "<table><tr><th>Person</th><th>Singular</th><th>Dual (2)</th><th>Plural (3+)</th></tr><tr><td>1st</td><td>jaz <b>sem</b> (nisem)</td><td>midva/medve <b>sva</b></td><td>mi/me <b>smo</b></td></tr><tr><td>2nd</td><td>ti <b>si</b> (nisi)</td><td>vidva/vedve <b>sta</b></td><td>vi/ve <b>ste</b></td></tr><tr><td>3rd</td><td>on/ona/ono <b>je</b> (ni)</td><td>onadva/onidve <b>sta</b></td><td>oni/one/ona <b>so</b></td></tr></table><p>Subject pronouns are normally dropped unless emphasized: <b>Sem iz Slovenije, nisem iz Avstrije.</b></p>"
    },
    w: [
      ["jaz / midva / mi", "I / we two / we all", "yaz / MEED-va / mee", "", "Midva sva v Ljubljani.", "The two of us are in Ljubljana."],
      ["Ime mi je …", "My name is …", "EE-meh mee yeh", "", "Ime mi je Maja.", "My name is Maja."],
      ["Od kod ste?", "Where are you from? (formal)", "od kod steh", "", "Od kod ste? — Iz Irske.", "Where are you from? — From Ireland."],
      ["nisem / nisi / ni", "I am not / you aren't / is not", "NEE-sem / NEE-see / nee", "", "Danes nisem v pisarni.", "Today I am not in the office."],
      ["Živim v Sloveniji.", "I live in Slovenia.", "ZHEE-veem v slo-VEH-nee-yee", "", "Živim v centru Ljubljane.", "I live in the center of Ljubljana."],
      ["Govorim malo slovensko.", "I speak a little Slovene.", "go-VO-reem MAH-lo slo-VEN-sko", "", "Učim se slovensko vsak dan.", "I learn Slovene every day."]
    ],
    lab: {
      dialogue: [
        ["Živjo! Jaz sem Luka. Kako ti je ime?", "Hi! I am Luka. What is your name?"],
        ["Ime mi je Ana. Od kod si, Luka?", "My name is Ana. Where are you from, Luka?"],
        ["Sem iz Maribora, ampak zdaj živim v Ljubljani.", "I am from Maribor, but now I live in Ljubljana."],
        ["Odlično! Govoriš zelo lepo slovensko.", "Great! You speak Slovene very nicely."]
      ],
      reading: "Sem Maja in živim v centru Ljubljane. Danes nisem v pisarni, ampak sem doma s prijateljem. Midva sva zelo vesela, ker govoriva malo slovensko in se učiva nove besede vsak dan.",
      prompt: "Introduce yourself in 4 sentences: state your name, where you are from, where you live now, and how much Slovene you speak.",
      pron: "Remember that 'sem' is short and light, and in negation (nisem, nisi, ni) stress stays firmly on 'ni-'. Always say 'Ime mi je...' rather than translating word-for-word.",
      culture: "Because Slovene conjugates verbs clearly for person and dual number, dropping 'jaz/ti/midva' sounds much more natural than repeating pronouns in every clause."
    }
  },
  {
    id: 3, tier: "A1", lvl: "A1 · Beginner Foundations", e: "⚖️", t: "Noun Gender, Dual & The 6 Cases Intro", sl: "Spol, dvojina in uvod v sklone", tag: "gender", dur: "16 min",
    desc: "Understand masculine, feminine, and neuter nouns, the dual number, and an overview of all 6 cases.",
    lessons: [
      { id: "3.1", title: "Masculine, Feminine & Neuter Nouns", summary: "Identifying gender by noun ending and matching adjectives." },
      { id: "3.2", title: "Singular, Dual & Plural + 6 Cases Map", summary: "How nouns change for 1, 2, 3–4, and 5+ items." }
    ],
    g: {
      t: "Three Genders & Number Scaling",
      h: "<p><b>Gender:</b> Consonant = Masculine (<i>čaj, stol</i>), <b>-a</b> = Feminine (<i>kava, miza</i>), <b>-o/-e</b> = Neuter (<i>mleko, morje</i>).</p><table><tr><th>Count</th><th>Masculine (čaj)</th><th>Feminine (kava)</th><th>Neuter (mesto)</th></tr><tr><td>1 (Sg.)</td><td>en čaj</td><td>ena kava</td><td>eno mesto</td></tr><tr><td>2 (Dual)</td><td>dva čaja</td><td>dve kavi</td><td>dve mesti</td></tr><tr><td>3–4 (Pl.)</td><td>trije čaji</td><td>tri kave</td><td>tri mesta</td></tr><tr><td>5+ (Gen. Pl.)</td><td>pet čajev</td><td>pet kav</td><td>pet mest</td></tr></table>"
    },
    w: [
      ["dober čaj", "good tea (m.)", "DO-ber chai", "m", "To je zelo dober čaj.", "This is very good tea."],
      ["dobra kava", "good coffee (f.)", "DO-bra KAH-va", "f", "Dve dobri kavi, prosim.", "Two good coffees, please."],
      ["dobro mleko", "good milk (n.)", "DO-bro MLEH-ko", "n", "Sveže domače mleko.", "Fresh local milk."],
      ["miza / stol", "table (f.) / chair (m.)", "MEE-za / stol", "", "Miza je pri oknu.", "The table is by the window."],
      ["dva / dve", "two (m / f, n)", "dvah / dveh", "", "Imam dva brata in dve sestri.", "I have two brothers and two sisters."],
      ["pet kav", "five coffees (Gen. Pl.)", "pet kahv", "", "Naročili smo pet kav.", "We ordered five coffees."]
    ],
    lab: {
      dialogue: [
        ["Dober dan! Imate prosto mizo za dva?", "Good day! Do you have a free table for two?"],
        ["Seveda, tista miza pri oknu je prosta.", "Of course, that table by the window is free."],
        ["Super! Prosim dva čaja in dve dobri kavi.", "Great! Two teas and two good coffees, please."],
        ["Takoj prinesem. Želite tudi sveže mleko?", "I will bring them right away. Would you like fresh milk too?"]
      ],
      reading: "Pri oknu stojijo ena miza in štirje stoli. Na mizi sta dva vroča čaja, dve kavi in malo domačega mleka. Za sosednjo mizo pa sedi velika skupina in pije pet kav.",
      prompt: "Look around your room and name 3 items with matching 'dober / dobra / dobro' adjectives, then count two of each using 'dva / dve'.",
      pron: "Notice 'dva' pairs with masculine nouns (dva čaja), while 'dve' covers both feminine and neuter (dve kavi, dve mesti). Keep the final -i in 'dve kavi' clear.",
      culture: "The dual number (dvojina) is one of Slovenia's proudest linguistic treasures—speakers naturally distinguish 'just the two of us' from larger groups in daily speech and love songs."
    }
  },
  {
    id: 4, tier: "A1", lvl: "A1 · Beginner Foundations", e: "☕", t: "Food, Drink, Shopping & Accusative", sl: "Hrana, pijača in nakupovanje", tag: "accusative", dur: "15 min",
    desc: "Order in cafés and restaurants, shop at markets, and use the accusative & genitive cases.",
    lessons: [
      { id: "4.1", title: "Ordering Food & Drink (Accusative -o)", summary: "Rad/rada bi + direct object endings." },
      { id: "4.2", title: "At the Market & Grocery Store", summary: "Quantities, prices, card vs. cash." }
    ],
    g: {
      t: "Accusative Object (-o) & Partitive Genitive",
      h: "<p>When ordering or buying a feminine noun (-a), change <b>-a → -o</b>: <i>Rad bi <b>kavo</b>, <b>vodo</b> in <b>juho</b>.</i> Masculine inanimate and neuter nouns stay unchanged: <i><b>čaj, kruh, sir, mleko</b></i>.</p>"
    },
    w: [
      ["Eno kavo, prosim.", "One coffee, please.", "EH-no KAH-vo PRO-seem", "", "Rada bi eno belo kavo.", "I’d like one white coffee."],
      ["kruh in sir", "bread and cheese", "krooh een seer", "", "Kupim svež kruh in domači sir.", "I buy fresh bread and local cheese."],
      ["sadje in zelenjava", "fruit and vegetables", "SAHD-yeh een zeh-len-YAH-va", "", "Na tržnici kupujemo sadje.", "At the market we buy fruit."],
      ["Koliko stane?", "How much does it cost?", "KO-lee-ko STAH-neh", "", "Oprostite, koliko stane to?", "Excuse me, how much does this cost?"],
      ["Plačam s kartico.", "I’ll pay by card.", "PLAH-cham s KAR-tee-tso", "", "Ali lahko plačam z gotovino?", "Can I pay with cash?"],
      ["Račun, prosim.", "The bill, please.", "RAH-choon PRO-seem", "", "Lahko dobim račun, prosim?", "Could I get the bill, please?"]
    ],
    lab: {
      dialogue: [
        ["Dober dan, kaj želite?", "Good day, what would you like?"],
        ["Rad bi svež kruh, domači sir in eno mineralno vodo.", "I would like fresh bread, local cheese, and one sparkling water."],
        ["Izvolite. Še kaj? Danes imamo lepo sadje.", "Here you are. Anything else? Today we have nice fruit."],
        ["To bo vse, hvala. Koliko stane? Plačam s kartico.", "That will be all, thanks. How much does it cost? I'll pay by card."]
      ],
      reading: "V soboto zjutraj gremo na mestno tržnico v Ljubljani. Tam kupimo svež kruh, domači sir, jabolka in zelenjavo. Po nakupih gremo v kavarno, naročimo eno belo kavo in plačamo račun s kartico.",
      prompt: "Roleplay ordering breakfast at a Slovene bakery or café, asking the price with 'Koliko stane?' and choosing card or cash.",
      pron: "Remember 'kava' → 'kavo' and 'voda' → 'vodo' when ordering! The unstressed final -o in 'eno kavo' sounds open, never nasalized.",
      culture: "Ljubljana's Central Market (Osrednja tržnica) designed by Jože Plečnik is a weekend social ritual where locals buy seasonal produce directly from farm stands."
    }
  },
  {
    id: 5, tier: "A1", lvl: "A1 · Beginner Foundations", e: "⚙️", t: "Present Tense, Questions & Negation", sl: "Sedanjik, vprašanja in zanikanje", tag: "verbs", dur: "16 min",
    desc: "Conjugate regular and irregular verbs and form questions & negatives.",
    lessons: [
      { id: "5.1", title: "Present Tense (-am, -im, -em) & Irregulars", summary: "Delati, govoriti, piti, iti (grem), imeti (imam)." },
      { id: "5.2", title: "Asking Questions & Negating Verbs", summary: "Ali/A, kdo, kaj, kje, kdaj, zakaj, and 'ne' + verb." }
    ],
    g: {
      t: "Present Tense & Common Irregular Verbs",
      h: "<table><tr><th>Infinitive</th><th>jaz</th><th>ti</th><th>on/ona</th><th>mi</th></tr><tr><td><b>delati</b> (work)</td><td>delam</td><td>delaš</td><td>dela</td><td>delamo</td></tr><tr><td><b>govoriti</b> (speak)</td><td>govorim</td><td>govoriš</td><td>govori</td><td>govorimo</td></tr><tr><td><b>iti</b> (go - irreg.)</td><td>grem</td><td>greš</td><td>gre</td><td>gremo</td></tr><tr><td><b>imeti</b> (have)</td><td>imam / <b>nimam</b></td><td>imaš / <b>nimaš</b></td><td>ima / <b>nima</b></td><td>imamo / <b>nimamo</b></td></tr></table>"
    },
    w: [
      ["grem / greš / gre", "I go / you go / goes", "grem / gresh / greh", "", "Jutri grem v Maribor.", "Tomorrow I’m going to Maribor."],
      ["imam / nimam", "I have / I don’t have", "EE-mam / NEE-mam", "", "Danes nimam veliko časa.", "Today I don’t have much time."],
      ["razumem / ne razumem", "I understand / I don’t", "rah-ZOO-mem", "", "Oprostite, ne razumem dobro.", "Excuse me, I don’t understand well."],
      ["Kje / Kam / Kdaj?", "Where / Where to / When?", "kyeh / kahm / kdai", "", "Kdaj gre vlak v Ljubljano?", "When does the train go to Ljubljana?"],
      ["Zakaj / Ker", "Why / Because", "zah-KAI / ker", "", "Zakaj se učiš slovensko? — Ker živim tukaj.", "Why are you learning Slovene? — Because I live here."],
      ["Ali imate …?", "Do you have …?", "AH-lee ee-MAH-teh", "", "Ali imate prosto mizo?", "Do you have a free table?"]
    ],
    lab: {
      dialogue: [
        ["Oprostite, kdaj gre naslednji vlak v Maribor?", "Excuse me, when does the next train go to Maribor?"],
        ["Vlak gre ob petih. Ali imate že vozovnico?", "The train leaves at five. Do you already have a ticket?"],
        ["Ne, nimam še vozovnice. Kje jo kupim?", "No, I don't have a ticket yet. Where do I buy it?"],
        ["Tam na levi. Govorite počasi, prosim, ker se še učim slovensko!", "Over there on the left. Speak slowly, please, because I am still learning Slovene!"]
      ],
      reading: "Danes nimam veliko časa, ker grem popoldne v center. Tam delam v mali pisarni in veliko govorim s strankami. Včasih ne razumem hitre besede, zato vljudno vprašam in se vsak teden naučim nekaj novega.",
      prompt: "Ask 3 questions using 'Kje', 'Kdaj', and 'Ali imate...' and answer one with 'Ker...' (because).",
      pron: "Notice 'imam' fuses with 'ne' into one single word 'nimam' (never 'ne imam'). Similarly, 'sem/si/je' become 'nisem/nisi/ni', and 'hočem' becomes 'nočem'.",
      culture: "Distinguishing 'Kje?' (static location: where is it?) from 'Kam?' (direction: where are you going?) marks an immediate step up in how natural your Slovene sounds."
    }
  },
  {
    id: 6, tier: "A1", lvl: "A1 · Beginner Foundations", e: "🗺️", t: "Time, Family, Home & Travel", sl: "Čas, družina, dom in potovanja", tag: "locative-time", dur: "15 min",
    desc: "Talk about days, clock time, family members, household items, and getting around town.",
    lessons: [
      { id: "6.1", title: "Days of the Week, Dates & Clock Time", summary: "V ponedeljek vs. ob osmih." },
      { id: "6.2", title: "Family, Home & Travel Directions", summary: "Kje (Locative) vs. Kam (Accusative) in town." }
    ],
    g: {
      t: "Time Expressions & Static vs. Motion Prepositions",
      h: "<p><b>Days:</b> <i>v ponedeljek, v sredo, v petek</i> (v + Accusative). <b>Hours:</b> <i>ob osmih, ob desetih</i> (ob + Locative).</p>"
    },
    w: [
      ["v ponedeljek / v petek", "on Monday / on Friday", "v po-neh-DEL-yek", "", "V petek gremo na izlet.", "On Friday we’re going on a trip."],
      ["Koliko je ura?", "What time is it? — Ob osmih.", "KO-lee-ko yeh OO-ra", "", "Sestanek je ob devetih zjutraj.", "The meeting is at nine in the morning."],
      ["družina: mama, oče, otrok", "family: mum, dad, child", "droo-ZHEE-na", "", "Moja družina živi v hiši.", "My family lives in a house."],
      ["stanovanje / hiša", "apartment / house", "stah-no-VAH-nyeh / HEE-sha", "", "Imamo svetlo stanovanje.", "We have a bright apartment."],
      ["vlak / avtobus / letališče", "train / bus / airport", "vlahk / AV-to-boos", "", "Glavna železniška postaja je blizu.", "The main train station is close."],
      ["naravnost, levo, desno", "straight ahead, left, right", "nah-RAHV-nost", "", "Pojdite naravnost in zavijte levo.", "Go straight ahead and turn left."]
    ],
    lab: {
      dialogue: [
        ["Oprostite, kje je glavna železniška postaja?", "Excuse me, where is the main train station?"],
        ["Pojdite naravnost po tej ulici in nato zavijte desno.", "Go straight along this street and then turn right."],
        ["Hvala! Koliko je ura? Moj vlak gre ob osmih.", "Thank you! What time is it? My train leaves at eight."],
        ["Ura je sedem in petnajst, tako da imate še dovolj časa.", "It is seven fifteen, so you still have plenty of time."]
      ],
      reading: "Moja družina živi v svetlem stanovanju blizu parka. V ponedeljek grem na delo z avtobusom ob sedmih zjutraj, v petek zvečer pa gremo skupaj z vlakom na izlet k babici in dedku.",
      prompt: "Describe your typical Monday and Friday schedule using days ('v ponedeljek', 'v petek') and exact hours ('ob osmih').",
      pron: "Look out for consonant clusters in 'četrtek' (Thursday) and 'črta'—the letter 'r' carries a vowel-like syllabic beat ('che-TER-tek').",
      culture: "Workdays and errands in Slovenia often start early (between 7:00 and 8:00), and public transport networks make Ljubljana easy to navigate on foot or by 'BicikeLJ' bike."
    }
  },
  {
    id: 7, tier: "A2", lvl: "A2 · Elementary Communication", e: "📦", t: "All 6 Grammatical Cases & Prepositions", sl: "Vseh šest sklonov in predlogi", tag: "cases", dur: "18 min",
    desc: "Master noun, adjective, and pronoun declension across Nominative, Genitive, Dative, Accusative, Locative, and Instrumental.",
    lessons: [
      { id: "7.1", title: "Noun & Adjective Declension Across 6 Cases", summary: "Matching adjective endings to nouns." },
      { id: "7.2", title: "Prepositions & Case Government", summary: "Brez/iz/od (Gen), k/proti (Dat), v/na/o/pri (Loc), z/s/med/pred (Inst)." }
    ],
    g: {
      t: "Prepositions & Their Required Cases",
      h: "<table><tr><th>Case</th><th>Key Prepositions</th><th>Example</th></tr><tr><td><b>2. Genitive</b></td><td>brez, iz, od, do, blizu</td><td>blizu <b>glavnega trga</b></td></tr><tr><td><b>3. Dative</b></td><td>k / h, proti, kljub</td><td>grem k <b>zdravniku</b></td></tr><tr><td><b>4. Accusative</b></td><td>v, na (motion), čez, za</td><td>grem v <b>novo službo</b></td></tr><tr><td><b>5. Locative</b></td><td>v, na (static), o, pri</td><td>delam v <b>novi službi</b></td></tr><tr><td><b>6. Instrumental</b></td><td>z / s, pred, za, med</td><td>govorim s <b>prijateljem</b></td></tr></table>"
    },
    w: [
      ["blizu glavnega trga", "near the main square (Gen.)", "BLEE-zoo GLAHV-neh-ga TER-ga", "", "Kavarna je blizu glavnega trga.", "The café is near the main square."],
      ["grem k prijatelju", "I go to a friend's place (Dat.)", "grem k pree-YAH-teh-lyoo", "", "Popoldne grem k prijatelju.", "In the afternoon I’m going to a friend's."],
      ["govorimo o novem projektu", "we talk about the new project (Loc.)", "go-vo-REE-mo", "", "Na sestanku govorimo o novem projektu.", "In the meeting we talk about the new project."],
      ["pred stavbo / za hišo", "in front of / behind (Inst.)", "pred STAHV-bo", "", "Čakam te pred glavno stavbo.", "I’m waiting for you in front of the main building."],
      ["meni / tebi / njemu", "to me / to you / to him (Dat. pron.)", "MEH-nee / TEH-bee", "", "Povej meni, kaj se je zgodilo.", "Tell me what happened."],
      ["z mano / s tabo", "with me / with you (Inst. pron.)", "z MAH-no / s TAH-bo", "", "Greš z mano na kosilo?", "Are you coming to lunch with me?"]
    ],
    lab: {
      dialogue: [
        ["Kje se dobiva pred kosilom?", "Where shall we meet before lunch?"],
        ["Čakam te pred glavno stavbo, čisto blizu glavnega trga.", "I'll wait for you in front of the main building, right near the main square."],
        ["Prav! A greva potem še k prijatelju na kavo?", "Okay! Should we go to our friend's place for coffee afterwards?"],
        ["Ja, odlično! Z mano gre še Nina, pogovorili se bomo o novem projektu.", "Yes, great! Nina is coming with me too; we'll talk about the new project."]
      ],
      reading: "Danes dopoldne grem k zdravniku, nato pa v novo službo v središču mesta. Moja pisarna je blizu glavnega trga. V pisarni se pogosto pogovarjamo o novem projektu, po delu pa se srečam s prijateljem pred stavbo.",
      prompt: "Create 4 short sentences describing your day using one preposition each for Genitive ('blizu'), Dative ('k'), Locative ('o/v'), and Instrumental ('z/pred').",
      pron: "Use preposition 's' before voiceless consonants (p, t, k, f, h, s, š, č, c) as in 's prijateljem' or 's tabo', and 'z' before voiced consonants and vowels as in 'z mano'.",
      culture: "Mastering preposition pairs saves effort right away: remember 'Locative' never stands alone—it always needs a preposition like v, na, o, ob, or pri!"
    }
  },
  {
    id: 8, tier: "A2", lvl: "A2 · Elementary Communication", e: "⏳", t: "Past Tense, Future Tense & Clitic Order", sl: "Preteklik, prihodnjik in naslonke", tag: "tenses", dur: "18 min",
    desc: "Narrate past events and future plans accurately using gender-marked participles and second-position clitics.",
    lessons: [
      { id: "8.1", title: "Forming the Past & Future Tenses", summary: "Sem/bom + -l, -la, -lo, -li, -le." },
      { id: "8.2", title: "The Second-Position Clitic Rule", summary: "Where auxiliary and pronoun clitics sit." }
    ],
    g: {
      t: "Past & Future Participles + Clitic Position",
      h: "<p><b>Past:</b> <i>Včeraj <b>sem delal</b> (m) / <b>sem delala</b> (f).</i> <b>Future:</b> <i>Jutri <b>bom potoval</b>.</i></p>"
    },
    w: [
      ["Včeraj sem bil / bila", "Yesterday I was (m / f)", "VCHEH-rai sem beel / BEE-la", "", "Včeraj sem bila na Bledu.", "Yesterday I was at Lake Bled."],
      ["Jutri bom šel / šla", "Tomorrow I will go (m / f)", "YOO-tree bom shel / shlah", "", "Jutri bom šel zgodaj spat.", "Tomorrow I will go to sleep early."],
      ["Nisem vedel / vedela", "I didn’t know (m / f)", "NEE-sem VEH-del", "", "Oprosti, nisem vedela za to.", "Sorry, I didn’t know about that."],
      ["Prejšnji mesec smo bili", "Last month we were", "PREY-shnyee MEH-sets", "", "Prejšnji mesec smo bili na morju.", "Last month we were at the seaside."],
      ["Naslednje leto bomo", "Next year we will", "nah-SLED-nyeh LEH-to", "", "Naslednje leto bomo odprli novo kavarno.", "Next year we will open a new café."],
      ["Kaj si delal čez vikend?", "What did you do over the weekend?", "kai see DEH-lal", "", "Čez vikend sem bral in počival.", "Over the weekend I read and rested."]
    ],
    lab: {
      dialogue: [
        ["Živjo! Kaj si delal čez vikend?", "Hi! What did you do over the weekend?"],
        ["V soboto sem bil na Bledu in sem veliko hodil ob jezeru.", "On Saturday I was at Bled and walked a lot by the lake."],
        ["Lepo! Jaz pa sem brala doma, ker je deževalo.", "Nice! As for me, I read at home because it was raining."],
        ["Kaj pa boš delala naslednji vikend? Greva v Piran?", "And what will you do next weekend? Shall we go to Piran?"]
      ],
      reading: "Prejšnji mesec smo bili na morju v Piranu, kjer smo plavali in jedli sveže ribe. Včeraj sem že delal v pisarni, ampak jutri bom šel zgodaj spat, ker bomo naslednji teden načrtovali novo potovanje.",
      prompt: "Tell a brief story contrasting what you did yesterday ('Včeraj sem...') with what you will do next weekend ('Naslednji vikend bom...'), matching your gender ending.",
      pron: "Remember final '-l' in masculine singular participles (bil, delal, šel) sounds like a soft '-w' ('biw', 'delaw', 'shew') in natural spoken Slovene!",
      culture: "Even a mixed group of 100 women and 1 man uses masculine plural '-li' (bili smo), whereas a group of women exclusively uses '-le' (bile smo) and two women use '-li' (sva bili)."
    }
  },
  {
    id: 9, tier: "A2", lvl: "A2 · Elementary Communication", e: "🔄", t: "Verb Aspect: Perfective vs. Imperfective", sl: "Glagolski vid: dovršni in nedovršni", tag: "aspect", dur: "18 min",
    desc: "Distinguish ongoing/repeated actions (imperfective) from completed single actions (perfective).",
    lessons: [
      { id: "9.1", title: "Process vs. Completion", summary: "Core aspect pairs: pisati/napisati, brati/prebrati." },
      { id: "9.2", title: "Reflexive Verbs (se / si)", summary: "Učiti se, spomniti se, počutiti se." }
    ],
    g: {
      t: "Imperfective vs. Perfective",
      h: "<table><tr><th>Imperfective (Process)</th><th>Perfective (Result)</th></tr><tr><td><b>piti</b></td><td><b>spiti</b></td></tr><tr><td><b>pisati</b></td><td><b>napisati</b></td></tr><tr><td><b>kupovati</b></td><td><b>kupiti</b></td></tr></table>"
    },
    w: [
      ["pisati / napisati", "to write", "PEE-sah-tee", "", "Vsak dan pišem poročila.", "Every day I write reports."],
      ["brati / prebrati", "to read", "BRAH-tee", "", "Včeraj sem prebral celo knjigo.", "Yesterday I read the whole book."],
      ["počutiti se", "to feel", "po-CHOO-tee-tee seh", "", "Danes se počutim odlično!", "Today I feel great!"],
      ["spomniti se", "to remember", "SPOM-nee-tee seh", "", "Ne spomnim se njegovega imena.", "I don’t remember his name."],
      ["naučiti se", "to learn / master", "nah-oo-CHEE-tee seh", "", "Naučil sem se veliko novih besed.", "I learned many new words."],
      ["dogovoriti se", "to arrange", "do-go-vo-REE-tee seh", "", "Dogovorili smo se za sestanek.", "We arranged a meeting."]
    ],
    lab: {
      dialogue: [
        ["Kako se danes počutiš? A si že napisal poročilo?", "How do you feel today? Have you written the report yet?"],
        ["Danes se počutim super! Zjutraj sem ga končno napisal do konca.", "Today I feel super! In the morning I finally finished writing it."],
        ["Odlično! Vsak dan veliko pišeš in bereš.", "Great! Every day you write and read a lot."],
        ["Res je, včeraj pa sem celo prebral celo poglavje o zgodovini.", "True, and yesterday I even read an entire chapter on history."]
      ],
      reading: "Vsako jutro v miru pijem kavo in berem novice. Včeraj pa sem hitro spil kavo, napisal pomemben dopis in se s kolegico dogovoril za jutrišnji sestanek. Ko dokončam naloge, se vedno dobro počutim.",
      prompt: "Pair 2 imperfective habits you do every day ('Vsak dan pišem/berem...') with 2 completed achievements from yesterday ('Včeraj sem napisal/prebral...').",
      pron: "Remember reflexive 'se' and 'si' are second-position clitics: say 'Danes se dobro počutim'—never put 'se' at the very start of the sentence.",
      culture: "Mastering Slovene aspect unlocks precision: if you invite someone to 'spiti kavo', you mean finishing a coffee together; 'piti kavo' highlights the relaxed ongoing process."
    }
  },
  {
    id: 10, tier: "A2", lvl: "A2 · Elementary Communication", e: "🎯", t: "Conditional, Imperative & Modals", sl: "Pogojnik, velelnik in naklonski glagoli", tag: "conditional", dur: "16 min",
    desc: "Make polite requests, give instructions, and express necessity and ability.",
    lessons: [
      { id: "10.1", title: "Present Conditional (bi + -l) & Polite Requests", summary: "Rad bi, bi lahko." },
      { id: "10.2", title: "Imperative Commands & Modal Verbs", summary: "Povej! Pridi! Pojdimo! + morati, moči." }
    ],
    g: {
      t: "Conditional (bi) & Imperative Forms",
      h: "<p><b>Conditional:</b> Invariant <b>bi</b> + participle. <b>Imperative:</b> Add <b>-i / -j</b>.</p>"
    },
    w: [
      ["Bi lahko …?", "Could you / I …?", "bee LAH-ko", "", "Bi mi lahko podali sladkor?", "Could you pass me the sugar?"],
      ["Poglejte! / Poslušajte!", "Look! / Listen!", "pog-LEY-teh", "", "Poslušajte ta pogovor.", "Listen to this dialogue."],
      ["Pojdimo!", "Let’s go!", "POY-dee-mo", "", "Kava je pripravljena, pojdimo!", "The coffee is ready, let’s go!"],
      ["morati / smeti", "must / may", "MO-rah-tee", "", "Tukaj ne smete parkirati.", "You are not allowed to park here."],
      ["Če bi imel čas, bi …", "If I had time, I would …", "cheh bee EE-mel", "", "Če bi imel več časa, bi več potoval.", "If I had more time, I would travel more."],
      ["Ne skrbi!", "Don’t worry!", "neh SKER-bee", "", "Ne skrbi, vse bo v redu.", "Don’t worry, everything will be fine."]
    ],
    lab: {
      dialogue: [
        ["Oprostite, bi mi lahko pokazali pot do gradu?", "Excuse me, could you show me the way to the castle?"],
        ["Seveda! Poglejte tja gor in pojdite po tej ozki ulici.", "Of course! Look up there and go along this narrow street."],
        ["Ali smemo tam parkirati avto?", "Are we allowed to park the car there?"],
        ["Tam ne smete parkirati, lahko pa greste peš. Če bi imel čas, bi šel z vama!", "You mustn't park there, but you can go on foot. If I had time, I'd go with you two!"]
      ],
      reading: "Če bi imel več prostega časa, bi rad več potoval po Sloveniji. Včasih pa moram ostati v pisarni in končati delo. Kolega mi pravi: «Ne skrbi, vse bo v redu! Pojdimo zdaj na kratko kavo.»",
      prompt: "Write 2 polite requests with 'Bi mi lahko...' and 1 'Če bi...' wish about where you would travel if you had a free week.",
      pron: "Note 'bi' never changes for person (jaz bi, mi bi, oni bi). When telling someone 'don't worry', 'ne' stays separate before the imperative: 'Ne skrbi!'",
      culture: "'Bi lahko...' and 'Rad/rada bi...' immediately soften requests from blunt demands into warm, polite everyday Slovene."
    }
  },
  {
    id: 11, tier: "A2", lvl: "A2 · Elementary Communication", e: "🔗", t: "Comparatives, Superlatives & Clauses", sl: "Stopnjevanje in odvisni stavki", tag: "connectors", dur: "16 min",
    desc: "Compare people and things and build compound sentences with conjunctions.",
    lessons: [
      { id: "11.1", title: "Comparatives & Superlatives", summary: "Comparing with 'kot' and irregulars." },
      { id: "11.2", title: "Compound & Subordinate Clauses", summary: "Ker, da, ko, če." }
    ],
    g: {
      t: "Comparison & Conjunctions",
      h: "<p><b>dober → boljši → najboljši</b></p>"
    },
    w: [
      ["boljši / najboljši", "better / best", "BOL-shee", "", "To je najboljša kava v mestu.", "This is the best coffee in town."],
      ["večji / manjši", "bigger / smaller", "VECH-yee", "", "Ljubljana je manjša kot Dunaj.", "Ljubljana is smaller than Vienna."],
      ["ko / kadar", "when", "ko", "", "Ko pridem domov, skuham čaj.", "When I get home, I make tea."],
      ["čeprav", "although", "cheh-PRAHV", "", "Šli smo na sprehod, čeprav je deževalo.", "We went for a walk even though it rained."],
      ["zato ker", "because", "zah-TO ker", "", "Učim se slovensko zato, ker tu živim.", "I learn Slovene because I live here."],
      ["Mislim, da imaš prav.", "I think that you’re right.", "MEE-sleem dah", "", "Strinjam se, mislim, da imaš prav.", "I agree, I think you’re right."]
    ],
    lab: {
      dialogue: [
        ["Katera kavarna ima najboljšo kavo v mestu?", "Which café has the best coffee in town?"],
        ["Mislim, da je tista ob reki boljša kot velika kavarna na trgu.", "I think the one by the river is better than the big café on the square."],
        ["Ljubljana je manjša kot Dunaj, ampak ima zelo prijeten utrip.", "Ljubljana is smaller than Vienna, but it has a very pleasant vibe."],
        ["Strinjam se! Ko pridem tja, vedno uživam, čeprav včasih dežuje.", "I agree! When I get there, I always enjoy it, even though it rains sometimes."]
      ],
      reading: "Čeprav je Ljubljana manjša kot druga evropska mesta, je poleti zelo živahna. Ko se sprehodimo ob Ljubljanici, iščemo najboljši sladoled. Mnogi obiskovalci se vračajo zato, ker so ljudje prijazni in je narava vedno blizu.",
      prompt: "Compare two cities or two cafés you know using 'boljši/večji/manjši kot', plus one sentence starting with 'Čeprav...' (although).",
      pron: "Always put a comma before subordinate conjunctions like 'da', 'ker', 'če', and 'čeprav' in written Slovene—it is a strict punctuation rule!",
      culture: "Using 'Mislim, da imaš prav' or 'Strinjam se' anchors polite conversation over coffee—Slovenes love debating which bakery or mountain hut serves the best štruklji."
    }
  },
  {
    id: 12, tier: "B1", lvl: "B1 · Independent Communication", e: "🏛️", t: "Complex Declension, Dual & Clitic Clusters", sl: "Zahtevnejše sklanjanje in naslonske nize", tag: "dual", dur: "20 min",
    desc: "Navigate irregular stems, dual agreement, and multi-clitic ordering.",
    lessons: [
      { id: "12.1", title: "Irregular Nouns & Advanced Dual Agreement", summary: "Ljudje, otroci, oči." },
      { id: "12.2", title: "Ordering Multiple Clitics", summary: "Exact hierarchy of clitics." }
    ],
    g: {
      t: "Clitic Cluster Order & Irregular Plurals",
      h: "<p>Order: <b>subordinator → auxiliary → reflexive → dative → accusative → je</b>.</p><p>The future auxiliary (<b>bom, boš, bo…</b>) also comes after the pronouns: <b>Jutri ti ga bom dal.</b></p>"
    },
    w: [
      ["človek → ljudje", "person → people", "CHLO-vek", "m", "Na trgu je bilo veliko ljudi.", "There were many people in the square."],
      ["otrok → otroci", "child → children", "OH-trok", "m", "Otroci se igrajo v parku.", "The children are playing in the park."],
      ["mati / hči", "mother / daughter", "MAH-tee", "f", "Pogovarjam se s svojo hčerjo.", "I am talking with my daughter."],
      ["Dal mi ga je.", "He gave it to me.", "dahl mee gah yeh", "", "Knjigo mi je dal včeraj.", "He gave me the book yesterday."],
      ["Midva sva se odločila.", "The two of us decided.", "MEED-va sva", "", "Midva sva se že odločila.", "The two of us already decided."],
      ["svoj / svoja / svoje", "one's own", "svoy", "", "Vsak pozna svoje delo.", "Everyone knows their own work."]
    ],
    lab: {
      dialogue: [
        ["A ti je Marko že vrnil tisti slovar?", "Has Marko returned that dictionary to you yet?"],
        ["Ja, dal mi ga je včeraj, ko sva se srečala v parku.", "Yes, he gave it to me yesterday when the two of us met in the park."],
        ["Super! Videl sem tudi, da se veliko otrok igra ob drevesih.", "Great! I also saw that many children are playing by the trees."],
        ["Res je, vsak starš pazi na svoje otroke, ljudje pa prijetno klepetajo.", "True, every parent watches over their own children, while people chat pleasantly."]
      ],
      reading: "V parku je bilo popoldne veliko ljudi in otrok. Ko sem srečala svojo hčerjo, mi je povedala, da sta se s prijateljico že odločili za študij v tujini. Svoj novi dežnik pa mi je včeraj posodila; pustila mi ga je na mizi.",
      prompt: "Combine an indirect object and direct object into a clitic chain: say who gave or sent something to whom (e.g., 'Poslala mi jo je...').",
      pron: "Remember the iconic exception for 3rd-person singular 'je': whereas 'sem/si/smo' precede pronoun clitics (Dal sem mu ga), 'je' ALWAYS moves to the very end of the clitic block (Dal mu ga je)!",
      culture: "Possessive 'svoj' prevents ambiguity in Slovene: 'Brat pozna svoj avto' means his own car, whereas 'Brat pozna njegov avto' points to another man's car."
    }
  },
  {
    id: 13, tier: "B1", lvl: "B1 · Independent Communication", e: "🌿", t: "Relative, Temporal & Purpose Clauses", sl: "Oziralni, časovni in namerni odvisniki", tag: "connectors", dur: "18 min",
    desc: "Connect ideas smoothly with 'ki', 'kjer', 'dokler', and 'da bi'.",
    lessons: [
      { id: "13.1", title: "Relative Clauses with 'ki'", summary: "Človek, ki ga poznam." },
      { id: "13.2", title: "Purpose ('da bi') & Time", summary: "Expressing goals and sequences." }
    ],
    g: {
      t: "Relative Clauses with Invariant 'ki'",
      h: "<p>Use invariant <b>ki</b> plus a resumptive pronoun.</p>"
    },
    w: [
      ["kava, ki jo pijem", "the coffee that I drink", "KAH-va kee yo", "", "Kava, ki jo pijem vsako jutro, prihaja iz Etiopije.", "The coffee that I drink every morning comes from Ethiopia."],
      ["da bi (+ -l participle)", "in order to", "dah bee", "", "Prišel sem zgodaj, da bi se pripravil.", "I came early in order to prepare."],
      ["preden / potem ko", "before / after", "PREH-den", "", "Preden odideš, zakleni vrata.", "Before you leave, lock the door."],
      ["dokler (ne)", "while / until", "DOK-ler", "", "Počakaj tukaj, dokler se ne vrnem.", "Wait here until I return."],
      ["medtem ko", "whereas", "med-TEM ko", "", "Jaz pijem espresso, medtem ko ona pije čaj.", "I drink espresso, whereas she drinks tea."],
      ["v primeru, da", "in case", "v pree-MEH-roo", "", "Pokliči me v primeru, da zamudiš.", "Call me in case you are late."]
    ],
    lab: {
      dialogue: [
        ["Poznaš knjigo, ki jo zdaj berem?", "Do you know the book that I am reading now?"],
        ["Ne, katera pa je? Prišel sem prej, da bi te vprašal o seminarju.", "No, which one is it? I came early in order to ask you about the seminar."],
        ["Gre za roman o gorah. Preden greva v predavalnico, si lahko zapišeš naslov.", "It's a novel about mountains. Before we go into the lecture hall, you can note down the title."],
        ["Hvala! Počakaj me pred vrati, dokler ne uredim zapiskov.", "Thanks! Wait for me by the door until I sort out my notes."]
      ],
      reading: "Vsako jutro vstanem zgodaj, da bi imel dovolj časa za pripravo predavanj. Kava, ki jo pijem medtem ko pregledujem sporočila, mi vedno da energijo. Preden zapustim pisarno, vedno preverim, ali sem zaklenil vrata.",
      prompt: "Link two thoughts with 'ki' + resumptive pronoun ('film, ki sem ga gledal...') and state one goal using 'da bi'.",
      pron: "Note how 'dokler ne' switches polarity compared to English: 'Počakaj, dokler se ne vrnem' literally uses 'ne' for 'Wait until I return'.",
      culture: "Unlike English which omits 'that' ('the coffee I drink'), Slovene never drops 'ki', and when 'ki' isn't the subject it needs a matching pronoun clitic ('kava, ki jo pijem' but 'človek, ki dela')."
    }
  },
  {
    id: 14, tier: "B1", lvl: "B1 · Independent Communication", e: "💼", t: "Workplace, Media & Expressing Opinions", sl: "Delo, mediji in izražanje mnenja", tag: "business", dur: "18 min",
    desc: "Participate in workplace discussions, summarise news, and structure persuasive arguments.",
    lessons: [
      { id: "14.1", title: "Structuring Arguments & Counterarguments", summary: "Po eni strani ... po drugi strani." },
      { id: "14.2", title: "Workplace Communication", summary: "Predlagam, strinjam se delno." }
    ],
    g: {
      t: "Discourse Markers",
      h: "<p>Use <b>po eni strani</b>, <b>po drugi strani</b>, <b>kljub temu</b>.</p>"
    },
    w: [
      ["po eni / drugi strani", "on one / the other hand", "po EH-nee", "", "Po eni strani je cena višja, po drugi pa je kakovost vrhunska.", "On one hand the price is higher, on the other the quality is top-notch."],
      ["kljub temu", "nevertheless", "klyoob TEH-moo", "", "Kljub temu smo končali pravočasno.", "Nevertheless we finished on time."],
      ["glede na", "regarding (+ Acc.)", "gleh-DEH nah", "", "Glede na vaše izkušnje ste idealen kandidat.", "Given your experience, you are an ideal candidate."],
      ["predlagati / svetovati", "to suggest / advise", "pred-LAH-gah-tee", "", "Predlagam, da sestanek prestavimo.", "I suggest that we move the meeting."],
      ["sporazum / dogovor", "agreement", "spo-rah-ZOOM", "m", "Dosegli smo poslovni dogovor.", "We reached a business agreement."],
      ["trajnostni razvoj", "sustainable development", "TRAI-nost-nee", "m", "Trajnostni razvoj je pomemben.", "Sustainable development is important."]
    ],
    lab: {
      dialogue: [
        ["Kakšno je vaše mnenje o predlogu za delo na daljavo?", "What is your opinion on the proposal for remote work?"],
        ["Po eni strani povečuje prilagodljivost, po drugi strani pa zahteva jasno komunikacijo.", "On one hand it increases flexibility, while on the other it requires clear communication."],
        ["Glede na naše izkušnje iz lanskega leta se popolnoma strinjam.", "Given our experience from last year, I completely agree."],
        ["Predlagam, da poskusimo trimesečni dogovor in nato ocenimo rezultate.", "I suggest we try a three-month agreement and then evaluate the results."]
      ],
      reading: "Na današnjem sestanku smo obravnavali trajnostni razvoj in nove delovne navade. Čeprav so začetni stroški nekoliko višji, smo kljub temu dosegli trden poslovni dogovor, saj projekt prinaša dolgoročne prihranke.",
      prompt: "Present a balanced 3-sentence workplace opinion using 'Po eni strani...', 'Po drugi strani pa...', and 'Predlagam, da...'.",
      pron: "Remember 'kljub' takes the Dative case ('kljub temu', 'kljub težavam'), whereas 'glede na' takes the Accusative ('glede na vaše izkušnje').",
      culture: "Slovene workplace emails and meetings value calm, structured consensus; opening with 'Predlagam, da...' invites collaboration smoothly."
    }
  },
  {
    id: 15, tier: "B1", lvl: "B1 · Independent Communication", e: "🏔️", t: "Slovene Culture, Nature & Traditions", sl: "Slovenska kultura, narava in tradicija", tag: "culture", dur: "16 min",
    desc: "Discuss Slovene geography, alpine hiking culture, literature, and regional diversity.",
    lessons: [
      { id: "15.1", title: "From the Alps to the Adriatic", summary: "Triglav, Soča, Kras." },
      { id: "15.2", title: "Holidays, Cuisine & Cultural Etiquette", summary: "Prešernov dan, potica." }
    ],
    g: {
      t: "Geographical Prepositions: v vs. na",
      h: "<p>Use <b>v</b> for cities and countries; use <b>na</b> for mountains, islands, and regions.</p>"
    },
    w: [
      ["na Gorenjskem / na Primorskem", "in Gorenjska / Littoral", "nah go-REN-skem", "", "Na Gorenjskem so visoke gore.", "In Gorenjska there are high mountains."],
      ["planinarjenje", "mountaineering", "plah-nee-NAR-yen-yeh", "n", "Planinarjenje je v Sloveniji zelo priljubljeno.", "Mountaineering is very popular in Slovenia."],
      ["kulturna dediščina", "cultural heritage", "kool-TOOR-na", "f", "Slovenija ima bogato dediščino.", "Slovenia has a rich heritage."],
      ["gostoljubnost", "hospitality", "go-sto-LYOOB-nost", "f", "Slovenci so znani po gostoljubnosti.", "Slovenes are known for hospitality."],
      ["Prešernov dan", "Prešeren Day", "preh-SHER-nov", "m", "Osmi februar je kulturni praznik.", "February 8th is the cultural holiday."],
      ["varstvo okolja", "environmental protection", "VAR-stvo", "n", "Varstvo okolja je ključno.", "Environmental protection is key."]
    ],
    lab: {
      dialogue: [
        ["Kam se odpravljaš ta konec tedna? V gore ali na morje?", "Where are you heading this weekend? To the mountains or to the seaside?"],
        ["V soboto gremo na Gorenjsko, ker obožujem planinarjenje v Alpah.", "On Saturday we're going to Gorenjska because I love mountaineering in the Alps."],
        ["Super! Pazite na naravo, saj je varstvo okolja v Triglavskem parku zelo strogo.", "Great! Take care of nature, as environmental protection in Triglav Park is very strict."],
        ["Seveda! Zvečer pa bomo poskusili še pravo domačo potico v planinski koči.", "Of course! And in the evening we'll try real homemade potica in a mountain hut."]
      ],
      reading: "Slovenija povezuje alpske vrhove na Gorenjskem in sredozemski veter na Primorskem. Osmi februar praznujemo kot Prešernov dan, ko so številni muzeji brezplačni, obiskovalci pa spoznavajo bogato kulturno dediščino in gostoljubnost.",
      prompt: "Talk about a region or natural park in Slovenia you would like to visit, using 'na' for regions/mountains and 'v' for towns.",
      pron: "Notice 'na Gorenjskem / na Primorskem / na Štajerskem' behave like neuter adjectival nouns in the Locative case (-em), never -i!",
      culture: "February 8th (Prešernov dan) is a rare national public holiday dedicated solely to culture and poetry rather than politics or war—museums and galleries welcome thousands."
    }
  },
  {
    id: 16, tier: "B2", lvl: "B2 · Upper-Intermediate Proficiency", e: "📐", t: "Passive Voice, Participles & Verbal Nouns", sl: "Trpnik, deležniki in glagolniki", tag: "participles", dur: "20 min",
    desc: "Transform active sentences into formal passive constructions and use participles and verbal nouns.",
    lessons: [
      { id: "16.1", title: "Passive Constructions", summary: "Biti + -n/-t & Reflexive se." },
      { id: "16.2", title: "Active Participles & Verbal Nouns", summary: "Govoreči, učenje, odprtje." }
    ],
    g: {
      t: "Passive Voice & Nominalisation",
      h: "<p>Stative passive: <i>biti + participle</i>. Verbal nouns: <b>-nje / -tje</b>.</p>"
    },
    w: [
      ["Pogodba je podpisana.", "The contract is signed.", "po-GOD-ba", "", "Pogodba je bila podpisana včeraj.", "The contract was signed yesterday."],
      ["Tukaj se govori slovensko.", "Slovene is spoken here.", "TOO-kai", "", "V podjetju se govorijo trije jeziki.", "Three languages are spoken in the company."],
      ["hitro rastoče podjetje", "fast-growing company", "HEE-tro", "n", "Smo hitro rastoče podjetje.", "We are a fast-growing company."],
      ["učenje / razumevanje", "learning / understanding", "oo-CHEN-yeh", "n", "Razumevanje zahteva vajo.", "Understanding requires practice."],
      ["sprejetje zakona", "adoption of a law", "sprey-ET-yeh", "n", "Po sprejetju zakona so se pravila spremenila.", "After the law's adoption, rules changed."],
      ["upoštevajoč", "taking into account", "oo-po-shte-VAH-yoch", "", "Upoštevajoč okoliščine.", "Taking circumstances into account."]
    ],
    lab: {
      dialogue: [
        ["Kdaj je bila pogodba podpisana in ali so vsi pogoji jasni?", "When was the contract signed and are all the terms clear?"],
        ["Pogodba je bila potrjena včeraj, upoštevajoč vse nove predpise.", "The contract was confirmed yesterday, taking all new regulations into account."],
        ["Odlično. Kako pa poteka uvajanje novih sodelavcev v našem hitro rastočem podjetju?", "Excellent. And how is onboarding going for new colleagues in our fast-growing company?"],
        ["V oddelku se uporablja poseben priročnik za hitrejše učenje in razumevanje postopkov.", "In the department a special handbook is used for faster learning and understanding of procedures."]
      ],
      reading: "Po sprejetju novega zakona so se delovni postopki v hitro rastočih podjetjih močno posodobili. V mednarodnih ekipah se redno uporabljajo jasni standardi, pri čemer se spodbuja nenehno učenje ter poglobljeno razumevanje kakovosti.",
      prompt: "Rewrite two active sentences into Slovene passive forms—one using 'je bil/bila + -n/-t' and one reflexive 'se' construction—plus a verbal noun in '-nje'.",
      pron: "Adverbial participles ending in '-oč / -eč' (upoštevajoč, sedeč) are invariant—never decline them for gender or number!",
      culture: "In formal press releases and legal notices, Slovene strongly favours reflexive 'se' passives ('Tukaj se prodaja...') or verbal nouns ('odprtje razstave') over English-style 'by + agent' passives."
    }
  },
  {
    id: 17, tier: "B2", lvl: "B2 · Upper-Intermediate Proficiency", e: "🎙️", t: "Reported Speech, Modality & Nuanced Aspect", sl: "Poročani govor in vidski pari", tag: "reported", dur: "20 min",
    desc: "Report statements and questions without backshifting tenses.",
    lessons: [
      { id: "17.1", title: "Indirect Speech & Tense Preservation", summary: "Rekel je, da pride." },
      { id: "17.2", title: "Prefixation & Aspect Nuances", summary: "Pre-, pri-, od-, za-." }
    ],
    g: {
      t: "Reported Speech (No Backshift Rule)",
      h: "<p>Slovene keeps the original speaker's tense in reported speech.</p>"
    },
    w: [
      ["Rekel je, da bo prišel.", "He said he would come.", "REH-kel", "", "Direktor je rekel, da bo sestanek.", "The director said there would be a meeting."],
      ["Vprašala je, ali razumem.", "She asked whether I understood.", "vprah-SHAH-la", "", "Vprašala me je, ali že govorim.", "She asked whether I already speak."],
      ["naj bi (+ -l participle)", "supposedly", "nai bee", "", "Nova kavarna naj bi se odprla.", "The new café is supposedly opening."],
      ["prepisati / podpisati", "copy / sign", "preh-PEE-sah-tee", "", "Prosim, podpišite dokument.", "Please sign the document."],
      ["izogniti se", "to avoid", "eez-OG-nee-tee", "", "Želimo se izogniti napakam.", "We want to avoid mistakes."],
      ["prispevati k", "to contribute to", "pree-SPEH-vah-tee", "", "Vsak prispeva k uspehu.", "Everyone contributes to success."]
    ],
    lab: {
      dialogue: [
        ["Kaj je povedala vodja projekta na jutranjem sestanku?", "What did the project lead say at the morning meeting?"],
        ["Rekla je, da bo novo poročilo pripravljeno do petka in naj pregledamo priloge.", "She said the new report will be ready by Friday and that we should review the attachments."],
        ["A te je vprašala, ali smo se uspeli izogniti zamudam?", "Did she ask you whether we managed to avoid delays?"],
        ["Da, vprašala me je, kako lahko vsak oddelek prispeva k boljši izvedbi.", "Yes, she asked me how each department can contribute to better execution."]
      ],
      reading: "Po navedbah mestne občine naj bi se nova knjižnica odprla že jeseni. Predstavnik je poudaril, da bo projekt močno prispeval k živahnosti soseske, ter vprašal občane, ali želijo sodelovati pri oblikovanju programa.",
      prompt: "Report what a colleague or friend told you recently using no tense backshift ('Rekel/rekla je, da bo...') and one unconfirmed rumour with 'naj bi'.",
      pron: "Keep 'naj bi' smooth and unaccented; remember it ALWAYS pairs with the -l participle (naj bi prišel, naj bi se odprla), never the present tense.",
      culture: "Journalists rely heavily on 'naj bi + -l' to signal unverified claims responsibly—it cleanly separates verified facts from reported allegations."
    }
  },
  {
    id: 18, tier: "B2", lvl: "B2 · Upper-Intermediate Proficiency", e: "⚖️", t: "Formal Debate, Society & Academic Discourse", sl: "Javna razprava, družba in argumentacija", tag: "discourse", dur: "20 min",
    desc: "Analyse social trends, express concession, hypothesis, and cause-effect.",
    lessons: [
      { id: "18.1", title: "Concession, Hypothesis & Cause-Effect", summary: "Posledično, kljub, v skladu z." },
      { id: "18.2", title: "Writing Structured Essays", summary: "Cohesive transitions." }
    ],
    g: {
      t: "High-Register Connectors",
      h: "<p>Use <b>zaradi</b>, <b>kljub</b>, <b>v skladu z</b>.</p>"
    },
    w: [
      ["v skladu z", "in accordance with", "v SKLAH-doo z", "", "Delujemo v skladu z zakonodajo.", "We operate in accordance with legislation."],
      ["kljub", "despite", "klyoob", "", "Kljub vremenu je dogodek uspel.", "Despite the weather, the event succeeded."],
      ["posledično", "consequently", "po-SLED-eech-no", "", "Povpraševanje raste, posledično širimo proizvodnjo.", "Demand grows; consequently we expand production."],
      ["vendarle", "nevertheless", "VEN-dar-leh", "", "Naloga je zahtevna, a vendarle izvedljiva.", "The task is demanding, yet achievable."],
      ["kritično razmišljanje", "critical thinking", "KREE-teech-no", "n", "Šola spodbuja kritično razmišljanje.", "The school encourages critical thinking."],
      ["trajnostna mobilnost", "sustainable mobility", "TRAI-nost-na", "f", "Ljubljana vlaga v trajnostno mobilnost.", "Ljubljana invests in sustainable mobility."]
    ],
    lab: {
      dialogue: [
        ["Zakaj je trajnostna mobilnost postala osrednja tema mestne razprave?", "Why has sustainable mobility become a central topic of civic debate?"],
        ["Zaradi gostega prometa se kakovost zraka slabša, posledično pa mesta zapirajo središča za avtomobile.", "Due to heavy traffic air quality declines, and consequently cities close centers to cars."],
        ["Kljub začetnim pomislekom trgovcev so se peš cone vendarle izkazale za uspešne.", "Despite initial concerns from shopkeepers, pedestrian zones nevertheless proved successful."],
        ["To potrjuje, da moramo ukrepe načrtovati v skladu z dolgoročnimi podatki in kritičnim razmišljanjem.", "That confirms we must plan measures in accordance with long-term data and critical thinking."]
      ],
      reading: "Kljub zapletenim gospodarskim razmeram se evropska mesta vse bolj usmerjajo v trajnostno mobilnost. Prehod na javni prevoz zahteva temeljite naložbe, vendarle pa v skladu z raziskavami prinaša višjo kakovost bivanja in spodbuja kritično razmišljanje o prihodnosti prostora.",
      prompt: "Draft a 3-sentence persuasive stance on a public topic using 'v skladu z', 'posledično', and 'vendarle'.",
      pron: "Distinguish 'zaradi' (+ Genitive: because of) from 'kljub' (+ Dative: despite). 'Vendarle' carries a warm concessive tone ('after all / nevertheless').",
      culture: "Ljubljana's car-free city center—once hotly debated—became a model of European urban planning and earned the European Green Capital award."
    }
  },
  {
    id: 19, tier: "C1", lvl: "C1 · Advanced Language Competence", e: "🎭", t: "Stylistic Registers: Knjižni vs. Pogovorni", sl: "Zvrstnost jezika: knjižni in pogovorni jezik", tag: "register", dur: "22 min",
    desc: "Switch effortlessly between standard literary Slovene, standard spoken, and colloquial urban registers.",
    lessons: [
      { id: "19.1", title: "Standard Literary vs. Spoken Slovene", summary: "Supine (-t) and 'a' vs. 'ali'." },
      { id: "19.2", title: "Pragmatic Particles", summary: "Pač, saj, menda, baje." }
    ],
    g: {
      t: "The Supine (Namenilnik)",
      h: "<p>After verbs of motion (<i>grem, pridi</i>), drop final <b>-i</b>: <i>Grem <b>spat</b></i>.</p>"
    },
    w: [
      ["Grem spat / Grem jest.", "I’m going to sleep / eat.", "grem spaht", "", "Pozno je že, grem spat.", "It’s late, I’m going to sleep."],
      ["Pridi pogledat!", "Come take a look!", "PREE-dee", "", "Pridi pogledat, kaj smo pripravili.", "Come take a look at what we prepared."],
      ["saj / pač", "after all / simply", "sai / pahch", "", "Saj veš, kako to gre.", "You know how it goes after all."],
      ["menda / baje", "supposedly", "MEN-da", "", "Menda bo zima mila.", "Supposedly winter will be mild."],
      ["knjižni pogovorni jezik", "standard spoken Slovene", "KNYEEZH-nee", "m", "Na radiu pogosto slišimo knjižni pogovorni jezik.", "On the radio we often hear standard spoken Slovene."],
      ["nedvoumno", "unambiguously", "ned-vo-OOM-no", "", "Poročilo nedvoumno potrjuje naše ugotovitve.", "The report unambiguously confirms our findings."]
    ],
    lab: {
      dialogue: [
        ["Ej, a greš zvečer še ven ali greš kar spat?", "Hey, are you still going out tonight or just going to sleep?"],
        ["Ma ne, danes sem pač preutrujena. Menda bo jutri zjutraj še dež.", "Nah, today I'm simply too tired. Supposedly it'll still rain tomorrow morning."],
        ["Saj imaš prav! Pridi pa jutri popoldne pogledat našo novo razstavo.", "Well, you're right! Come take a look at our new exhibition tomorrow afternoon though."],
        ["Zmenjeno, vsekakor pridem, to je pač dogodek, ki ga ne smem zamuditi.", "Deal, I'll definitely come—that's simply an event I can't miss."]
      ],
      reading: "Med pisanim knjižnim jezikom in sproščenim pogovorom obstaja bogata paleta odtenkov. Medtem ko uradno poročilo nedvoumno navaja dejstva, si v vsakdanjem stiku pomagamo s členki, kot so «saj», «pač» in «menda», ter namenilnikom po glagolih premikanja.",
      prompt: "Contrast two ways of inviting someone to eat or visit: once in formal literary Slovene and once in relaxed spoken Slovene with the supine ('jest', 'pogledat') and 'saj/pač'.",
      pron: "Remember the supine only follows verbs of movement ('Grem spat', 'Pridi pogledat'). Static verbs still require the full infinitive ('Želim spati', 'Ne morem gledati').",
      culture: "Code-switching between formal 'knjižni jezik' (news, lectures, essays) and warm colloquial 'pogovorni jezik' (cafés, friends) is an essential mark of C1 fluency."
    }
  },
  {
    id: 20, tier: "C1", lvl: "C1 · Advanced Language Competence", e: "📚", t: "Complex Syntax, Nominal Style & Idioms", sl: "Skladnja, imenski slog in frazeologija", tag: "idioms", dur: "22 min",
    desc: "Master dense nominal phrases and authentic Slovene idioms.",
    lessons: [
      { id: "20.1", title: "Dense Nominal Syntax", summary: "Participial attributes." },
      { id: "20.2", title: "Idiomatic Expressions (Frazemi)", summary: "Držati pesti, brez dlake na jeziku." }
    ],
    g: {
      t: "Syntactic Compression",
      h: "<p>Replace clauses with participial attributes: <i>lani zbrani podatki</i>.</p>"
    },
    w: [
      ["držati pesti", "to keep fingers crossed", "der-ZHAH-tee", "", "Držim pesti zate!", "Fingers crossed for you!"],
      ["priti na zeleno vejo", "to prosper", "PREE-tee", "", "Podjetje je prišlo na zeleno vejo.", "The company prospered."],
      ["vzeti pod drobnogled", "to examine closely", "VZEH-tee", "", "Vzeli smo pod drobnogled vpliv novih pravil.", "We examined the impact of the new rules closely."],
      ["lani zbrani podatki", "data collected last year", "LAH-nee", "m", "Lani zbrani podatki kažejo trend.", "Data collected last year show a trend."],
      ["brez dlake na jeziku", "without mincing words", "brez DLAH-keh", "", "Vedno pove svoje mnenje brez dlake na jeziku.", "She always speaks her mind without mincing words."],
      ["celostna obravnava", "comprehensive treatment", "TSEH-lost-na", "f", "Problem zahteva celostno obravnavo.", "The issue requires comprehensive treatment."]
    ],
    lab: {
      dialogue: [
        ["Si že videl analizo, ki je vzela pod drobnogled lani zbrane podatke?", "Have you seen the analysis that examined last year's collected data closely?"],
        ["Sem! Avtorica je bila brez dlake na jeziku glede pomanjkljivosti v sistemu.", "I have! The author didn't mince words regarding shortcomings in the system."],
        ["A misliš, da bo projekt končno prišel na zeleno vejo?", "Do you think the project will finally turn a corner and prosper?"],
        ["Če zagotovimo celostno obravnavo predlogov, zagotovo! Držim pesti za ekipo.", "If we ensure comprehensive treatment of the proposals, definitely! Fingers crossed for the team."]
      ],
      reading: "Lani zbrani podatki zahtevajo celostno obravnavo, preden sprejmemo dokončne strateške sklepe. Strokovna komisija je pod drobnogled vzela predvsem tiste ukrepe, ki naj bi mlademu podjetju pomagali priti na zeleno vejo brez nepotrebnega tveganja.",
      prompt: "Compress a long 'ki' clause into a left-branching participial modifier (like 'lani zbrani podatki') and pair it with one Slovene idiom.",
      pron: "Notice how pre-nominal participial attributes allow crisp, encyclopedic phrasing, while idioms like 'brez dlake na jeziku' keep speech vivid and human.",
      culture: "Instead of crossing two fingers, Slovenes clench their fists for luck ('držim pesti'), literally 'holding fists' for someone before an exam or interview."
    }
  },
  {
    id: 21, tier: "C1", lvl: "C1 · Advanced Language Competence", e: "🔬", t: "Academic, Legal & Executive Slovene", sl: "Akademski, pravni in poslovni jezik", tag: "academic", dur: "22 min",
    desc: "Draft executive briefs, interpret institutional texts, and argue policy viewpoints.",
    lessons: [
      { id: "21.1", title: "Academic Hedging", summary: "Kaže, da; izsledki nakazujejo." },
      { id: "21.2", title: "Executive Correspondence", summary: "Zadeva, v vednost, priloga." }
    ],
    g: {
      t: "Epistemic Hedging",
      h: "<p>Use impersonal hedging: <b>kaže, da</b>, <b>smiselno bi bilo</b>.</p>"
    },
    w: [
      ["izsledki raziskave", "research findings", "eez-SLED-kee", "m", "Izsledki raziskave nakazujejo spremembo.", "Research findings indicate a change."],
      ["smiselno bi bilo", "it would be advisable", "SMEE-sel-no", "", "Smiselno bi bilo oceniti tveganja.", "It would be advisable to assess risks."],
      ["v vednost in ravnanje", "for information and action", "v VED-nost", "", "Dopis pošiljamo vsem oddelkom v vednost in ravnanje.", "We are sending the memo to all departments for information and action."],
      ["soglasje / pooblastilo", "consent / authorisation", "so-GLAHS-yeh", "n", "Potrebujemo pisno soglasje.", "We need written consent."],
      ["vzročno-posledična zveza", "causal link", "VZROCH-no", "f", "Raziskava je dokazala vzročno-posledično zvezo med spanjem in zbranostjo.", "The study proved a causal link between sleep and concentration."],
      ["utemeljiti stališče", "to substantiate a position", "oo-teh-mel-YEE-tee", "", "Stališče je utemeljil z dokazi.", "He substantiated his position."]
    ],
    lab: {
      dialogue: [
        ["Ali najnovejši izsledki raziskave že omogočajo dokončen sklep?", "Do the latest research findings already allow a final conclusion?"],
        ["Kaže, da je vzročno-posledična zveza močna, vendar bi bilo smiselno zbrati še dodatno pisno soglasje.", "It appears the causal link is strong, yet it would be advisable to gather additional written consent."],
        ["Prav. Kako naj utemeljimo naše stališče v dopisu vodstvu?", "Right. How should we substantiate our position in the brief to management?"],
        ["Navedimo ključne številke ter dokument pošljimo vsem oddelkom v vednost in ravnanje.", "Let's cite the key figures and send the document to all departments for information and action."]
      ],
      reading: "Izsledki raziskave nakazujejo potrebo po prenovi postopkov, pri čemer bi bilo smiselno natančneje opredeliti vzročno-posledično zvezo med ukrepi. Gradivo posredujemo vsem pristojnim v vednost in ravnanje ter pričakujemo njihovo pisno soglasje.",
      prompt: "Write a 3-sentence executive note opening with 'Izsledki nakazujejo...' and proposing a measured next step with 'Smiselno bi bilo...'.",
      pron: "Formal Slovene correspondence favours 'Spoštovani' as a salutation (covering any gender) and 'S spoštovanjem' before your signature.",
      culture: "Academic and executive Slovene avoids overclaiming—measured epistemic hedges like 'kaže, da' and 'nakazuje' project intellectual rigour."
    }
  },
  {
    id: 22, tier: "C2", lvl: "C2 · Near-Native Proficiency & Mastery", e: "🧭", t: "Slovene Dialects, Sociolects & Regional Identity", sl: "Slovenska narečja in pokrajinska identiteta", tag: "dialects", dur: "24 min",
    desc: "Recognise Slovenia's 7 major dialect groups and regional lexicon.",
    lessons: [
      { id: "22.1", title: "The 7 Dialect Groups", summary: "Akanje, pitch accent, regional markers." },
      { id: "22.2", title: "Decoding Regional Vocabulary", summary: "Čuj, pubec, nona, nono." }
    ],
    g: {
      t: "Dialectal Diversity",
      h: "<p>Over 40 dialects grouped into 7 bases.</p>"
    },
    w: [
      ["narečna raznolikost", "dialectal diversity", "nah-RECH-na", "f", "Slovenija slovi po narečni raznolikosti.", "Slovenia is renowned for dialectal diversity."],
      ["tonemski naglas", "pitch accent", "to-NEM-skee", "m", "Nekatera narečja še ohranjajo tonemski naglas.", "Some dialects still preserve pitch accent."],
      ["čuj / pubec", "hey / lad", "chooy", "", "Čuj, pubec, kam greš?", "Hey lad, where are you going?"],
      ["nona / nono", "grandmother / grandfather", "NO-na", "", "Pravijo nona in nono.", "They say nona and nono."],
      ["jezikovna zvrstnost", "linguistic stratification", "yeh-zee-KOV-na", "f", "Jezikovna zvrstnost se kaže v razliki med knjižnim in pogovornim jezikom.", "Linguistic stratification shows in the difference between standard and colloquial language."],
      ["zemljepisna narečna baza", "geographic dialect base", "zem-lyeh-PEES-na", "f", "Slovenska narečja delimo na sedem zemljepisnih narečnih baz.", "We divide Slovene dialects into seven geographic dialect bases."]
    ],
    lab: {
      dialogue: [
        ["Si slišal, kako hitro se spremeni govor, ko pripotuješ iz Ljubljane na Štajersko?", "Did you hear how quickly speech changes when you travel from Ljubljana to Styria?"],
        ["Seveda! Tam takoj slišiš «čuj» in «pubec», na Primorskem pa «nona» in «nono».", "Of course! There you immediately hear 'čuj' and 'pubec', while on the coast it's 'nona' and 'nono'."],
        ["Neverjetno je, da tako majhna država ohranja tolikšno narečno raznolikost in celo tonemski naglas.", "It's incredible that such a small country preserves such dialectal diversity and even pitch accent."],
        ["Zato je razumevanje jezikovne zvrstnosti pravi ključ do pristnega stika z domačini.", "That's why understanding linguistic stratification is the real key to authentic contact with locals."]
      ],
      reading: "Čeprav Slovenija meri le dobrih dvajset tisoč kvadratnih kilometrov, je njena narečna raznolikost izjemna: jezikoslovci ločijo sedem narečnih baz in več kot štirideset narečij. Od alpskih dolin s tonemskim naglasom do panonskih in primorskih govorov ostaja narečje živ izraz krajevne identitete.",
      prompt: "Explain why dialectal expressions strengthen regional identity in Slovenia despite its compact geography, contrasting two regions.",
      pron: "Listen for central Slovene 'akanje' (reduced vowels sounding closer to 'a'), Coastal Romance loanwords (nona, šjora), and Styrian/Carinthian intonation contours.",
      culture: "Far from being stigmatized, regional dialects are worn with affection—even television hosts and musicians happily sprinkle home-valley expressions into friendly banter."
    }
  },
  {
    id: 23, tier: "C2", lvl: "C2 · Near-Native Proficiency & Mastery", e: "✒️", t: "Literary Nuance, Rhetoric & Stylistic Mastery", sl: "Književni slog, retorika in jezikovna estetika", tag: "rhetoric", dur: "24 min",
    desc: "Appreciate and produce evocative prose, rhetorical figures, and word-order focus.",
    lessons: [
      { id: "23.1", title: "Information Structure & Word-Order", summary: "Theme-rheme progression (izhodišče in jedro)." },
      { id: "23.2", title: "Literary Prose & Poetry", summary: "Prešeren, Cankar, Kosovel." }
    ],
    g: {
      t: "Functional Sentence Perspective",
      h: "<p>Known topic (<i>izhodišče</i>) first; new focus (<i>jedro</i>) at the end.</p>"
    },
    w: [
      ["členitev po aktualnosti", "functional sentence perspective", "chleh-NEE-tev", "f", "Členitev po aktualnosti določa, katera beseda stoji na koncu stavka.", "Functional sentence perspective decides which word stands at the end of the sentence."],
      ["slogovna zaznamovanost", "stylistic markedness", "SLO-gov-na", "f", "Pisatelj z izbiro besed doseže močno slogovno zaznamovanost.", "Through word choice the writer achieves strong stylistic markedness."],
      ["pretanjen občutek za jezik", "refined intuition for language", "preh-TAHN-yen", "m", "Dober prevajalec potrebuje pretanjen občutek za jezik.", "A good translator needs a refined intuition for language."],
      ["metaforična večplastnost", "metaphorical multilayeredness", "meh-tah-FO-reech-na", "f", "Pesem odlikuje metaforična večplastnost.", "The poem is distinguished by its metaphorical multilayeredness."],
      ["retorično vprašanje", "rhetorical question", "reh-TO-reech-no", "n", "Z retoričnim vprašanjem je pritegnil občinstvo.", "He engaged the audience with a rhetorical question."],
      ["suvereno obvladovanje", "commanding mastery", "soo-veh-REH-no", "n", "Cilj tečaja je suvereno obvladovanje jezika.", "The course goal is commanding mastery of the language."]
    ],
    lab: {
      dialogue: [
        ["Zakaj je Cankarjeva proza tudi danes tako slogovno prepričljiva?", "Why is Cankar's prose still so stylistically compelling today?"],
        ["Zaradi pretanjenega občutka za ritem, metaforične večplastnosti in spretne členitve po aktualnosti.", "Because of his refined feeling for rhythm, metaphorical multilayeredness, and skilful information structure."],
        ["Opazil sem, da z inverzijo poudari prav zadnjo besedo v stavku.", "I noticed that through inversion he highlights the very last word in the clause."],
        ["Točno tako — z namerno slogovno zaznamovanostjo in retoričnim vprašanjem doseže suvereno obvladovanje bralčeve pozornosti.", "Exactly—through deliberate stylistic markedness and rhetorical questioning he achieves commanding control of the reader's attention."]
      ],
      reading: "V slovenski leposlovni tradiciji, od Prešernovih sonetov do Kosovelove avantgarde, besedni red ni zgolj slovnično pravilo, temveč nosilec pomenskega poudarka. Pretanjen občutek za členitev po aktualnosti loči suhoparno sporočanje od živahne retorike.",
      prompt: "Rearrange one sentence twice to shift its 'jedro' (new information focus) to the end, explaining the difference in emphasis.",
      pron: "Read literary prose aloud with measured pauses before the final stressed 'jedro' (rheme) so the emphasis lands naturally.",
      culture: "Because Slovene cases clarify who acts on whom, writers enjoy extraordinary word-order freedom—turning ordinary prose into musical cadence."
    }
  },
  {
    id: 24, tier: "C2", lvl: "C2 · Near-Native Proficiency & Mastery", e: "👑", t: "C2 Capstone: Native-Level Synthesis & Rhetoric", sl: "Zaključni modul C2: sinteza in mojstrstvo", tag: "capstone", dur: "25 min",
    desc: "Synthesise grammatical precision, pragmatic subtlety, and persuasive rhetoric at near-native mastery.",
    lessons: [
      { id: "24.1", title: "Subtle Pragmatics & Irony", summary: "Reading between the lines." },
      { id: "24.2", title: "C2 Mastery Assessment", summary: "Comprehensive integration across all levels." }
    ],
    g: {
      t: "Near-Native Synthesis",
      h: "<p>Combine structural accuracy with pragmatic agility.</p>"
    },
    w: [
      ["medkulturna zmožnost", "intercultural competence", "med-kool-TOOR-na", "f", "Za delo v tujini je ključna medkulturna zmožnost.", "Intercultural competence is key for working abroad."],
      ["brati med vrsticami", "to read between the lines", "BRAH-tee", "", "Dober bralec zna brati med vrsticami.", "A good reader knows how to read between the lines."],
      ["izpiljen slog", "honed style", "eez-PEEL-yen", "m", "Njeni eseji slovijo po izpiljenem slogu.", "Her essays are renowned for their honed style."],
      ["jezikovna kultura", "language cultivation", "yeh-zee-KOV-na", "f", "Skrb za jezikovno kulturo bogati vso skupnost.", "Care for language cultivation enriches the whole community."],
      ["poglobljena analiza", "in-depth analysis", "po-glob-LYEH-na", "f", "Poglobljena analiza razkriva skrite vzorce.", "An in-depth analysis reveals hidden patterns."],
      ["Čestitke za mojstrstvo!", "Congratulations on your mastery!", "cheh-STEET-keh", "", "Čestitke za mojstrstvo — osvojili ste celoten program!", "Congratulations on your mastery — you have completed the whole programme!"]
    ],
    lab: {
      dialogue: [
        ["Po toliko opravljenih modulih lahko zdaj resnično beremo med vrsticami.", "After so many completed modules we can now truly read between the lines."],
        ["Da, jezikovna kultura ni le poznavanje sklonov, temveč predvsem medkulturna zmožnost.", "Yes, language cultivation isn't just knowing cases, but above all intercultural competence."],
        ["Tvoj izpiljen slog in poglobljena analiza v slovenščini sta navdihujoča.", "Your honed style and in-depth analysis in Slovene are inspiring."],
        ["Čestitke za mojstrstvo! Vsak pogovor je zdaj nov ustvarjalen izziv.", "Congratulations on your mastery! Every conversation is now a new creative challenge."]
      ],
      reading: "Pot od prvih pozdravov do suverenega izražanja zahteva vztrajnost, radovednost in posluh za medkulturno zmožnost. Kdor zmore združiti natančno skladnjo, izpiljen slog in zmožnost branja med vrsticami, ni osvojil le jezika, temveč celoten kulturni prostor.",
      prompt: "Deliver a brief 4-sentence closing reflection in Slovene weaving together what changed most in your comprehension and how you plan to keep cultivating your style.",
      pron: "Sustain balanced intonation across complex multi-clause periods, placing subtle emphasis on contrastive pairs ('ni le..., temveč...').",
      culture: "Even fluent speakers cherish Slovenia's 'lektorji' (language editors) and consult dictionaries like SSKJ2 and Pravopis out of genuine pride in language care."
    }
  },
  {
    id: 25, tier: "C1", lvl: "C1 · Cultural Idioms & Sayings", e: "🧿", t: "Slovene Idioms, Sayings & Cultural Proverbs", sl: "Slovenski frazemi, reki in pregovori", tag: "idioms", dur: "22 min",
    desc: "Explore quintessential Slovene idioms, folk proverbs, and cultural sayings.",
    lessons: [
      { id: "25.1", title: "Everyday Slovene Idioms", summary: "Metati polena pod noge, imeti maslo na glavi." },
      { id: "25.2", title: "Folk Proverbs (Pregovori in reki)", summary: "Kdor visoko leta, nizko pade." }
    ],
    g: {
      t: "Cultural Metaphors & Proverbial Syntax",
      h: "<p>Many proverbs begin with <b>Kdor</b> (Whoever…): <i><b>Kdor</b> prej pride, prej melje</i>.</p>"
    },
    w: [
      ["Brez muje se še čevelj ne obuje.", "Nothing comes without effort.", "brez MOO-yeh", "", "Vadi vsak dan — brez muje se še čevelj ne obuje!", "Practice daily — nothing comes without effort!"],
      ["Kdor prej pride, prej melje.", "First come, first served.", "kdor prey", "", "Vstopnice gredo hitro: kdor prej pride, prej melje.", "Tickets go fast: first come, first served."],
      ["metati polena pod noge", "to put obstacles in the way", "MEH-tah-tee", "", "Metali so nam polena pod noge.", "They put obstacles in our way."],
      ["imeti maslo na glavi", "to have a guilty conscience", "MAHS-lo", "", "Tudi on ima precej masla na glavi.", "He has quite a guilty conscience."],
      ["kupiti mačka v žaklju", "to buy a pig in a poke", "KOO-pee-tee", "", "Pazi, da ne kupiš mačka v žaklju.", "Beware of buying a pig in a poke."],
      ["Kdor visoko leta, nizko pade.", "Pride comes before a fall.", "vee-SO-ko", "", "Kdor visoko leta, nizko pade.", "Pride comes before a fall."],
      ["Po toči zvoniti je prepozno.", "No use crying over spilt milk.", "po TO-chee", "", "Po toči zvoniti je prepozno.", "It's too late after the hailstorm."],
      ["Vsaka palica ima dva konca.", "Every stick has two ends.", "VSAH-ka", "", "Vsaka palica ima dva konca.", "There are two sides to every story."],
      ["Vaja dela mojstra.", "Practice makes perfect.", "VAH-ya", "", "Vaja dela mojstra!", "Practice makes perfect!"],
      ["Kjer je dim, je tudi ogenj.", "Where there's smoke, there's fire.", "kyer", "", "Kjer je dim, je tudi ogenj.", "Where there's smoke, there's fire."]
    ],
    lab: {
      dialogue: [
        ["Ne boj se težjih sklonov — saj veš, da vaja dela mojstra!", "Don't be afraid of harder cases — you know practice makes perfect!"],
        ["Res je, brez muje se še čevelj ne obuje. Ampak pazi, da pri tem ne kupiš mačka v žaklju.", "True, nothing comes without effort. Still, be careful not to buy a pig in a poke."],
        ["A res misliš, da nam konkurenca meče polena pod noge?", "Do you really think the competition is putting logs under our feet?"],
        ["Kjer je dim, je tudi ogenj — vsaka palica ima dva konca, zato preverimo dejstva pred odločitvijo.", "Where there's smoke there's fire—every stick has two ends, so let's check the facts before deciding."]
      ],
      reading: "Slovenski pregovori odražajo modrost vsakdanjega življenja, od dela na kmetiji do previdnosti pri trgovanju. Ko kdo obljublja hitre uspehe brez truda, se domačini le nasmehnejo in spomnijo: «Brez muje se še čevelj ne obuje» ter «Kdor prej pride, prej melje.»",
      prompt: "Pick two Slovene proverbs from this lesson and invent a short realistic situation where a native speaker would drop each one naturally into conversation.",
      pron: "Proverbs often rhyme internally ('brez muje ... ne obuje') and pause cleanly at the comma between the 'kdor' condition and the consequence.",
      culture: "Many classic sayings stem from rural Slovenian heritage—ringing church bells against hailstorms ('po toči zvoniti'), grain mills ('prej melje'), and village markets ('maček v žaklju')."
    }
  }
];

// ================= A1–B1 COMMUNICATIVE COURSE EXPANSION =================
// Each module combines lexical input, a focused grammar point, a model dialogue,
// a short reading, pronunciation guidance, and a productive real-world task.

const EXTRA_MODULES: any[] = [
  {
    id:26,tier:"A1",lvl:"A1 · Beginner Foundations",e:"🪪",t:"Personal Information & Where You’re From",sl:"Osebni podatki in izvor",tag:"biti",dur:"18 min",
    desc:"Introduce yourself, spell your name, share your nationality and languages, and ask for basic personal information.",
    lessons:[{id:"26.1",title:"Names, spelling & introductions",summary:"Kako ti je ime? Kako se piše?"},{id:"26.2",title:"Countries, nationalities & languages",summary:"Sem iz …, po narodnosti sem …, govorim …"},{id:"26.3",title:"Polite questions & personal details",summary:"Formal vi, question words and short answers."}],
    g:{t:"Personal questions and prepositions",h:"<p>Use <b>Kako vam je ime?</b> in a formal situation and <b>Kako ti je ime?</b> informally. For origin, use <b>iz + rodilnik</b>: <i>iz Slovenije, iz Nemčije, iz Anglije</i>. Languages are often used with <b>govoriti</b>: <i>Govorim angleško in malo slovensko.</i></p>"},
    w:[["Kako vam je ime?","What is your name? (formal)","KAH-ko vahm yeh EE-meh","","Kako vam je ime? — Ime mi je Ana.","What is your name? — My name is Ana."],["Prihajam iz …","I come from …","pree-HAH-yam eez","","Prihajam iz Kanade.","I come from Canada."],["po narodnosti","by nationality","po nah-ROHD-no-stee","","Po narodnosti sem Slovenka.","I am Slovenian by nationality."],["Govorim angleško.","I speak English.","go-VO-reem ahng-LEHSH-ko","","Govorim angleško in francosko.","I speak English and French."],["Kako se piše?","How is it spelled?","KAH-ko seh PEE-sheh","","Kako se piše vaš priimek?","How is your surname spelled?"],["priimek","surname","PREE-ee-mek","m","Moj priimek je Novak.","My surname is Novak."]],
    lab:{dialogue:[["Živjo! Kako ti je ime?","Hi! What’s your name?"],["Ime mi je Alex. Pa ti?","My name is Alex. And you?"],["Jaz sem Nika. Od kod prihajaš?","I’m Nika. Where are you from?"],["Prihajam iz Irske, govorim angleško in malo slovensko.","I come from Ireland; I speak English and a little Slovene."]],reading:"Živjo! Ime mi je Sara. Prihajam iz Španije, zdaj pa živim v Ljubljani. Govorim špansko, angleško in malo slovensko. Moj prijatelj Mark je iz Kanade.",prompt:"Record or say a 4–5 sentence introduction. Include your name, where you are from, where you live, the languages you speak, and one question for a new person.",pron:"Practise the contrast between č, š and ž: čaj, še, življenje. Say your name slowly, then spell it aloud.",culture:"In first meetings, Slovenians may use formal vi with adults they do not know. People often switch to ti when invited: lahko tikava?"}
  },
  {
    id:27,tier:"A1",lvl:"A1 · Beginner Foundations",e:"👨‍👩‍👧",t:"Family, People & Descriptions",sl:"Družina, ljudje in opisi",tag:"gender",dur:"18 min",
    desc:"Talk about family members, describe people, and match nouns, possessives and adjectives for gender and number.",
    lessons:[{id:"27.1",title:"Family members & relationships",summary:"Mama, oče, brat, sestra, partner …"},{id:"27.2",title:"Adjectives and agreement",summary:"Dober/dobra/dobro; moj/moja/moje."},{id:"27.3",title:"Describing appearance and personality",summary:"Simple descriptions with je, ima and adjective agreement."}],
    g:{t:"Adjective and possessive agreement",h:"<p>Adjectives and possessives agree with the noun in gender and number: <b>moj brat</b> (masculine), <b>moja sestra</b> (feminine), <b>moje mesto</b> (neuter). For two, notice the noun forms <i>dva brata, dve sestri, dve mesti</i>. Compare <i>prijazen oče, prijazna mama, prijazno dekle</i>.</p>"},
    w:[["družina","family","droo-ZHEE-na","f","Moja družina živi blizu Maribora.","My family lives near Maribor."],["starši","parents","STAH-rshee","m","Moji starši živijo na podeželju.","My parents live in the countryside."],["bratranec","male cousin","brah-TRAH-nets","m","Moj bratranec študira v Kopru.","My male cousin studies in Koper."],["sestra","sister","SEHS-tra","f","Moja sestra je zelo zabavna.","My sister is very funny."],["prijazen / prijazna","kind, friendly","pree-YAH-zen / -na","","Naš sosed je prijazen.","Our neighbour is friendly."],["visok / visoka","tall","VEE-sok / VEE-so-ka","","Moja mama je visoka.","My mother is tall."]],
    lab:{dialogue:[["Ali imaš brate ali sestre?","Do you have brothers or sisters?"],["Imam enega brata in dve sestri.","I have one brother and two sisters."],["Kakšna je tvoja sestra?","What is your sister like?"],["Je prijazna, ustvarjalna in zelo zabavna.","She is kind, creative and very funny."]],reading:"To je moja družina. Moj oče je visok in ima rjave lase. Mama je prijazna in rada bere. Imam mlajšega brata, ki študira, in starejšo sestro, ki dela v Ljubljani.",prompt:"Describe three people in your family or chosen family. Use at least four adjectives and two possessive forms.",pron:"Keep adjective endings clear: prijazen, prijazna, prijazno. Listen for the final vowel and repeat each phrase as a complete unit.",culture:"Family vocabulary can include close friends and chosen family too. When unsure about someone's relationship, ask politely rather than assume."}
  },
  {
    id:28,tier:"A1",lvl:"A1 · Beginner Foundations",e:"⏰",t:"Daily Routine, Days & Clock Time",sl:"Dnevna rutina, dnevi in ura",tag:"verbs",dur:"20 min",
    desc:"Describe a normal day, tell the time, say when activities happen, and use common present-tense verbs.",
    lessons:[{id:"28.1",title:"Daily routine verbs",summary:"Vstati, zajtrkovati, delati, počivati, iti spat."},{id:"28.2",title:"Days, parts of the day & clock time",summary:"Ob sedmih, zjutraj, popoldne, zvečer."},{id:"28.3",title:"Frequency and sequencing",summary:"Vedno, pogosto, včasih, najprej, potem."}],
    g:{t:"Present tense and time expressions",h:"<p>Use the present tense for routines: <i>Vsak dan vstanem ob sedmih.</i> For clock time, use <b>ob + ura</b>: <i>ob osmih, ob pol devetih</i>. Put frequency adverbs near the verb: <i>Vedno zajtrkujem doma. Občasno delam od doma.</i></p>"},
    w:[["vstati","to get up","v-STAH-tee","","Ob delavnikih vstanem ob sedmih.","On weekdays I get up at seven."],["zajtrkovati","to have breakfast","zai-TRKOH-vah-tee","","Zajtrkujem doma.","I have breakfast at home."],["ob pol osmih","at half past seven","ob pol OH-smeeh","","Sestanek je ob pol osmih.","The meeting is at half past seven."],["delavnik","working day","deh-LAHV-neek","m","Med delavnikom delam v pisarni.","I work in the office on a weekday."],["pogosto","often","poh-GOH-sto","","Pogosto grem v službo z avtobusom.","I often go to work by bus."],["pred spanjem","before sleep","pred SPAHN-yem","","Pred spanjem berem knjigo.","I read a book before sleeping."]],
    lab:{dialogue:[["Kdaj običajno vstaneš?","When do you usually get up?"],["Ob delavnikih ob šestih, ob koncu tedna pa pozneje.","At six on weekdays, but later at weekends."],["Kaj narediš najprej?","What do you do first?"],["Najprej spijem kavo, potem pa grem na delo.","First I drink coffee, then I go to work."]],reading:"Moj običajen dan se začne ob pol sedmih. Najprej se stuširam in pripravim zajtrk. Ob osmih grem od doma. Popoldne se vrnem, skuham večerjo in se včasih dobim s prijatelji.",prompt:"Create a spoken or written timetable for a typical weekday. Include five times, five verbs and two frequency expressions.",pron:"Practise connected speech in ob osmih, ob enajstih and grem na delo. Keep the stress natural rather than stressing every syllable equally.",culture:"Slovene schedules often use the 24-hour clock in timetables and formal contexts. In conversation, context helps distinguish 7:00 from 19:00."}
  },
  {
    id:29,tier:"A1",lvl:"A1 · Beginner Foundations",e:"🏠",t:"My Home, Rooms & Everyday Objects",sl:"Moj dom, prostori in predmeti",tag:"locative-time",dur:"20 min",
    desc:"Name rooms and household objects, describe where things are, and use basic location phrases.",
    lessons:[{id:"29.1",title:"Rooms and furniture",summary:"Kuhinja, dnevna soba, spalnica, miza …"},{id:"29.2",title:"Where is it? Location phrases",summary:"Na mizi, v omari, poleg postelje."},{id:"29.3",title:"There is / there are",summary:"V stanovanju je …; v sobi so …"}],
    g:{t:"Location: v/na + mestnik",h:"<p>For a static location, use <b>v</b> or <b>na</b> with the locative (mestnik): <i>v kuhinji, v sobi, na mizi, na balkonu</i>. This differs from direction: <i>Grem v kuhinjo</i> (movement into) but <i>Sem v kuhinji</i> (location).</p>"},
    w:[["stanovanje","apartment","stah-no-VAH-nyeh","n","Živim v majhnem stanovanju.","I live in a small apartment."],["dnevna soba","living room","DNEHV-na SOH-ba","f","V dnevni sobi je velik kavč.","There is a large sofa in the living room."],["kuhinja","kitchen","koo-HEEN-ya","f","Kuhinja je poleg jedilnice.","The kitchen is next to the dining room."],["omara","cupboard, wardrobe","oh-MAH-ra","f","Ključi so v omari.","The keys are in the cupboard."],["na polici","on the shelf","na poh-LEE-tsee","","Knjige so na polici.","The books are on the shelf."],["udoben","comfortable","oo-DOH-ben","","Imamo udoben kavč.","We have a comfortable sofa."]],
    lab:{dialogue:[["Kje je kopalnica?","Where is the bathroom?"],["Na koncu hodnika, nasproti spalnice.","At the end of the hallway, opposite the bedroom."],["Ali je pralni stroj v kopalnici?","Is the washing machine in the bathroom?"],["Ne, v kuhinji je, poleg hladilnika.","No, it’s in the kitchen, next to the fridge."]],reading:"Moje stanovanje ima dve spalnici, majhno kuhinjo in svetlo dnevno sobo. Na balkonu imam nekaj rastlin. V dnevni sobi je velika knjižna omara, poleg nje pa stoji udoben kavč.",prompt:"Describe your room or ideal home. Mention five objects and where they are using v, na, poleg and nasproti.",pron:"Practise the consonant cluster in stanovanje and the palatal nj in kuhinja. Repeat the whole sentence, not only the isolated word.",culture:"Housing descriptions often mention whether a place has a balkon, klet (cellar) or parkirno mesto (parking space)—useful details when looking for a rental."}
  },
  {
    id:30,tier:"A1",lvl:"A1 · Beginner Foundations",e:"🚌",t:"Getting Around: Transport & Directions",sl:"Prevoz in orientacija",tag:"accusative",dur:"20 min",
    desc:"Ask for and understand simple directions, name transport options, and buy a ticket.",
    lessons:[{id:"30.1",title:"Transport and tickets",summary:"Avtobus, vlak, vozovnica, postaja."},{id:"30.2",title:"Asking for directions",summary:"Kje je …? Kako pridem do …?"},{id:"30.3",title:"Movement and destination",summary:"Grem v/na …; peljem se z …"}],
    g:{t:"Movement: destination and means",h:"<p>Use <b>v/na + tožilnik</b> for destinations: <i>Grem v center. Grem na postajo.</i> Use <b>z/s + orodnik</b> for means of transport: <i>z avtobusom, z vlakom, s kolesom</i>. For a static location, compare <i>na postaji</i>.</p>"},
    w:[["vozovnica","ticket","voh-ZOHV-neet-sa","f","Kje lahko kupim vozovnico?","Where can I buy a ticket?"],["avtobusna postaja","bus station","AHV-to-boos-na poh-STAH-ya","f","Avtobusna postaja je blizu.","The bus station is nearby."],["naravnost","straight ahead","nah-rahv-NOST","","Pojdite naravnost do semaforja.","Go straight ahead to the traffic lights."],["zavijte levo","turn left (formal/plural)","zah-VEEY-teh LEH-vo","","Pri mostu zavijte levo.","Turn left at the bridge."],["z vlakom","by train","z VLAH-kom","","V Maribor grem z vlakom.","I’m going to Maribor by train."],["koliko časa","how long","koh-LEE-koh CHAH-sah","","Koliko časa traja pot?","How long does the journey take?"]],
    lab:{dialogue:[["Oprostite, kako pridem do železniške postaje?","Excuse me, how do I get to the railway station?"],["Pojdite naravnost in pri semaforju zavijte desno.","Go straight and turn right at the traffic lights."],["Je daleč?","Is it far?"],["Ne, približno deset minut peš.","No, about ten minutes on foot."]],reading:"Luka gre danes v Celje. Do postaje se pelje z avtobusom, nato pa potuje z vlakom. Vozovnico kupi na spletu. Vlak odpelje ob 9.15 s tretjega tira.",prompt:"Explain how to travel from your home to a familiar place. Give at least three directions and name the transport you use.",pron:"Notice the difference between levo and desno and practise the consonant cluster železniška. Repeat direction phrases with clear word stress.",culture:"In Slovenia, urban buses are often called mestni avtobus. In Ljubljana, the city bus system uses the Urbana card or other supported payment methods."}
  },
  {
    id:31,tier:"A2",lvl:"A2 · Elementary Communication",e:"🩺",t:"Health, Body & At the Pharmacy",sl:"Zdravje, telo in lekarna",tag:"verbs",dur:"22 min",
    desc:"Describe common symptoms, ask for basic help, and understand simple pharmacy interactions.",
    lessons:[{id:"31.1",title:"Body parts and symptoms",summary:"Glava, grlo, trebuh; boli me …"},{id:"31.2",title:"At the pharmacy",summary:"Potrebujem nekaj za …; kako pogosto?"},{id:"31.3",title:"Advice and necessity",summary:"Morati, lahko, priporočati; naj počivam."}],
    g:{t:"Expressing pain with boleti",h:"<p>Slovene often expresses pain with <b>boleti</b> and an accusative pronoun: <i>Boli me glava. Bolijo me noge.</i> For advice, use <b>morati</b> + infinitive: <i>Morate počivati.</i> A polite request is <i>Ali mi lahko pomagate?</i></p>"},
    w:[["glavobol","headache","glah-VOH-bol","m","Imam hud glavobol.","I have a bad headache."],["boleče grlo","sore throat","bo-LEH-cheh GR-lo","n","Že dva dni imam boleče grlo.","I have had a sore throat for two days."],["zdravilo","medicine","zdrah-VEE-lo","n","Potrebujem zdravilo proti kašlju.","I need medicine for a cough."],["lekarna","pharmacy","leh-KAHR-na","f","Kje je najbližja lekarna?","Where is the nearest pharmacy?"],["počivati","to rest","poh-CHEE-vah-tee","","Danes moram počivati.","I have to rest today."],["dvakrat na dan","twice a day","DVAH-kraht na DAHN","","Zdravilo vzemite dvakrat na dan.","Take the medicine twice a day."]],
    lab:{dialogue:[["Dober dan. Kako vam lahko pomagam?","Good day. How can I help you?"],["Boli me grlo in kašljam.","My throat hurts and I’m coughing."],["Kako dolgo že imate težave?","How long have you had the problem?"],["Približno tri dni.","About three days."],["Tukaj je sirup. Vzemite ga po navodilih.","Here is a syrup. Take it according to the instructions."]],reading:"Maja se ne počuti dobro. Boli jo glava in ima vročino. Poklicala je ambulanto in se naročila na pregled. Zdravnica ji je svetovala počitek in veliko tekočine.",prompt:"Role-play a pharmacy visit. Explain two symptoms, say how long you have had them, and ask how to use a product. This is language practice, not medical advice.",pron:"Practise the dr cluster and stress in zdravilo (zdrah-VEE-lo), the vocalic r in grlo (GR-lo), and the šlj cluster in kašelj (KAH-shel).",culture:"Lekarna means pharmacy; lekarniški farmacevt can advise about non-prescription products. For urgent medical needs, use local emergency services."}
  },
  {
    id:32,tier:"A2",lvl:"A2 · Elementary Communication",e:"🏨",t:"Travel, Accommodation & Making Plans",sl:"Potovanja, nastanitev in načrti",tag:"future",dur:"22 min",
    desc:"Book accommodation, ask about facilities, describe travel plans, and handle simple problems.",
    lessons:[{id:"32.1",title:"Booking a room",summary:"Imate prosto sobo? Za koliko noči?"},{id:"32.2",title:"Facilities and requests",summary:"Zajtrk, parkirišče, prijava, odjava."},{id:"32.3",title:"Future plans and arrangements",summary:"Jutri bom …; nameravam …"}],
    g:{t:"Future tense with bom/bova/bomo",h:"<p>Form the future with the present form of <b>biti</b> + the -l participle: <i>Jutri bom potoval/potovala. Naslednji teden bomo obiskali Bled.</i> The participle agrees with the subject in gender and number. Use <b>nameravati</b> for intention: <i>Nameravam ostati tri dni.</i></p>"},
    w:[["prosta soba","available room","PROH-stah SOH-bah","f","Ali imate prosto sobo za dve osebi?","Do you have a room available for two people?"],["prenočiti","to stay overnight","preh-noh-CHEE-tee","","Želiva prenočiti za dve noči.","We would like to stay for two nights."],["zajtrk je vključen","breakfast is included","ZAI-trk yeh v-klyoo-chen","","Ali je zajtrk vključen v ceno?","Is breakfast included in the price?"],["prijava","check-in","pree-YAH-vah","f","Prijava je po tretji uri.","Check-in is after three."],["odpovedati","to cancel","od-poh-VEH-dah-tee","","Žal moram odpovedati rezervacijo.","Unfortunately I have to cancel the reservation."],["nastanitev","accommodation","nah-stah-nee-TEHV","f","Nastanitev je blizu jezera.","The accommodation is near the lake."]],
    lab:{dialogue:[["Dober večer. Imava rezervacijo na ime Novak.","Good evening. We have a reservation under the name Novak."],["Za koliko noči?","For how many nights?"],["Za tri noči. Ali je zajtrk vključen?","For three nights. Is breakfast included?"],["Da, zajtrk je od sedmih do desetih.","Yes, breakfast is from seven to ten."]],reading:"Naslednji mesec bosta Tina in Rok potovala po Sloveniji. Dve noči bosta ostala v Bohinju, nato bosta šla v Piran. Rezervirala sta majhen hotel z zajtrkom in parkiriščem.",prompt:"Plan a three-day trip in Slovenia. Say where you will go, how you will travel, where you will stay and what you will do each day.",pron:"Contrast bom, boš, bo and bomo. Practise the future auxiliary without dropping it: jutri bom šel/šla.",culture:"When booking, a reservation is often under the phrase na ime … (under the name …). Check-in and check-out times are usually stated by the accommodation."}
  },
  {
    id:33,tier:"A2",lvl:"A2 · Elementary Communication",e:"🛍️",t:"Clothes, Shopping & Comparing Options",sl:"Oblačila, nakupovanje in primerjanje",tag:"comparative",dur:"22 min",
    desc:"Shop for clothes, ask about sizes and prices, compare products, and explain preferences.",
    lessons:[{id:"33.1",title:"Clothes, colours and sizes",summary:"Majica, hlače, številka, preizkusiti."},{id:"33.2",title:"Comparatives and superlatives",summary:"Večji, cenejši, najlepši, najbolj udoben."},{id:"33.3",title:"Returns and preferences",summary:"Rad/rada bi, raje imam, lahko zamenjam?"}],
    g:{t:"Comparison: bolj, -ši and najbolj",h:"<p>Many adjectives form a comparative with <b>-ši/-ji</b> (lep → lepši, drag → dražji), while others use <b>bolj + adjective</b> (bolj udoben). The superlative uses <b>naj-</b> or <b>najbolj</b>: <i>najcenejši, najbolj praktičen</i>. Agree the adjective with the noun.</p>"},
    w:[["pomeriti","to try on","poh-MEH-ree-tee","","Ali lahko pomerim to jakno?","Can I try on this jacket?"],["številka","size, number","SHTEH-veel-kah","f","Imate to v večji številki?","Do you have this in a larger size?"],["cenejši","cheaper","tseh-NEHY-shee","","Ta pulover je cenejši.","This sweater is cheaper."],["udoben","comfortable","oo-DOH-ben","","Iščem udobne čevlje.","I’m looking for comfortable shoes."],["račun","receipt, bill","rah-CHOON","m","Ali lahko dobim račun?","Could I have a receipt?"],["zamenjati","to exchange","zah-meh-NYAH-tee","","Ali lahko zamenjam velikost?","Can I exchange the size?"]],
    lab:{dialogue:[["Dober dan. Iščem črne čevlje.","Good day. I’m looking for black shoes."],["Kakšno številko potrebujete?","What size do you need?"],["Številko 39. Ali lahko pomerim te?","Size 39. Can I try these on?"],["Seveda. Ta model je tudi lažji.","Of course. This model is also lighter."]],reading:"Nina išče novo zimsko jakno. Rdeča jakna ji je všeč, vendar je modra toplejša in cenejša. Obe pomeri. Na koncu kupi modro, ker je bolj praktična.",prompt:"Compare two items you might buy. Use at least three comparative forms and explain which one you prefer and why.",pron:"Practise adjective endings in črn/črna/črno and comparative forms dražji, cenejša. Keep the ž sound voiced.",culture:"In shops, a polite request often starts with Ali lahko …? Keep the receipt (račun) if you may need to exchange an item."}
  },
  {
    id:34,tier:"A2",lvl:"A2 · Elementary Communication",e:"🎉",t:"Invitations, Socialising & Making Arrangements",sl:"Vabila, druženje in dogovarjanje",tag:"conditional",dur:"22 min",
    desc:"Invite people, accept or decline politely, suggest alternatives, and arrange a time and place.",
    lessons:[{id:"34.1",title:"Inviting and responding",summary:"Bi šel/šla z mano? Z veseljem! Žal ne morem."},{id:"34.2",title:"Suggestions and polite requests",summary:"Lahko bi …; kaj če …?; ali bi …?"},{id:"34.3",title:"Dates, times and arrangements",summary:"V petek popoldne, ob šestih, dobiva se pri …"}],
    g:{t:"Conditional with bi",h:"<p>Use the conditional particle <b>bi</b> with the -l participle to make polite suggestions and hypothetical plans: <i>Bi šla na kavo? Rad bi prišel, ampak nimam časa.</i> For a suggestion, try <i>Kaj če bi šla v kino?</i> The participle agrees in gender and number.</p>"},
    w:[["Bi šel/šla na kavo?","Would you go for a coffee?","bee shel / shlah na KAH-vo","","Bi šla jutri na kavo?","Would you go for a coffee tomorrow?"],["Z veseljem!","With pleasure!","z veh-SEH-lyem","","Z veseljem pridem na večerjo.","I’d be delighted to come to dinner."],["Žal ne morem.","Unfortunately I can’t.","zhal neh MOH-rem","","Žal ne morem v soboto.","Unfortunately I can’t on Saturday."],["Kaj če …?","What if …?","kai cheh","","Kaj če se dobimo ob šestih?","What if we meet at six?"],["prestaviti","to reschedule","preh-stah-VEET-ee","","Lahko prestavimo na petek?","Can we move it to Friday?"],["dogovoriti se","to arrange, agree","doh-goh-VOH-ree-tee seh","","Dogovoriva se za jutri.","Let’s arrange it for tomorrow."]],
    lab:{dialogue:[["Živjo, ali bi šla v soboto na koncert?","Hi, would you like to go to a concert on Saturday?"],["Z veseljem! Ob kateri uri?","I’d love to! What time?"],["Koncert se začne ob osmih. Dobiva se ob pol sedmih?","The concert starts at eight. Shall we meet at half past six?"],["Odlično. Se vidiva pred dvorano.","Great. See you in front of the hall."]],reading:"Prijatelji načrtujejo piknik. V soboto bo verjetno deževalo, zato predlagajo nedeljo. Dobijo se ob enajstih v parku. Vsak bo prinesel nekaj hrane ali pijače.",prompt:"Write a short message inviting a friend to an activity. Include a date, time, place, and a polite alternative if they are unavailable.",pron:"The conditional particle bi is short and usually unstressed. Practise it as part of a phrase: Bi šla …? Rad bi … Kaj če bi …?",culture:"A direct invitation can be friendly, but a softener such as Bi želel/želela …? or Kaj če …? can make a suggestion sound less demanding."}
  },
  {
    id:35,tier:"A2",lvl:"A2 · Elementary Communication",e:"🕰️",t:"Past Experiences & Telling What Happened",sl:"Pretekle izkušnje in pripovedovanje",tag:"past",dur:"24 min",
    desc:"Talk about yesterday, last weekend and past experiences using gender-marked past forms and time expressions.",
    lessons:[{id:"35.1",title:"Past tense: auxiliary + participle",summary:"Sem delal/delala; sva šla/šli; smo videli."},{id:"35.2",title:"Time expressions and sequence",summary:"Včeraj, pred kratkim, najprej, potem, nazadnje."},{id:"35.3",title:"Asking follow-up questions",summary:"Kje si bil/a? Kaj se je zgodilo? Kako je bilo?"}],
    g:{t:"Past tense agreement",h:"<p>Build the past tense with present <b>biti</b> + the -l participle: <i>Včeraj sem kuhal/kuhala.</i> The participle agrees with the subject: <i>Midva sva šla</i> (two men or mixed pair), <i>midve sva šli</i> (two women), <i>oni so prišli</i>. Sequence events with najprej, potem and nazadnje.</p>"},
    w:[["prejšnji teden","last week","PREY-shnyee TEH-den","m","Prejšnji teden sem obiskal/a starše.","Last week I visited my parents."],["zgodilo se je","it happened","z-GOH-dee-lo seh yeh","","Kaj se je zgodilo?","What happened?"],["obiskati","to visit","oh-bee-SKAH-tee","","V soboto smo obiskali muzej.","On Saturday we visited the museum."],["izlet","trip, excursion","EE-zlet","m","Šli smo na izlet na Bled.","We went on a trip to Bled."],["nazadnje","finally, lastly","nah-ZAHD-nyeh","","Nazadnje smo šli domov.","Finally, we went home."],["spoznati","to meet, get to know","spoh-ZNAH-tee","","Na potovanju sem spoznal/a nove ljudi.","I met new people while travelling."]],
    lab:{dialogue:[["Kako si preživel/a vikend?","How was your weekend?"],["Odlično. V soboto sem šel/šla na pohod.","Great. On Saturday I went hiking."],["Kam pa?","Where to?"],["Na Šmarno goro. Potem sem se dobil/a s prijatelji.","To Šmarna gora. Afterwards I met friends."]],reading:"Prejšnjo soboto sta Eva in Jan obiskala Piran. Zjutraj sta se sprehodila ob morju, nato sta pojedla kosilo v majhni restavraciji. Popoldne sta si ogledala staro mestno jedro in se zvečer vrnila domov.",prompt:"Tell a 6–8 sentence story about a recent day or trip. Include when, where, who with, what happened first/next/last, and how you felt.",pron:"Past participles change with gender: delal/delala/delalo and šel/šla/šlo. Say the full auxiliary phrase clearly: sem delala, sva šla, smo videli.",culture:"When telling a story, Slovene speakers often use time anchors such as prejšnji vikend, včeraj zvečer and pred dvema dnevoma."}
  },
  {
    id:36,tier:"B1",lvl:"B1 · Independent Communication",e:"💼",t:"Work, Study & Professional Communication",sl:"Delo, študij in poslovno sporazumevanje",tag:"business",dur:"24 min",
    desc:"Describe responsibilities and experience, discuss work or study routines, and communicate in common professional situations.",
    lessons:[{id:"36.1",title:"Roles, responsibilities and experience",summary:"Ukvarjati se z, odgovoren za, izkušnje."},{id:"36.2",title:"Meetings and professional requests",summary:"Bi lahko …? Predlagam, da …"},{id:"36.3",title:"Explaining a problem and solution",summary:"Težava je …; predlagam rešitev …"}],
    g:{t:"Prepositions and case patterns in work contexts",h:"<p>Learn common verb-preposition combinations as chunks: <b>ukvarjati se z + orodnik</b> (<i>ukvarjam se z raziskovanjem</i>), <b>skrbeti za + tožilnik</b> (<i>skrbim za stranke</i>), <b>odgovoren za + tožilnik</b>. For polite workplace requests, use <i>Ali bi lahko poslali …?</i></p>"},
    w:[["delovne izkušnje","work experience","deh-LOHV-neh eez-KOOSH-nyeh","f","Imam pet let delovnih izkušenj.","I have five years of work experience."],["odgovoren za","responsible for","od-goh-VOH-ren za","","Odgovorna sem za komunikacijo s strankami.","I am responsible for customer communication."],["rok","deadline","rok","m","Rok za oddajo je v petek.","The submission deadline is Friday."],["sestanek","meeting","SEH-stah-nek","m","Jutri imamo sestanek z ekipo.","Tomorrow we have a meeting with the team."],["predlagati","to suggest","preh-dlah-GAH-tee","","Predlagam drugačno rešitev.","I suggest a different solution."],["uskladiti","to coordinate, align","oos-KLAH-dee-tee","","Moramo uskladiti urnike.","We need to coordinate schedules."]],
    lab:{dialogue:[["Bi lahko na kratko predstavili projekt?","Could you briefly present the project?"],["Seveda. Naša ekipa pripravlja novo spletno stran.","Of course. Our team is preparing a new website."],["Kakšen je rok za dokončanje?","What is the deadline for completion?"],["Predvidoma konec meseca. Predlagam še en sestanek prihodnji teden.","Expectedly at the end of the month. I suggest another meeting next week."]],reading:"Tina dela v mednarodnem podjetju. Odgovorna je za odnose s strankami in usklajevanje projektov. Ta teden pripravlja poročilo, ki ga mora oddati do petka. Če bo potrebovala pomoč, se bo obrnila na sodelavce.",prompt:"Give a 90-second introduction to your work or studies. Explain your role, two responsibilities, a current task and one challenge or goal.",pron:"Practise consonant clusters in izkušnje, stranke and uskladiti. In longer sentences, group words into meaningful phrases rather than pausing after every word.",culture:"In professional settings, formal vi is a safe starting point. Follow colleagues’ lead if they invite you to use ti."}
  },
  {
    id:37,tier:"B1",lvl:"B1 · Independent Communication",e:"🗞️",t:"News, Media & Giving Your Opinion",sl:"Novice, mediji in izražanje mnenja",tag:"discourse",dur:"24 min",
    desc:"Summarise a short news item, distinguish fact from opinion, and explain your viewpoint with reasons.",
    lessons:[{id:"37.1",title:"Media vocabulary and sources",summary:"Novica, poročilo, naslov, vir, družbena omrežja."},{id:"37.2",title:"Opinions, agreement and disagreement",summary:"Po mojem mnenju, strinjam se, vendar …"},{id:"37.3",title:"Summarising and supporting a claim",summary:"Najprej, poleg tega, zato, kljub temu."}],
    g:{t:"Opinion clauses and connectors",h:"<p>Introduce an opinion with <b>po mojem mnenju</b>, <b>menim, da</b> or <b>zdi se mi, da</b>. Support it with <b>ker</b> (because), add a point with <b>poleg tega</b>, contrast with <b>vendar/kljub temu</b>, and conclude with <b>zato</b>. Example: <i>Menim, da je javni prevoz pomemben, ker zmanjšuje promet.</i></p>"},
    w:[["po mojem mnenju","in my opinion","po MOY-em MNEH-nyoo","","Po mojem mnenju je članek zanimiv.","In my opinion, the article is interesting."],["vir informacij","source of information","veer een-for-MAH-tsee","m","Vedno preverim vir informacij.","I always check the source of information."],["trditev","claim, assertion","tr-DEE-tehv","f","Avtor predstavi zanimivo trditev.","The author presents an interesting claim."],["strinjati se","to agree","STREEN-yah-tee seh","","Strinjam se s tem predlogom.","I agree with this proposal."],["kljub temu","nevertheless","klyoob TEH-moo","","Kljub temu menim, da je rešitev dobra.","Nevertheless, I think the solution is good."],["povzeti","to summarise","poh-VZEH-tee","","Lahko na kratko povzamem novico.","I can briefly summarise the news."]],
    lab:{dialogue:[["Si prebral/a današnje novice?","Have you read today’s news?"],["Da. Članek govori o javnem prevozu.","Yes. The article is about public transport."],["Kaj meniš o predlagani spremembi?","What do you think about the proposed change?"],["Po mojem mnenju je koristna, vendar bi jo morali bolje razložiti.","In my opinion it is useful, but they should explain it better."]],reading:"Mestna občina načrtuje več kolesarskih stez. Podporniki menijo, da bo ukrep izboljšal varnost in zmanjšal promet. Nekateri prebivalci pa opozarjajo, da bo treba urediti tudi parkirišča. Razprava se bo nadaljevala prihodnji mesec.",prompt:"Summarise the short text in your own words, then give your opinion. Include one supporting reason and one possible opposing viewpoint.",pron:"Use intonation to distinguish a claim from a question. Practise pausing briefly before vendar and kljub temu to signal contrast.",culture:"When discussing public issues, soften disagreement with phrases such as Razumem, kaj misliš, vendar … or Po eni strani …, po drugi strani pa …"}
  },
  {
    id:38,tier:"B1",lvl:"B1 · Independent Communication",e:"🛠️",t:"Solving Problems & Dealing with Services",sl:"Reševanje težav in urejanje storitev",tag:"requests",dur:"24 min",
    desc:"Explain a problem, ask for assistance, clarify details and negotiate a practical solution.",
    lessons:[{id:"38.1",title:"Describing a problem clearly",summary:"Ne deluje, manjka, pokvarjen, napačen."},{id:"38.2",title:"Polite requests and clarification",summary:"Bi mi lahko pomagali? Ali prav razumem …?"},{id:"38.3",title:"Complaints and possible solutions",summary:"Rad/a bi prijavil/a težavo; predlagam …"}],
    g:{t:"Polite conditional requests and reported detail",h:"<p>Use the conditional to make requests less direct: <i>Bi mi lahko pomagali?</i> To clarify, ask <i>Ali prav razumem, da …?</i> and repeat the key detail. Use <b>ker</b> to explain a reason and <b>zato</b> to introduce the consequence.</p>"},
    w:[["pokvarjen","broken, out of order","poh-KVAHR-yen","","Aparat je pokvarjen.","The machine is broken."],["prijaviti težavo","to report a problem","pree-YAH-vee-tee TEH-zhah-vo","","Rad bi prijavil težavo z računom.","I would like to report a problem with the bill."],["račun se ne ujema","the bill does not match","rah-CHOON seh neh oo-YEH-mah","","Znesek na računu se ne ujema.","The amount on the bill does not match."],["povračilo","refund","poh-VRAH-chee-lo","n","Prosim za povračilo denarja.","I request a refund."],["nadomestiti","to replace","nah-doh-meh-STEE-tee","","Ali lahko izdelek nadomestite?","Can you replace the product?"],["hvala za razumevanje","thank you for your understanding","HVAH-lah za rah-zoo-MEH-vah-nyeh","","Hvala za razumevanje in pomoč.","Thank you for your understanding and help."]],
    lab:{dialogue:[["Dober dan. Rad bi prijavil težavo z naročilom.","Good day. I’d like to report a problem with an order."],["Seveda. Kaj se je zgodilo?","Of course. What happened?"],["Prejel sem napačen izdelek. Bi ga lahko zamenjali?","I received the wrong product. Could you replace it?"],["Seveda. Pošljite nam številko naročila.","Of course. Send us the order number."]],reading:"Stranka je prejela račun, na katerem je napačen znesek. Najprej je preverila podrobnosti naročila, nato je poklicala podporo. Zaposleni je preveril podatke in obljubil, da bo poslal popravljen račun.",prompt:"Role-play a service call or write a short complaint email. State the problem, give relevant details, explain what outcome you want and close politely.",pron:"Practise polite requests as one rhythm group: Bi mi lahko pomagali? Bi lahko preverili račun? Avoid making bi overly prominent.",culture:"A clear, calm explanation with dates, order numbers and a specific request usually makes service interactions easier."}
  },
  {
    id:39,tier:"B1",lvl:"B1 · Independent Communication",e:"🌄",t:"Experiences, Memories & Storytelling",sl:"Doživetja, spomini in pripovedovanje",tag:"narrative",dur:"24 min",
    desc:"Tell a connected story, describe memorable experiences and use background details, sequence and reaction.",
    lessons:[{id:"39.1",title:"Setting a scene in the past",summary:"Ko sem bil/a …; takrat; medtem ko …"},{id:"39.2",title:"Sequencing and connecting events",summary:"Sprva, nenadoma, medtem, na koncu."},{id:"39.3",title:"Reactions and reflections",summary:"Presenetilo me je, najbolj mi je bilo všeč …"}],
    g:{t:"Past narration and temporal clauses",h:"<p>Use <b>ko</b> and <b>medtem ko</b> to set the scene or show simultaneous actions: <i>Ko smo prispeli, je že deževalo.</i> Use <b>nenadoma</b> for a sudden event and <b>na koncu</b> to close the story. Keep the past participle in agreement with the subject.</p>"},
    w:[["spomin","memory","spoh-MEEN","m","Na ta izlet imam lepe spomine.","I have fond memories of this trip."],["nenadoma","suddenly","neh-NAH-doh-mah","","Nenadoma se je začelo neurje.","Suddenly a storm began."],["medtem ko","while","MEHD-tem koh","","Medtem ko smo čakali, smo se pogovarjali.","While we were waiting, we talked."],["doživetje","experience","doh-ZHEE-veh-tyeh","n","To je bilo nepozabno doživetje.","It was an unforgettable experience."],["presenetiti","to surprise","preh-seh-NEH-tee-tee","","Najbolj me je presenetila pokrajina.","The landscape surprised me the most."],["na koncu","in the end","na KON-tsoo","","Na koncu smo vsi zapeli.","In the end we all sang."]],
    lab:{dialogue:[["Katero potovanje ti je ostalo najbolj v spominu?","Which trip has stayed in your memory most?"],["Potovanje v Triglavski narodni park.","The trip to Triglav National Park."],["Kaj se je zgodilo?","What happened?"],["Ko smo začeli hoditi, je bilo sončno, potem pa se je nenadoma stemnilo.","When we started walking it was sunny, but then it suddenly got dark."]],reading:"Pred nekaj leti smo se odpravili na pohod v gore. Sprva je bilo vreme odlično. Medtem ko smo počivali ob koči, so se pojavili temni oblaki. Na koncu smo se varno vrnili, vendar smo se veliko naučili o pripravi na vreme.",prompt:"Tell a memorable story in 8–10 connected sentences. Include the setting, what was happening, an unexpected event, the ending and your reflection.",pron:"Use intonation to make a story engaging: lower your voice for background information and give nenadoma a clear stress when introducing a turning point.",culture:"Slovenians often share stories about hiking, trips to the coast, family gatherings and local festivals. Place names can take different case forms in sentences."}
  },
  {
    id:40,tier:"B1",lvl:"B1 · Independent Communication",e:"🌱",t:"Environment, Community & Everyday Choices",sl:"Okolje, skupnost in vsakdanje odločitve",tag:"connectors",dur:"24 min",
    desc:"Discuss environmental habits, community issues and practical changes, giving reasons and comparing solutions.",
    lessons:[{id:"40.1",title:"Environment and sustainability vocabulary",summary:"Odpadki, ločevanje, energija, onesnaževanje."},{id:"40.2",title:"Cause, consequence and purpose",summary:"Ker, zato, zaradi, da bi …"},{id:"40.3",title:"Discussing solutions and trade-offs",summary:"Prednosti, slabosti, po eni strani …"}],
    g:{t:"Cause and purpose: ker, zaradi and da bi",h:"<p>Use <b>ker</b> with a finite clause: <i>Varčujem z energijo, ker želim zmanjšati stroške.</i> Use <b>zaradi + rodilnik</b>: <i>zaradi onesnaževanja</i>. Use <b>da bi</b> to express purpose: <i>Uporabljam kolo, da bi zmanjšal/a izpuste.</i></p>"},
    w:[["ločevati odpadke","to sort waste","loh-CHEH-vah-tee od-PAHD-keh","","Doma ločujemo odpadke.","We sort waste at home."],["onesnaževanje","pollution","oh-neh-snah-ZHEH-vah-nyeh","n","Onesnaževanje zraka je resen problem.","Air pollution is a serious problem."],["obnovljivi viri","renewable sources","ob-NOHV-lyee VEE-ree","m","Obnovljivi viri energije so pomembni.","Renewable energy sources are important."],["varčevati z energijo","to save energy","vahr-CHEH-vah-tee z eh-ner-GEE-yo","","Pozimi poskušamo varčevati z energijo.","In winter we try to save energy."],["prednost","advantage","PRED-nost","f","Ena prednost javnega prevoza je cena.","One advantage of public transport is its cost."],["slabost","disadvantage","SLAH-bost","f","Glavna slabost je pomanjkanje časa.","The main disadvantage is the lack of time."]],
    lab:{dialogue:[["Ali v vašem bloku ločujete odpadke?","Do you sort waste in your apartment block?"],["Da, imamo posebne zabojnike za papir, embalažo in steklo.","Yes, we have separate bins for paper, packaging and glass."],["Kaj bi še lahko izboljšali?","What else could be improved?"],["Lahko bi organizirali izmenjavo oblačil, da bi zmanjšali količino odpadkov.","We could organise a clothes swap to reduce the amount of waste."]],reading:"V naši soseski so začeli skupnostni vrt. Prebivalci skupaj gojijo zelenjavo in si izmenjujejo znanje. Projekt zmanjšuje stroške, spodbuja sodelovanje in ustvarja več zelenih površin. Kljub temu potrebujejo prostovoljce za vzdrževanje.",prompt:"Choose one environmental or community issue. Explain its cause, two consequences and one realistic solution. Mention one advantage and one disadvantage.",pron:"Practise the difference between zaradi (followed by a noun in the genitive) and zato (often introduces a consequence). Say both in full sentences.",culture:"Many Slovenian municipalities provide separate waste collection. The exact bin colours and collection rules can vary by municipality, so check local instructions."}
  },
  {
    id:41,tier:"A1",lvl:"A1 · Beginner Foundations",e:"🔢",t:"Numbers, Prices, Dates & Seasons",sl:"Števila, cene, datumi in letni časi",tag:"genitive",dur:"18 min",
    desc:"Count smoothly, ask prices at markets and cafés, name the months and four seasons, and say simple dates.",
    lessons:[{id:"41.1",title:"Numbers 1–100 & prices",summary:"Koliko stane? En evro, dva evra, pet evrov."},{id:"41.2",title:"Months & the four seasons",summary:"Pomlad, poletje, jesen, zima; v maju, pozimi."},{id:"41.3",title:"Simple dates",summary:"Danes je prvi maj. Moj rojstni dan je …"}],
    g:{t:"Numbers with singular, dual & genitive plural",h:"<p>In Slovene, numbers govern noun forms: <b>1</b> uses singular (<i>en evro</i>), <b>2</b> uses dual (<i>dva evra</i>), <b>3–4</b> use nominative plural (<i>trije evri, štiri kave</i>), and <b>5+</b> trigger the <b>genitive plural</b> (<i>pet evrov, deset minut</i>).</p>"},
    w:[["Koliko stane?","How much does it cost?","ko-LEE-ko STAH-neh","","Oprostite, koliko stane ta kruh?","Excuse me, how much does this bread cost?"],["dva evra","two euros (dual)","dvah EV-rah","","Kava stane dva evra.","The coffee costs two euros."],["pet evrov","five euros (gen. pl.)","pet EV-rov","","Knjiga stane pet evrov.","The book costs five euros."],["pomlad","spring","poh-MLAHD","f","Spomladi vse cveti.","In spring everything blooms."],["poletje","summer","po-LET-yeh","n","Poleti gremo na morje.","In summer we go to the sea."],["rojstni dan","birthday","ROYST-nee dahn","m","Kdaj imaš rojstni dan?","When is your birthday?"]],
    lab:{dialogue:[["Dober dan! Koliko stanejo te jagode?","Good day! How much do these strawberries cost?"],["Štiri evre za košarico.","Four euros for a punnet."],["Vzamem dve košarici, prosim.","I’ll take two punnets, please."],["Izvolite, skupaj osem evrov.","Here you are, eight euros altogether."]],reading:"Danes je prvi junij. Začenja se poletje. Na tržnici kupim svež kruh za tri evre in dve kavi za štiri evre. Sonce sije in vreme je toplo.",prompt:"Say your birthday month, favourite season, and act out asking the price of two items at a market.",pron:"Keep the v in evrov light (like -ow/-ov) and clearly mark dual dva evra vs. genitive plural pet evrov.",culture:"Open-air markets in Slovenia list prices per kilogram (za kilogram) or per piece (na kos), and vendors gladly let you combine small amounts."}
  },
  {
    id:42,tier:"A2",lvl:"A2 · Elementary Communication",e:"🌦️",t:"Weather, Nature & Outdoor Slovenia",sl:"Vreme, narava in izleti v naravo",tag:"locative",dur:"20 min",
    desc:"Describe weather forecasts, talk about rivers, lakes, forests and mountains, and plan outdoor trips.",
    lessons:[{id:"42.1",title:"Talking about the weather",summary:"Sončno je, dežuje, piha veter, sneži."},{id:"42.2",title:"Slovenian landscapes",summary:"Gora, jezero, reka, gozd, obala, jama."},{id:"42.3",title:"Clothing & gear for weather",summary:"Vzel bom jakno, če bo mraz."}],
    g:{t:"Impersonal weather expressions & če clauses",h:"<p>Many weather statements require no subject: <b>Dežuje.</b> (It’s raining), <b>Sneži.</b> (It’s snowing), <b>Hladno je.</b> (It’s cold). Combine forecasts with <b>če + future</b>: <i>Če bo jutri sončno, gremo v hribe.</i></p>"},
    w:[["sončno je","it is sunny","SOHN-chno yeh","","Danes je toplo in sončno.","Today it is warm and sunny."],["piha veter","the wind is blowing","PEE-hah VEH-ter","","Ob obali pogosto piha veter.","By the coast the wind often blows."],["jezero","lake","YEH-zeh-ro","n","Bohinjsko jezero je zelo čisto.","Lake Bohinj is very clean."],["gozd","forest","gozd","m","V Sloveniji je veliko zelenih gozdov.","Slovenia has many green forests."],["oblak","cloud","oh-BLAHK","m","Na nebu so sivi oblaki.","There are grey clouds in the sky."],["vremenska napoved","weather forecast","vreh-MEN-ska nah-POH-ved","f","Preveril sem vremensko napoved.","I checked the weather forecast."]],
    lab:{dialogue:[["Kakšna je vremenska napoved za konec tedna?","What is the weather forecast for the weekend?"],["V soboto bo sončno, v nedeljo pa naj bi deževalo.","On Saturday it will be sunny, and on Sunday it’s expected to rain."],["Potem pojdiva v hribe že v soboto!","Then let’s go to the hills on Saturday!"]],reading:"Zjutraj je bilo hladno in megleno, toda opoldne je posijalo sonce. Popoldne smo se sprehodili skozi gozd do majhnega slapa. Zrak v gorah je bil svež in miren.",prompt:"Give a 4-sentence weekend weather report and suggest one indoor and one outdoor activity depending on rain.",pron:"Pronounce g in gozd cleanly before z-d and voice both consonants in dež.",culture:"Over half of Slovenia is covered in forest, and weekend hiking in local hills (hribi) is one of the country’s favourite pastimes."}
  },
  {
    id:43,tier:"A2",lvl:"A2 · Elementary Communication",e:"⛷️",t:"Hobbies, Sports & Free Time",sl:"Konjički, šport in prosti čas",tag:"dative",dur:"20 min",
    desc:"Discuss hobbies, sports, music and reading, and express likes naturally with rad/rada and všeč mi je.",
    lessons:[{id:"43.1",title:"Sports & creative hobbies",summary:"Kolesariti, plavati, smučati, fotografirati."},{id:"43.2",title:"Expressing likes cleanly",summary:"Rad berem vs. Všeč mi je glasba."},{id:"43.3",title:"How often you practise",summary:"Dvakrat na teden, vsak vikend, redko."}],
    g:{t:"Rad/rada + verb vs. Všeč + dative",h:"<p>To say you enjoy <i>doing</i> something, use <b>rad/rada + verb</b>: <i>Rad kolesarim. Rada kuham.</i> To say you like a <i>thing or activity noun</i>, use <b>všeč + dative pronoun + biti</b>: <i>Ta knjiga mi je všeč. Hribi so nam všeč.</i></p>"},
    w:[["prosti čas","free time","PROH-stee chahs","m","V prostem času rad berem.","In my free time I like to read."],["kolesariti","to cycle","ko-leh-SAH-ree-tee","","Ob reki pogosto kolesarim.","I often cycle along the river."],["smučati","to ski","SMOO-chah-tee","","Pozimi smučamo na Krvavcu.","In winter we ski on Krvavec."],["ukvarjati se s športom","to do sport","oo-KVAHR-yah-tee seh s SHPOR-tom","","Redno se ukvarjam s športom.","I regularly play sport."],["konjiček","hobby","koh-NYEE-chek","m","Moj najljubši konjiček je kuhanje.","My favourite hobby is cooking."],["všeč mi je","I like it","VSHECH mee yeh","","Zelo mi je všeč slovenska glasba.","I really like Slovene music."]],
    lab:{dialogue:[["Kaj rad počneš v prostem času?","What do you like doing in your free time?"],["Zelo rad planinarim in fotografiram naravo. Pa ti?","I really love hiking and photographing nature. And you?"],["Jaz pa dvakrat na teden plavam in igram kitaro.","I swim twice a week and play guitar."]],reading:"Vsak Slovenec pozna vsaj eno športno aktivnost. Pozimi mnogi smučajo ali tečejo na smučeh, poleti pa kolesarijo ob obali ali hodijo v hribe. Moj brat najraje igra košarko s prijatelji.",prompt:"Describe two hobbies you love using rad/rada + verb, and one thing you like using všeč mi je.",pron:"Remember š in šport and č in konjiček / smučati; avoid softening š/č into English sh/ch with extra air.",culture:"From basketball stars to cyclists and ski jumpers, outdoor and team sports play a huge social role across Slovenia."}
  },
  {
    id:44,tier:"B1",lvl:"B1 · Independent Communication",e:"🗝️",t:"Housing, Renting & Neighbours",sl:"Stanovanje, najem in sosedski odnosi",tag:"genitive",dur:"22 min",
    desc:"Understand rental ads, negotiate utility bills and deposits, report household repairs, and speak politely with neighbours.",
    lessons:[{id:"44.1",title:"Rental listings & contracts",summary:"Najemnina, varščina, stroški, pogodba."},{id:"44.2",title:"Household repairs & utilities",summary:"Ogrevanje ne deluje, pipa pušča."},{id:"44.3",title:"Polite neighbourly requests",summary:"Bi lahko stišali glasbo po deseti uri?"}],
    g:{t:"Negation & quantity in Genitive (rodilnik)",h:"<p>In rental descriptions, negated existence uses <b>ni + genitive</b>: <i>Stanovanje nima balkona. V sobi ni mize.</i> Notice how the masculine/neuter ending shifts to <b>-a</b> and feminine <b>-a</b> shifts to <b>-e</b> (<i>ni kuhinje</i>).</p>"},
    w:[["najemnina","monthly rent","nah-yem-NEE-nah","f","Mesečna najemnina ne vključuje stroškov.","The monthly rent does not include utilities."],["varščina","security deposit","varsh-CHEE-nah","f","Ob podpisu pogodbe plačamo varščino.","When signing the contract we pay a deposit."],["stroški","utility costs","STROHSH-kee","m","Pozimi so stroški ogrevanja višji.","In winter heating costs are higher."],["najemodajalec","landlord","nah-yeh-mo-dah-YAH-lets","m","Poklical sem najemodajalca glede okna.","I called the landlord about the window."],["puščati","to leak","POOSH-chah-tee","","Pipa v kopalnici žal pušča.","Unfortunately the bathroom tap is leaking."],["hišni red","house rules","HEESH-nee red","m","Prosimo, upoštevajte hišni red.","Please observe the house rules."]],
    lab:{dialogue:[["Dober dan, kličem glede oglasa za dvosobno stanovanje.","Good day, I’m calling about the two-room apartment ad."],["Pozdravljeni! Stanovanje je še prosto in ima balkon.","Hello! The flat is still available and has a balcony."],["Kolikšni so približni mesečni stroški?","Roughly how much are the monthly utilities?"]],reading:"Ko najamete stanovanje v Sloveniji, najprej podpišete najemno pogodbo in plačate varščino. Pomembno je preveriti, ali so mesečni stroški elektrike in ogrevanja vključeni v ceno. Dobri odnosi s sosedi se začnejo s prijaznim pozdravom na stopnišču.",prompt:"Write or speak a short polite message to a landlord reporting a minor heating issue and asking when someone can inspect it.",pron:"Practise the ršč cluster in varščina cleanly without inserting an extra vowel.",culture:"Apartment buildings post hišni red (house rules), usually noting quiet hours (nočni mir) between 22:00 and 06:00."}
  },
  {
    id:45,tier:"B1",lvl:"B1 · Independent Communication",e:"🥗",t:"Health, Wellbeing & Active Lifestyle",sl:"Zdravje, dobro počutje in gibanje",tag:"aspect",dur:"22 min",
    desc:"Discuss nutrition, sleep, stress management and exercise habits while contrasting ongoing habits with single goals.",
    lessons:[{id:"45.1",title:"Habits vs. concrete goals",summary:"Telovaditi (habit) vs. preteči 5 km (goal)."},{id:"45.2",title:"Sleep, stress & balance",summary:"Spanec, ravnovesje, sprostitev, prehrana."},{id:"45.3",title:"Giving constructive advice",summary:"Svetujem ti, da …; dobro bi bilo, če bi …"}],
    g:{t:"Aspect choice for habits vs. completed targets",h:"<p>Use <b>imperfective</b> verbs for ongoing lifestyle habits (<i>Vsako jutro telovadim. Pijem več vode.</i>) and <b>perfective</b> verbs for specific completed outcomes (<i>Danes sem pretekel pet kilometrov. Zamenjal sem navado.</i>).</p>"},
    w:[["uravnotežena prehrana","balanced diet","oo-rahv-no-TEH-zheh-nah preh-HRAH-nah","f","Uravnotežena prehrana daje energijo.","A balanced diet gives energy."],["dobro počutje","wellbeing","DOH-bro po-CHOO-tyeh","n","Gibanje je ključno za dobro počutje.","Movement is key to wellbeing."],["ravnovesje","balance","rahv-no-VEH-syeh","n","Iščem ravnovesje med delom in počitkom.","I’m looking for balance between work and rest."],["sprostiti se","to relax (perf.)","sproh-STEE-tee seh","","Po službi se rad sprostim na sprehodu.","After work I like to unwind on a walk."],["navada","habit","nah-VAH-dah","f","Spanje pred polnočjo je zdrava navada.","Sleeping before midnight is a healthy habit."],["vzdržljivost","endurance","vzdrzh-LYEE-vost","f","S tekom krepimo svojo vzdržljivost.","With running we build our endurance."]],
    lab:{dialogue:[["Opazil sem, da imaš zadnje čase veliko energije.","I noticed you’ve had lots of energy lately."],["Začel sem hoditi peš v službo in hodim spat bolj zgodaj.","I started walking to work and going to bed earlier."],["Odlična ideja — tudi jaz moram zmanjšati čas pred zaslonom.","Great idea — I also need to cut down screen time."]],reading:"Sodobni ritem življenja pogosto povzroča stres, zato strokovnjaki poudarjajo pomen rednega gibanja in kakovostnega spanca. Že trideset minut hitre hoje na dan bistveno izboljša razpoloženje in koncentracijo.",prompt:"Share three healthy habits you maintain using imperfective verbs, and one concrete wellness goal you recently completed using a perfective verb.",pron:"Articulate the consonant cluster vzdr- in vzdržljivost slowly, breaking it into vz-drž-lji-vost.",culture:"Slovenia celebrates active outdoor culture, with free outdoor fitness parks (trim steze) common in city parks like Ljubljana’s Tivoli."}
  },
  {
    id:46,tier:"B2",lvl:"B2 · Upper-Intermediate Proficiency",e:"💡",t:"Science, Innovation & Digital Society",sl:"Znanost, inovacije in digitalna družba",tag:"discourse",dur:"24 min",
    desc:"Evaluate technological progress, discuss data privacy and automation, and structure nuanced cause-and-effect arguments.",
    lessons:[{id:"46.1",title:"Innovation & research vocabulary",summary:"Raziskava, algoritem, zasebnost, umetna inteligenca."},{id:"46.2",title:"Weighing risks & benefits",summary:"Po eni strani pospešuje … po drugi strani odpira vprašanja …"},{id:"46.3",title:"Impersonal & passive framing",summary:"Opaža se, da …; pričakovati je mogoče …"}],
    g:{t:"Impersonal & passive constructions in tech writing",h:"<p>Academic and tech prose often avoids personal pronouns using <b>se + 3rd person</b> (<i>V zadnjem času se poudarja pomen zasebnosti.</i>) or <b>je + passive participle</b> (<i>Podatki so bili zbrani anonimno.</i>).</p>"},
    w:[["umetna inteligenca","artificial intelligence","oo-MET-na een-teh-lee-GEN-tsah","f","Umetna inteligenca spreminja številne poklice.","Artificial intelligence is changing many professions."],["zasebnost podatkov","data privacy","zah-SEHB-nost po-DAHT-kov","f","Zasebnost podatkov zahteva strožja pravila.","Data privacy requires stricter rules."],["raziskava","research study","rah-zees-KAH-vah","f","Nedavna raziskava je pokazala jasen trend.","A recent study showed a clear trend."],["preglednost","transparency","preh-GLED-nost","f","Preglednost algoritmov krepi zaupanje.","Transparency of algorithms builds trust."],["učinkovitost","efficiency","oo-cheen-ko-VEE-tost","f","Avtomatizacija povečuje učinkovitost dela.","Automation increases work efficiency."],["tveganje","risk","TVEH-gah-nyeh","n","Oceniti moramo morebitna tveganja.","We must assess potential risks."]],
    lab:{dialogue:[["Kako ocenjuješ vpliv avtomatizacije na vsakdanje delo?","How do you assess the impact of automation on daily work?"],["Zagotovo pospešuje rutinske naloge, vendar odpira vprašanje odgovornega nadzora.","It certainly speeds up routine tasks, yet raises the question of responsible oversight."]],reading:"Digitalna preobrazba prinaša hitrejši dostop do znanja, hkrati pa zahteva visoko stopnjo digitalne pismenosti. Ključno vprašanje prihodnosti ni zgolj to, kaj tehnologija zmore, temveč katere vrednote bodo usmerjale njeno uporabo.",prompt:"Present a balanced 6-sentence evaluation of one digital tool: state two benefits, two risks, and one safeguard.",pron:"Keep stress on the penultimate or stem vowel in longer abstract nouns: učin-ko-VI-tost, pre-GLED-nost.",culture:"Slovenia’s Jožef Stefan Institute and Ljubljana’s tech hubs are major regional centres for research in language technology and AI."}
  },
  {
    id:47,tier:"B2",lvl:"B2 · Upper-Intermediate Proficiency",e:"🏰",t:"Slovene History, Heritage & Landmarks",sl:"Slovenska zgodovina, dediščina in znamenitosti",tag:"participles",dur:"24 min",
    desc:"Discuss Slovenia’s cultural milestones—from the Freising Manuscripts and Prešeren to Plečnik—using historical tenses.",
    lessons:[{id:"47.1",title:"Key historical & cultural eras",summary:"Brižinski spomeniki, reformacija, Prešeren, osamosvojitev."},{id:"47.2",title:"Architectural & UNESCO heritage",summary:"Plečnik, Škocjanske jame, Idrija, Lipica."},{id:"47.3",title:"Historical narrative precision",summary:"Leta … je nastal …; posvečen je bil …"}],
    g:{t:"Historical dates & passive heritage descriptions",h:"<p>Express years with <b>leta + year</b> (no preposition!): <i>Leta 1991 je Slovenija postala samostojna.</i> Describe creations using <b>ustvaril je</b> or passive <b>bila je zgrajena leta …</b></p>"},
    w:[["kulturna dediščina","cultural heritage","kool-TOOR-nah deh-DEESH-chee-nah","f","Varujemo bogato kulturno dediščino.","We protect a rich cultural heritage."],["spomenik","monument","spoh-MEH-neek","m","Prešernov spomenik stoji v središču mesta.","The Prešeren monument stands in the city centre."],["rokopis","manuscript","ro-koh-PEES","m","Brižinski spomeniki so najstarejši slovenski rokopis.","The Freising Manuscripts are the oldest Slovene manuscript."],["samostojnost","independence","sah-mo-STOY-nost","f","Leto 1991 je pomenilo pot v samostojnost.","The year 1991 marked the path to independence."],["znamenitost","landmark, sight","znah-meh-NEE-tost","f","Tromostovje je slavna ljubljanska znamenitost.","The Triple Bridge is a famous Ljubljana landmark."],["ohraniti","to preserve (perf.)","oh-HRAH-nee-tee","","Prizadevamo si ohraniti naravne lepote.","We strive to preserve natural beauty."]],
    lab:{dialogue:[["Katera kulturna znamenitost v Sloveniji te je najbolj navdušila?","Which cultural landmark in Slovenia impressed you most?"],["Brez dvoma Plečnikova Ljubljana in Škocjanske jame — oboje povezuje naravo in človeško ustvarjalnost.","Without doubt Plečnik’s Ljubljana and the Škocjan Caves — both connect nature and human creativity."]],reading:"Pisana slovenska beseda ima več kot tisočletno zgodovino, ki sega vse do Brižinskih spomenikov. V 16. stoletju je Primož Trubar natisnil prvi slovenski knjigi in s tem postavil temelje knjižnega jezika, ki ga danes ohranjajo generacije.",prompt:"Describe one historical figure or UNESCO landmark in 5–6 connected sentences, using leta + year at least once.",pron:"Practise clear articulation of dediščina (deh-DEESH-chee-na) and Tromostovje.",culture:"Prešernov dan (8 February) is Slovenia’s national cultural holiday—a rare public holiday devoted entirely to poetry, museums, and culture."}
  },
  {
    id:48,tier:"B2",lvl:"B2 · Upper-Intermediate Proficiency",e:"📜",t:"Law, Civic Life & Public Institutions",sl:"Pravo, državljanstvo in javne ustanove",tag:"register",dur:"24 min",
    desc:"Navigate administrative procedures, understand civic rights and responsibilities, and write formal institutional requests.",
    lessons:[{id:"48.1",title:"Public offices & documentation",summary:"Upravna enota, vloga, potrdilo, prebivališče."},{id:"48.2",title:"Rights, duties & civic debate",summary:"Pravica, dolžnost, zakonodaja, pobuda."},{id:"48.3",title:"Writing formal submissions",summary:"Spoštovani! V prilogi vam pošiljam …"}],
    g:{t:"Formal institutional syntax & modal duties",h:"<p>Official Slovene pairs formal address (<b>Vi</b>, capitalized in letters) with clear modal duties: <b>Vlogo je treba oddati v osmih dneh.</b> or nominal phrases like <b>na podlagi zakona</b> (under the law).</p>"},
    w:[["upravna enota","administrative unit (city hall office)","oo-PRAHV-na eh-NOH-tah","f","Prijavo uredite na upravni enoti.","Complete registration at the administrative unit."],["potrdilo","certificate / confirmation","po-tr-DEE-lo","n","Potrebujem uradno potrdilo o prebivališču.","I need an official certificate of residence."],["vloga","application / formal request","VLOH-gah","f","Vlogo lahko oddate tudi elektronsko.","You can also submit the application electronically."],["zakonodaja","legislation","zah-ko-no-DAH-yah","f","Nova zakonodaja ščiti pravice najemnikov.","New legislation protects tenants’ rights."],["na podlagi","on the basis of (+ gen.)","na pod-LAH-gee","","Odločitev temelji na podlagi dokazov.","The decision rests on the basis of evidence."],["priloga","attachment / enclosure","pree-LOH-gah","f","V prilogi pošiljam podpisani obrazec.","Attached I am sending the signed form."]],
    lab:{dialogue:[["Pozdravljeni, rad bi oddal vlogo za podaljšanje dovoljenja.","Hello, I would like to submit an application to extend my permit."],["Imate s seboj veljaven osebni dokument in potrdilo o zaposlitvi?","Do you have a valid ID and proof of employment with you?"],["Da, oba dokumenta sta v mapi.","Yes, both documents are in the folder."]],reading:"Učinkovito delovanje javnih ustanov temelji na jasnih postopkih in preglednih pravilih. Ko državljani ali prebivalci poznajo svoje pravice ter roke za oddajo vlog, se zmanjšajo nesporazumi, hkrati pa se krepi zaupanje v skupne ustanove.",prompt:"Draft a concise 5-sentence formal email to an administrative office enclosing two documents and asking for confirmation.",pron:"Keep consonant clusters clear in vloga and potrdilo (remember vocalic r: po-tr-DEE-lo).",culture:"In Slovenia, municipal permits and residency registrations are handled at the Upravna enota (UE), often with online queue booking."}
  },
  {
    id:49,tier:"B2",lvl:"B2 · Upper-Intermediate Proficiency",e:"🎬",t:"Literature, Cinema & Contemporary Arts",sl:"Književnost, film in sodobna umetnost",tag:"rhetoric",dur:"24 min",
    desc:"Review novels, films, exhibitions and theatre performances with expressive adjectives, metaphors and critical vocabulary.",
    lessons:[{id:"49.1",title:"Analysing plot, style & atmosphere",summary:"Zgodba, pripovedovalec, simbolika, ritem."},{id:"49.2",title:"Expressing nuanced critique",summary:"Prepričljivo, premalo razdelano, presenetljiv preobrat."},{id:"49.3",title:"Metaphor & cultural reception",summary:"Delo odpira vprašanje …, odseva duh časa."}],
    g:{t:"Expressive participles & evaluative adverbs",h:"<p>Upgrade B2 reviews beyond <i>dober/slab</i> using precise participles and adverbs: <b>pretanjeno oblikovan</b> (subtly crafted), <b>vizualno osupljiv</b> (visually striking), <b>pripovedno zgoščen</b> (narratively dense).</p>"},
    w:[["pripovedovalec","narrator","pree-po-veh-do-VAH-lets","m","Nezanesljiv pripovedovalec ustvarja napetost.","An unreliable narrator creates tension."],["preobrat","plot twist","preh-oh-BRAHT","m","Konec prinese nepričakovan preobrat.","The ending brings an unexpected twist."],["simbolika","symbolism","seem-bo-LEE-kah","f","Barvna simbolika poglobi sporočilo filma.","Colour symbolism deepens the film’s message."],["razstava","exhibition","rahz-STAH-vah","f","V Moderni galeriji so odprli novo razstavo.","A new exhibition opened at the Museum of Modern Art."],["navdušujoč","thrilling / inspiring","nahv-doo-SHOO-yoch","","Nastop igralcev je bil res navdušujoč.","The actors’ performance was truly inspiring."],["odsevati","to reflect","od-SEH-vah-tee","","Roman pretanjeno odseva družbene spremembe.","The novel subtly reflects social changes."]],
    lab:{dialogue:[["Kaj se ti je zdelo najbolj močno pri včerajšnji predstavi?","What felt strongest to you in yesterday’s performance?"],["Predvsem minimalistična scena in način, kako je tišina gradila napetost.","Above all the minimalist set and the way silence built tension."]],reading:"Sodobni slovenski film in kratka proza pogosto preučujeta odnos med posameznikom in skupnostjo. Namesto velikih junaških gest avtorji raje osvetlijo drobne vsakdanje odločitve, v katerih se skrivajo najgloblja etična vprašanja.",prompt:"Review a film or book in 6 sentences: outline the premise without spoilers, highlight one strength, one critique, and your recommendation.",pron:"Deliver evaluative words like osupljiv and pretanjeno with slightly lengthened stressed vowels.",culture:"Cankarjev dom and Kinodvor in Ljubljana, along with regional cultural centres, host vibrant year-round film festivals and literary evenings."}
  },
  {
    id:50,tier:"C1",lvl:"C1 · Advanced Language Competence",e:"🕊️",t:"Diplomacy, EU Policy & Cross-Border Dialogue",sl:"Diplomacija, evropska politika in sodelovanje",tag:"discourse",dur:"25 min",
    desc:"Articulate policy positions, build diplomatic consensus, hedge tactfully, and participate in multilingual European discourse.",
    lessons:[{id:"50.1",title:"Diplomatic hedging & concessions",summary:"Čeprav priznavamo …, je treba opozoriti …"},{id:"50.2",title:"Negotiation & consensus building",summary:"Doseči soglasje, uskladiti stališča, kompromis."},{id:"50.3",title:"Cross-border regional cooperation",summary:"Čezmejno sodelovanje, trajnostna mobilnost, regije."}],
    g:{t:"Concessive subordination & diplomatic softening",h:"<p>High-level diplomatic Slovene balances concession and critique using <b>čeprav … vendar</b>, <b>medtem ko … hkrati</b>, and softened modal framing like <b>smiselno bi bilo pretehtati</b> (it would be sensible to weigh).</p>"},
    w:[["doseči soglasje","to reach consensus","doh-SEH-chee so-GLAH-syeh","","Partnerji so po dolgi razpravi dosegli soglasje.","After a long debate the partners reached consensus."],["čezmejno sodelovanje","cross-border cooperation","chez-MEY-no so-deh-lo-VAH-nyeh","n","Čezmejno sodelovanje krepi gospodarske vezi.","Cross-border cooperation strengthens economic ties."],["uskladiti stališča","to align positions","oo-sklah-DEE-tee stah-LEESH-chah","","Pred vrhom moramo uskladiti stališča.","Before the summit we need to align positions."],["pretehtati","to weigh / deliberate","preh-TEH-tah-tee","","Treba je pretehtati dolgoročne posledice.","One must weigh the long-term consequences."],["zaveza","commitment / pledge","zah-VEH-zah","f","Država je potrdila zavezo za zmanjšanje izpustov.","The country confirmed its pledge to cut emissions."],["vzajemen","mutual / reciprocal","vzah-YEH-men","","Dialog temelji na vzajemnem spoštovanju.","Dialogue rests on mutual respect."]],
    lab:{dialogue:[["Kako lahko zagotovimo, da bo predlog sprejemljiv za vse regije?","How can we ensure the proposal is acceptable to all regions?"],["Smiselno bi bilo uvesti prehodno obdobje ter ohraniti redno posvetovanje z lokalnimi skupnostmi.","It would be sensible to introduce a transition period and maintain regular consultation with local communities."]],reading:"Kot stičišče srednje Evrope, Alp in Sredozemlja Slovenija pogosto poudarja pomen čezmejnega povezovanja. Uspešna diplomacija ne sloni zgolj na trdih pogajanjih, temveč na potrpežljivem iskanju skupnih točk, kjer raznolikost postane prednost.",prompt:"Write a formal 5-sentence diplomatic intervention acknowledging a partner’s concern while proposing a phased compromise.",pron:"Keep s-clusters crisp in soglasje and vzajemen; avoid rushing multi-syllable compounds.",culture:"Lying at the meeting point of Slavic, Romance, and Germanic worlds, Slovenia participates actively in Alpine-Adriatic and EU initiatives."}
  },
  {
    id:51,tier:"C1",lvl:"C1 · Advanced Language Competence",e:"🧠",t:"Philosophy, Psychology & Abstract Thought",sl:"Filozofija, psihologija in abstraktno mišljenje",tag:"academic",dur:"25 min",
    desc:"Explore ethics, perception, memory and human motivation using abstract nominalizations and philosophical precision.",
    lessons:[{id:"51.1",title:"Epistemic stance & nuance",summary:"Domnevamo lahko, da …; težko je trditi brez pridržka."},{id:"51.2",title:"Consciousness, memory & identity",summary:"Zavest, zaznava, spomin, vrednota, dvom."},{id:"51.3",title:"Synthesising counterarguments",summary:"Paradoks je v tem, da …; kljub prividu …"}],
    g:{t:"Nominalizations (-ost, -je) & epistemic stance",h:"<p>Philosophical Slovene relies on abstract nouns ending in <b>-ost</b> (<i>odgovornost, negotovost, minljivost</i>) and verbal nouns in <b>-je</b> (<i>zavedanje, dojemanje</i>), paired with cautious verbs: <i>kaže se, zdi se, nakazuje</i>.</p>"},
    w:[["zavedanje","awareness","zah-VEH-dah-nyeh","n","Samozavedanje je prvi korak k spremembi.","Self-awareness is the first step toward change."],["dojemanje","perception / comprehension","doh-YEH-mah-nyeh","n","Naše dojemanje časa se spreminja.","Our perception of time changes."],["negotovost","uncertainty","neh-go-TOH-vost","f","Človek težko prenaša dolgotrajno negotovost.","Humans struggle to endure prolonged uncertainty."],["vrednota","value (moral/cultural)","vrehd-NOH-tah","f","Solidarnost ostaja temeljna družbena vrednota.","Solidarity remains a fundamental social value."],["paradoks","paradox","pah-rah-DOKS","m","Paradoks izbire pogosto poveča tesnobo.","The paradox of choice often increases anxiety."],["brez pridržka","without reservation","brez pree-DRZH-kah","","Te trditve ne morem sprejeti brez pridržka.","I cannot accept this claim without reservation."]],
    lab:{dialogue:[["Zakaj se sodobni človek kljub obilju informacij pogosto počuti izgubljenega?","Why do modern people often feel lost despite an abundance of information?"],["Morda prav zato, ker količina podatkov ne nadomesti osebnega premišljevanja in notranjega miru.","Perhaps precisely because the volume of data cannot replace personal reflection and inner peace."]],reading:"Spomin ni zgolj pasiven arhiv preteklih dogodkov, temveč nenehno preoblikovanje pomena v luči sedanjosti. Ko pripovedujemo o preteklosti, hkrati razkrivamo, kdo želimo postati in katere vrednote nas usmerjajo.",prompt:"Reflect in 5 sentences on why uncertainty can foster either anxiety or curiosity, using at least three abstract -ost/-je nouns.",pron:"Practise rhythm in long philosophical sentences by pausing slightly after clause boundaries like temveč and hkrati.",culture:"Slovene philosophical tradition reaches from the Ljubljana Lacanian school to internationally read thinkers such as Slavoj Žižek."}
  },
  {
    id:52,tier:"C1",lvl:"C1 · Advanced Language Competence",e:"📰",t:"Journalism, Satire & Media Literacy",sl:"Novinarstvo, satira in medijska pismenost",tag:"register",dur:"24 min",
    desc:"Decode headline compression, spot bias and irony in op-eds, and distinguish verified reporting from commentary.",
    lessons:[{id:"52.1",title:"Headline syntax & compression",summary:"Varnostni svet sprejel resolucijo; vlada predlaga …"},{id:"52.2",title:"Attribution, hedging & irony",summary:"Po neuradnih podatkih; naj bi; pod vprašajem."},{id:"52.3",title:"Fact-checking & rhetoric",summary:"Manipulacija, pristranskost, kontekst, satira."}],
    g:{t:"Reported probability with naj bi",h:"<p>In Slovene journalism, <b>naj bi + -l participle</b> signals unverified or reported claims rather than confirmed fact: <i>Po poročanju naj bi se pogajanja nadaljevala jutri</i> (Reportedly, talks are set to continue tomorrow).</p>"},
    w:[["naj bi","allegedly / reportedly (+ participle)","nai bee","","Po neuradnih podatkih naj bi podpisali sporazum.","According to unofficial sources they reportedly signed the agreement."],["pristranskost","bias / partiality","pree-STRAHN-skost","f","Kritični bralec hitro prepozna pristranskost.","A critical reader quickly spots bias."],["kolumna","opinion column","koh-LOOM-nah","f","V sobotni prilogi redno berem njeno kolumno.","In the Saturday supplement I regularly read her column."],["preverjanje dejstev","fact-checking","preh-VEH-ryah-nyeh DEY-stev","n","Preverjanje dejstev preprečuje širjenje zmot.","Fact-checking prevents the spread of errors."],["ironija","irony","ee-roh-NEE-yah","f","Avtor je kritiko zavil v ostro ironijo.","The author wrapped the criticism in sharp irony."],["vzeti iz konteksta","to take out of context","VZEH-tee eez kon-TEKS-tah","","Izjava je bila vzeta iz konteksta.","The statement was taken out of context."]],
    lab:{dialogue:[["Si opazil, kako dramatičen je bil ta naslov na spletu?","Did you notice how dramatic that online headline was?"],["Da, ko pa prebereš celoten članek, ugotoviš, da naj bi šlo le za začetni predlog.","Yes, yet once you read the full article you realise it was reportedly only an initial proposal."]],reading:"Medijska pismenost ni le sposobnost hitrega branja novic, temveč navada postavljanja pravih vprašanj: kdo govori, s kakšnim namenom in kaj je ostalo zamolčano. Razlikovanje med dejstvom in komentarjem ostaja temelj zrele javne razprave.",prompt:"Rewrite a sensational headline into two neutral sentences using naj bi and clear source attribution.",pron:"Stress naj bi lightly so it flows smoothly with the participle: naj bi bi-LO, naj bi pri-ŠLI.",culture:"Major Slovene dailies publish thoughtful weekend supplements (Sobotna priloga) prized for long-form essays and cultural satire."}
  },
  {
    id:53,tier:"C2",lvl:"C2 · Near-Native Proficiency & Mastery",e:"🕊️",t:"Classical & Modern Slovene Poetry",sl:"Klasična in sodobna slovenska poezija",tag:"rhetoric",dur:"25 min",
    desc:"Appreciate poetic word order, acoustic imagery, and lexical nuance in works from Prešeren and Kette to Kosovel and modern poets.",
    lessons:[{id:"53.1",title:"Poetic inversion & rhythm",summary:"Kje so tiste stezice; domovina in hrepenenje."},{id:"53.2",title:"Sound symbolism & imagery",summary:"Aliteracija, rima, prispodoba, tišina."},{id:"53.3",title:"Archaic & elevated vocabulary",summary:"Zora, hrepenenje, neizrekljiv, večnost."}],
    g:{t:"Poetic inversion & expressive word order",h:"<p>While prose prefers standard clitic placement, poetry deliberately shifts adjectives and verbs for cadence and emphasis: <i>Krasna si, bistra hči planin</i> places the predicate adjective first for lyrical elevation.</p>"},
    w:[["hrepenenje","deep longing / yearning","hreh-peh-NEH-nyeh","n","Poezija pogosto izraža tiho hrepenenje.","Poetry often expresses quiet yearning."],["prispodoba","metaphor / simile","pree-spo-DOH-bah","f","Pesnik je uporabil prispodobo reke.","The poet used the metaphor of a river."],["neizrekljiv","ineffable / unspeakable","neh-eez-rehk-LYEEV","","V pesmi je ujel neizrekljivo lepoto zore.","In the poem he captured the ineffable beauty of dawn."],["zora","daybreak / dawn","ZOH-rah","f","Ob zori so se nad Krasom dvignile meglice.","At dawn mists rose above the Karst."],["odmev","echo / resonance","od-MEHV","m","Njegovi verzi še danes najdejo močan odmev.","His verses still find strong resonance today."],["zvestoba besedi","fidelity to the word","ZVEH-stoh-ba beh-SEH-dee","f","Prevajanje poezije zahteva zvestobo ritmu.","Translating poetry demands fidelity to rhythm."]],
    lab:{dialogue:[["Zakaj ima poezija v slovenski kulturi tako posebno mesto?","Why does poetry hold such a special place in Slovene culture?"],["Ker je jezik stoletja ohranjal identiteto naroda, še preden je obstajala lastna država.","Because the language preserved the nation’s identity for centuries even before an independent state existed."]],reading:"Na Krasu, kjer veter brije čez sive kamne in rdečo zemljo, je Srečko Kosovel našel ritem svojih ekspresionističnih verzov. Njegova beseda je hkrati ostra in krhka — kot spomin na svet, ki išče človečnost sredi nemirnega stoletja.",prompt:"Write a short 4-line poetic or prose vignette about dawn or a landscape using one inversion and one metaphor.",pron:"Read verses aloud slowly, honouring vowel clarity and the gentle rise on stressed syllables without flattening unstressed endings.",culture:"Slovenia’s national anthem, Zdravljica, sets France Prešeren’s 1844 poem about peace and brotherhood among nations to music."}
  },
  {
    id:54,tier:"C2",lvl:"C2 · Near-Native Proficiency & Mastery",e:"🔬",t:"Nuance, Etymology & Literary Translation",sl:"Jezikovne finese, etimologija in prevajanje",tag:"idioms",dur:"25 min",
    desc:"Master near-synonyms, avoid Slavic false friends, navigate loanword layers, and translate idiomatic tone rather than literal words.",
    lessons:[{id:"54.1",title:"False friends & subtle distinctions",summary:"Pravica vs. resnica; poznati vs. vedeti; čas vs. ura."},{id:"54.2",title:"Etymological strata in Slovene",summary:"Slavic roots, Alpine & Austrian loan adaptations, calques."},{id:"54.3",title:"Idiomatic & register equivalence",summary:"Prevod pomena, ne le dobesedni prenos."}],
    g:{t:"Lexical precision: near-synonyms & false friends",h:"<p>Near-native fluency rests on crisp distinctions: <b>vedeti</b> (know a fact) vs. <b>poznati</b> (be familiar with a person/place); <b>dobeseden</b> (literal) vs. <b>pomenski</b> (semantic); <b>sicer … pa</b> for subtle concession.</p>"},
    w:[["dobesedno","literally","doh-beh-SEHD-no","","Frazemov ne moremo vedno prevesti dobesedno.","We cannot always translate idioms literally."],["lažni prijatelj","false friend (linguistic)","LAHZH-nee pree-YAH-tel","m","Beseda 'aktualen' je pogost lažni prijatelj.","The word 'aktualen' is a common false friend."],["tenkočutnost","sensitivity / delicacy of feeling","ten-ko-CHOOT-nost","f","Prevajalec potrebuje veliko jezikovne tenkočutnosti.","A translator needs great linguistic sensitivity."],["zastarel","archaic / outdated","zah-stah-REL","","Ta izraz je danes že rahlo zastarel.","This expression is already slightly archaic today."],["odtenek pomena","shade of meaning","od-TEH-nek po-MEH-nah","m","Vsak sinonim nosi svoj odtenek pomena.","Every synonym carries its own shade of meaning."],["učinkovita ubeseditev","effective wording","oo-cheen-ko-VEE-tah oo-beh-seh-DEE-tev","f","Iskali smo bolj učinkovito ubeseditev.","We searched for a more effective wording."]],
    lab:{dialogue:[["Zakaj se ti zdi dobesedni prevod tukaj neustrezen?","Why do you find a literal translation unsuitable here?"],["Ker v slovenščini izgubi ironični podton — bolje bi bilo uporabiti domači frazem.","Because in Slovene it loses the ironic undertone — it would be better to use a native idiom."]],reading:"Vsak jezik razreže resničnost po svoje. Slovenski prevajalec ne išče zgolj besednih dvojnikov v slovarju, temveč lovi ritem, podton in kulturni spomin stavka, da bi bralec v tujem tekstu začutil domač utrip.",prompt:"Take an English idiom and explain in 4 sentences how you would render its spirit into natural Slovene without translating word-for-word.",pron:"Keep stress and consonant boundaries clear in compounds like tenkočutnost and ubeseditev.",culture:"In English-Slovene contexts, watch false friends like aktualen (current, NOT actual = dejanski) and simpatičen (likeable/charming, NOT sympathetic = sočuten)."}
  },
  {
    id:55,tier:"C2",lvl:"C2 · Near-Native Proficiency & Mastery",e:"🎙️",t:"Conference Debate & Academic Synthesis",sl:"Konferenčna razprava in akademska sinteza",tag:"capstone",dur:"25 min",
    desc:"Synthesise opposing scholarly views, chair high-level discussions, handle spontaneous counterquestions, and conclude persuasively.",
    lessons:[{id:"55.1",title:"Chairing & framing complex debates",summary:"Dovoli(te), da strnem ključne poudarke …"},{id:"55.2",title:"Synthesising evidence & rebuttal",summary:"Ne glede na to, da …; tehtnost argumenta."},{id:"55.3",title:"Memorable closing syntheses",summary:"Če potegnemo črto …; sklenemo lahko z mislijo …"}],
    g:{t:"Academic synthesis & rhetorical closure",h:"<p>Anchor complex oral or written syntheses with authoritative signposts: <b>Če strnemo ključne ugotovitve</b> (If we summarise key findings), <b>Ne gre spregledati</b> (One must not overlook), and <b>V luči povedanega</b> (In light of what has been said).</p>"},
    w:[["strniti ugotovitve","to synthesise findings","STR-nee-tee oo-goh-toh-VEET-veh","","Dovolite mi, da na kratko strnem ugotovitve.","Allow me to briefly synthesise the findings."],["tehtnost argumenta","weight / soundness of an argument","TEHT-nost ar-goo-MEN-tah","f","Prepriča nas predvsem tehtnost argumenta.","Above all, the soundness of the argument convinces us."],["v luči povedanega","in light of what was said","v LOO-chee po-veh-DAH-neh-gah","","V luči povedanega predlagam nov pristop.","In light of what was said, I propose a new approach."],["ovreči trditev","to refute a claim","oh-VREH-chee tr-DEE-tev","","Podatki so prepričljivo ovrgli prvotno trditev.","The data convincingly refuted the initial claim."],["ne gre spregledati","one must not overlook","neh greh spreh-GLEH-dah-tee","","Pri tem ne gre spregledati širšega konteksta.","Here one must not overlook the broader context."],["sklepna misel","concluding thought","SKLEHP-nah MEE-sel","f","Za sklepno misel bi izpostavil odgovornost.","As a concluding thought I would highlight responsibility."]],
    lab:{dialogue:[["Hvala vsem govorcem. Kako bi strnili današnjo razpravo?","Thank you to all speakers. How would you synthesise today’s discussion?"],["V luči povedanega se kaže jasno soglasje: tehnološki napredek mora hoditi z roko v roki z etično odgovornostjo.","In light of what was said, a clear consensus emerges: technological progress must go hand in hand with ethical responsibility."]],reading:"Resnično mojstrstvo jezika se ne kaže v zapletenih besedah samih po sebi, temveč v zmožnosti, da zahtevno misel ubesedimo jasno, spoštljivo in prepričljivo. Ko znamo poslušati, povzeti sogovornika in natančno odgovoriti, jezik postane most.",prompt:"Deliver a 6-sentence closing synthesis for a panel debate: acknowledge two contrasting views, highlight one overlooked factor, and close memorably.",pron:"Deliver strniti and sklepna with unhurried cadence and downward terminal intonation on your closing word.",culture:"In Slovene academic and conference panels, thanking previous speakers politely (Hvala predhodniku za iztočnico) sets a collegial tone before offering a counterpoint."}
  },
  {
    id:56,tier:"A1",lvl:"A1 · Beginner Foundations",e:"📮",t:"Post Office, Banking & Everyday Errands",sl:"Na pošti, banki in pri opravkih",tag:"accusative",dur:"18 min",
    desc:"Send postcards and parcels, withdraw cash or exchange currency, and navigate everyday town errands smoothly.",
    lessons:[{id:"56.1",title:"At the Post Office (Na pošti)",summary:"Pismo, razglednica, znamka, paket, poslati."},{id:"56.2",title:"At the Bank & ATM (Na banki in bankomatu)",summary:"Račun, gotovina, kartica, dvigniti denar."},{id:"56.3",title:"Polite Errand Requests",summary:"Rad bi poslal paket v Avstrijo."}],
    g:{t:"Accusative Objects & Motion to Errands",h:"<p>When running errands, use <b>grem na + Accusative</b> for places like <i>grem na pošto</i> (to the post office) and <i>grem na banko</i> (to the bank). Feminine objects end in <b>-o</b>: <i>pošljem <b>razglednico</b> in <b>pismo</b></i>.</p>"},
    w:[["pošta","post office","POHSH-tah","f","Grem na pošto po znamko.","I’m going to the post office for a stamp."],["razglednica","postcard","rahz-GLED-nee-tsah","f","Kupil sem lepo razglednico Bleda.","I bought a nice postcard of Bled."],["znamka","postage stamp","ZNAHM-kah","f","Potrebujem znamko za Evropo.","I need a stamp for Europe."],["paket","parcel / package","pah-KEHT","m","Rad bi poslal ta majhen paket.","I would like to send this small parcel."],["bančni račun","bank account","BAHNCH-nee rah-CHOON","m","Odprl sem nov bančni račun.","I opened a new bank account."],["gotovina","cash","go-to-VEE-nah","f","Ali imate dovolj gotovine?","Do you have enough cash?"]],
    lab:{dialogue:[["Dobro jutro! Rad bi poslal to razglednico in paket v Avstrijo.","Good morning! I would like to send this postcard and parcel to Austria."],["Izvolite, postavite paket na tehtnico. Želite priporočeno pošiljko?","Here you go, place the parcel on the scale. Would you like registered post?"],["Da, prosim. Plačam s kartico ali z gotovino?","Yes, please. Shall I pay by card or cash?"],["Lahko s kartico. Skupaj je devet evrov dvajset.","You can pay by card. Altogether it’s nine euros twenty."]],reading:"Dopoldne imam v mestu tri opravke. Najprej grem na pošto, kjer pošljem razglednico prijateljici in prevzamem paket. Nato se ustavim na banki ter na bankomatu dvignem malo gotovine za sobotno tržnico.",prompt:"Describe three everyday errands you do in town using 'grem na pošto / na banko / v trgovino' and what object you buy or send at each stop.",pron:"Keep the consonant cluster in razglednica clear (rahz-GLED-nee-tsa) and distinguish banka (bank) from bankomat (ATM).",culture:"Most Slovene open-air markets accept cards at larger stalls, yet small farm stands still appreciate cash — carrying 10–20 € for Saturday morning errands is wise."}
  },
  {
    id:57,tier:"A1",lvl:"A1 · Beginner Foundations",e:"🥣",t:"Slovene Cuisine, Cooking & Dinner",sl:"Slovenska kuhinja, kuhanje in večerja",tag:"instrumental",dur:"18 min",
    desc:"Talk about cooking ingredients, local dishes like štruklji and potica, and describe meals with the Instrumental case (z/s).",
    lessons:[{id:"57.1",title:"Cooking Verbs & Kitchen Ingredients",summary:"Kuhati, peči, rezati, sol, poper, čebula."},{id:"57.2",title:"Dish Pairings with Instrumental (z/s)",summary:"Juha z gobami, štruklji s pehtranom, čaj z medom."},{id:"57.3",title:"Tastes & Dinner Table Phrases",summary:"Sladek, slan, dober tek, zelo okusno!"}],
    g:{t:"Cooking Pairings with z / s + Instrumental",h:"<p>Describe fillings and sides using <b>z</b> (voiced/vowels) or <b>s</b> (before p, t, k, f, h, s, š, c, č): <i>potica <b>z</b> orehi</i> (walnut potica), <i>štruklji <b>s</b> pehtranom</i> (tarragon štruklji), <i>juha <b>z</b> zelenjavo</i> (vegetable soup).</p>"},
    w:[["kuhati / speči","to cook / to bake","KOO-hah-tee / SPEH-chee","","Danes kuham gobovo juho.","Today I am cooking mushroom soup."],["okusen","tasty / delicious","oh-KOO-sen","","Večerja je bila zelo okusna.","Dinner was very delicious."],["pehtranovi štruklji","tarragon rolled dumplings","peh-TRAH-no-vee SHTROOK-lyee","m","Štruklji s pehtranom so slovenska klasika.","Tarragon štruklji are a Slovene classic."],["orehova potica","walnut rolled pastry","oh-REH-ho-vah po-TEE-tsah","f","Za praznike pečemo orehovo potico.","For holidays we bake walnut potica."],["čebula in česen","onion and garlic","cheh-BOO-la een CHEH-sen","","Najprej narežemo čebulo in česen.","First we chop onion and garlic."],["Dober tek!","Enjoy your meal!","DOH-ber tek","","Kosilo je na mizi — dober tek!","Lunch is on the table — enjoy your meal!"]],
    lab:{dialogue:[["Kaj dobrega kuhaš za večerjo? Zelo lepo diši!","What good thing are you cooking for dinner? It smells wonderful!"],["Pripravljam domačo gobovo juho z ajdovimi žganci.","I’m making homemade mushroom soup with buckwheat žganci."],["Super! A lahko pomagam narezati čebulo in kruh?","Great! Can I help chop the onion and bread?"],["Hvala lepa! Večerja bo čez deset minut — potem pa še orehova potica s kavo.","Thank you very much! Dinner will be in ten minutes — and then walnut potica with coffee."]],reading:"Slovenska kuhinja združuje okuse Alp, Panonije in Sredozemlja. Ob nedeljah družine pogosto skuhajo govejo ali gobovo juho, za sladico pa ponudijo sirove štruklje s pehtranom ali kos domače orehove potice.",prompt:"Describe your favourite home-cooked meal and two flavour pairings using 'z/s + Instrumental' (e.g., čaj z limono, kruh s sirom).",pron:"Note štr starts cleanly in štruklji (SHTROOK-lyee) and always use 's' before 'p' in s pehtranom and s potico.",culture:"Saying 'Dober tek!' before anyone starts eating is universal in Slovenia, and Slovene potica appears on festive tables from Easter to Christmas."}
  },
  {
    id:58,tier:"A2",lvl:"A2 · Elementary Communication",e:"📱",t:"Phone Calls, Texts & Emergencies",sl:"Telefonski klici, sporočila in nujni primeri",tag:"imperative",dur:"20 min",
    desc:"Open phone calls politely, leave concise messages, understand urgent signs, and give clear instructions using the imperative.",
    lessons:[{id:"58.1",title:"Phone Greetings & Leaving Messages",summary:"Pri telefonu, kdo kliče, pokličem nazaj."},{id:"58.2",title:"Urgent Instructions & Safety Signs",summary:"Pokličite 112! Vstop prepovedan. Ne zapirajte vrat."},{id:"58.3",title:"Polite Imperative vs. Urgent Commands",summary:"Počakajte trenutek! Povejte naslov!"}],
    g:{t:"Imperatives in Phone Calls & Urgent Situations",h:"<p>Form singular commands with <b>-i / -j</b> (<i>Pokliči me! Počakaj!</i>) and polite/plural commands with <b>-ite / -jte</b> (<i>Pokličite 112! Povejte natančen naslov!</i>). Negate with <b>Ne + imperative</b>: <i>Ne skrbite!</i></p>"},
    w:[["Pri telefonu …","Speaking (on the phone) …","pree teh-leh-FOH-noo","","Dober dan, Ana pri telefonu.","Good day, Ana speaking."],["sporočilo","text / message","spo-roh-CHEE-lo","n","Poslal sem ti kratko sporočilo.","I sent you a short message."],["poklicati nazaj","to call back","poh-klee-TSAH-tee nah-ZAI","","Ali vas lahko pokličem nazaj čez pet minut?","Can I call you back in five minutes?"],["nujni primer","emergency","NOOY-nee pree-MER","m","V nujnem primeru pokličite 112.","In an emergency call 112."],["natančen naslov","exact address","nah-TAHN-chen nah-SLOV","m","Povejte operaterju natančen naslov.","Tell the operator the exact address."],["izgubiti","to lose (perf.)","eez-goo-BEE-tee","","Na vlaku sem izgubil denarnico.","I lost my wallet on the train."]],
    lab:{dialogue:[["Halo, dober dan! Marko pri telefonu.","Hello, good day! Marko speaking."],["Dober dan, Marko, tukaj Petra iz knjižnice. Našli smo vaš dežnik.","Good day, Marko, this is Petra from the library. We found your umbrella."],["Oh, najlepša hvala! Ali ga lahko prevzamem jutri zjutraj?","Oh, thank you so much! Can I pick it up tomorrow morning?"],["Seveda, le pokličite prej ali napišite kratko sporočilo.","Of course, just call beforehand or write a short message."]],reading:"Na telefonu v slovenščini pogovor začnemo z «Dober dan, [ime] pri telefonu». Če sogovornik ne more govoriti, vljudno reče: «Oprostite, sem na sestanku, pokličem vas nazaj ob dveh.» Za reševalce in gasilce v Sloveniji pokličemo 112, za policijo pa 113.",prompt:"Practise leaving a 3-sentence voicemail or text message asking someone to call you back and giving two good times.",pron:"Remember 'j' in nujni (NOOY-nee) glides clearly before n, and imperative 'Pokličite!' puts crisp stress on '-KLEE-'.",culture:"Across Slovenia and the EU, 112 reaches emergency medical and mountain rescue services (Gorska reševalna zveza), while 113 connects directly to police."}
  },
  {
    id:59,tier:"B1",lvl:"B1 · Independent Communication",e:"📄",t:"Job Interviews, CVs & Career Goals",sl:"Razgovor za službo, življenjepis in kariera",tag:"business",dur:"24 min",
    desc:"Present your qualifications, discuss strengths and motivation, and answer common interview questions naturally in formal Slovene.",
    lessons:[{id:"59.1",title:"CVs, Applications & Qualifications",summary:"Življenjepis, motivacijsko pismo, izobrazba, izkušnje."},{id:"59.2",title:"Strengths, Teamwork & Achievements",summary:"Vztrajnost, prilagodljivost, timsko delo, uspeh."},{id:"59.3",title:"Asking Smart Interview Questions",summary:"Kakšna so pričakovanja za prvih šest mesecev?"}],
    g:{t:"Presenting Experience with Genitive & Prepositions",h:"<p>In interviews, pair quantities of experience with Genitive plural: <i>Imam štiri leta izkušenj</i> (or <i>pet let izkušenj</i>). Frame motivation using <b>rad/a bi prispeval/a k + Dative</b> (contribute to) and <b>veselim se + Genitive</b> (look forward to).</p>"},
    w:[["življenjepis","CV / résumé","zheev-lyen-YEH-pees","m","V prilogi pošiljam svoj življenjepis.","Attached I am sending my CV."],["delovno mesto","job position / post","DEH-lov-no MEH-sto","n","Prijavljam se na razpisano delovno mesto.","I am applying for the advertised position."],["prednost / šibkost","strength / weakness","PRED-nost / SHEEB-kost","f","Moja največja prednost je zanesljivost.","My greatest strength is reliability."],["timsko delo","teamwork","TEEM-sko DEH-lo","n","Cenim dobro timsko delo v podjetju.","I value good teamwork in a company."],["napredovanje","promotion / advancement","nah-preh-do-VAH-nyeh","n","Ponujajo možnosti za strokovno napredovanje.","They offer opportunities for professional growth."],["usposabljanje","training / onboarding","oo-spo-SAHB-lyah-nyeh","n","Prvi mesec vključuje uvajalno usposabljanje.","The first month includes onboarding training."]],
    lab:{dialogue:[["Hvala, ker ste prišli na razgovor. Zakaj vas zanima to delovno mesto?","Thank you for coming to the interview. Why does this position interest you?"],["Zelo cenim vaše trajnostne projekte in menim, da bi lahko prispeval s svojimi izkušnjami vodenja ekip.","I greatly value your sustainability projects and believe I could contribute with my team-leadership experience."],["Odlično. Kako pa se znajdete pod časovnim pritiskom?","Great. And how do you handle time pressure?"],["Najprej razvrstim naloge po nujnosti, nato pa se mirno in pregledno uskladim s sodelavci.","First I rank tasks by urgency, then I coordinate calmly and transparently with colleagues."]],reading:"Pri pripravi na zaposlitveni razgovor v Sloveniji ni pomemben le urejen življenjepis, temveč tudi jasna predstavitev konkretnih dosežkov. Delodajalci še posebej cenijo pripravljenost za sodelovanje, samostojnost ter iskreno vprašanje kandidata o razvoju ekipe.",prompt:"Answer two classic interview questions in Slovene: 1) Why do you want this role? 2) Describe one achievement you are proud of.",pron:"Practise smooth flow in življenjepis (zheev-lyen-YEH-pees) and usposabljanje without rushing the syllables.",culture:"Formal 'vi' stays standard throughout Slovene job interviews unless the interviewer explicitly suggests switching; a firm handshake and polite 'Me veseli' create an immediate good impression."}
  },
  {
    id:60,tier:"B2",lvl:"B2 · Upper-Intermediate Proficiency",e:"🏔️",t:"Alpine Ecology, Biodiversity & Climate",sl:"Alpska ekologija, biotska raznovrstnost in podnebje",tag:"connectors",dur:"24 min",
    desc:"Discuss mountain ecosystems, biodiversity, water protection and climate adaptation using precise causal and concessive syntax.",
    lessons:[{id:"60.1",title:"Ecosystems & Protected Areas",summary:"Biotska raznovrstnost, narodni park, ogrožene vrste."},{id:"60.2",title:"Climate Trends & Water Resources",summary:"Taljenje ledenikov, suša, poplavna varnost."},{id:"60.3",title:"Balancing Tourism & Conservation",summary:"Čeprav prinaša prihodke …, pa ogroža …"}],
    g:{t:"Causal Chains & Concession in Environmental Debate",h:"<p>Connect ecological causes and balanced policy solutions using <b>zaradi + Genitive</b> (due to), <b>posledično</b> (consequently), and <b>čeprav … hkrati pa</b> (although … at the same time).</p>"},
    w:[["biotska raznovrstnost","biodiversity","bee-OT-skah rahz-no-VRST-nost","f","Alpske doline ohranjajo bogato biotsko raznovrstnost.","Alpine valleys preserve rich biodiversity."],["podnebne spremembe","climate change","pod-NEB-neh spreh-MEM-beh","f","Podnebne spremembe vplivajo na gorski svet.","Climate change affects the mountain world."],["ogrožena vrsta","endangered species","oh-GRO-zheh-na VR-stah","f","Ris je v Sloveniji strogo zavarovana ogrožena vrsta.","The lynx is a strictly protected endangered species in Slovenia."],["kraški izvir","karst spring","KRAHSH-kee eez-VEER","m","Čisti kraški izviri zagotavljajo pitno vodo.","Clean karst springs provide drinking water."],["trajnostni turizem","sustainable tourism","trai-NOST-nee too-REE-zem","m","Trajnostni turizem ščiti občutljiva območja.","Sustainable tourism protects fragile areas."],["ogljikov odtis","carbon footprint","og-LYEE-kov od-TEES","m","Z vlakom zmanjšamo svoj ogljični oziroma ogljikov odtis.","By train we reduce our carbon footprint."]],
    lab:{dialogue:[["Zakaj je Triglavski narodni park tako občutljiv za množični obisk?","Why is Triglav National Park so sensitive to mass visitation?"],["Predvsem zato, ker gorski travniki in kraški izviri potrebujejo leta za obnovo, če jih pohodniki pohodijo zunaj poti.","Mainly because mountain meadows and karst springs need years to regenerate if hikers trample them off-trail."],["Kaj pa predlagate obiskovalcem kot boljšo izbiro?","And what do you propose to visitors as a better choice?"],["Obisk manj znanih dolin izven glavne sezone ter uporabo javnega prevoza v alpske vasi.","Visiting lesser-known valleys outside peak season and using public transport to alpine villages."]],reading:"Slovenija leži na stiku štirih biogeografskih območij, zato na majhnem prostoru gosti izjemno biotsko raznovrstnost — od visokogorskih rož do kraškega podzemlja. Ohranjanje teh ekosistemov zahteva premišljeno ravnotežje med lokalnim gospodarstvom in strogim varstvom narave.",prompt:"Write a 5–6 sentence argument proposing how an Alpine valley can welcome visitors while safeguarding karst water and wildlife.",pron:"Articulate vocalic r smoothly in vrst in biotska raznovrstnost (rahz-no-VRST-nost) and prst.",culture:"Slovenia’s Constitution protects the right to clean drinking water as a fundamental public good, and Triglav National Park enforces strict leave-no-trace ethics across the Julian Alps."}
  },
  {
    id:61,tier:"B2",lvl:"B2 · Upper-Intermediate Proficiency",e:"📈",t:"Economics, Entrepreneurship & Innovation",sl:"Gospodarstvo, podjetništvo in naložbe",tag:"business",dur:"24 min",
    desc:"Discuss business models, inflation, exports, startups and sustainable investment in clear upper-intermediate Slovene.",
    lessons:[{id:"61.1",title:"Macroeconomics & Trade Indicators",summary:"Izvoz, uvoz, inflacija, produktivnost, proračun."},{id:"61.2",title:"Startups & Sustainable Growth",summary:"Zaganjalnik / startup, naložba, dodana vrednost."},{id:"61.3",title:"Justifying Strategic Decisions",summary:"Dolgoročno se obrestuje …, kratkoročno pa …"}],
    g:{t:"Economic Reporting & Quantitative Comparisons",h:"<p>Report figures accurately: percentage rises use <b>za + Accusative</b> (<i>zrasel je za tri odstotke</i> — grew by 3%) while totals reach <b>na + Accusative</b> (<i>povzpelo se je na deset milijonov</i>).</p>"},
    w:[["dodana vrednost","added value","do-DAH-na VREHD-nost","f","Usmerjamo se v izdelke z visoko dodano vrednostjo.","We focus on high value-added products."],["naložba","investment","nah-LOZH-bah","f","Naložba v raziskave prinaša dolgoročne sadove.","Investment in research yields long-term fruit."],["podjetništvo","entrepreneurship","pod-YET-neesh-tvo","n","Mladi kažejo vse več zanimanja za podjetništvo.","Young people show growing interest in entrepreneurship."],["konkurenčnost","competitiveness","kon-koo-RENCH-nost","f","Inovacije krepijo mednarodno konkurenčnost.","Innovations strengthen international competitiveness."],["strošek / prihodek","expense / revenue","STROH-shek / pree-HOH-dek","m","Prihodki so letos presegli načrtovane stroške.","Revenues exceeded planned expenses this year."],["izvoz","export","EEZ-voz","m","Slovenija ustvari velik del prihodka z izvozom.","Slovenia generates a large share of revenue from exports."]],
    lab:{dialogue:[["Kje vidiš največjo priložnost za slovenska mala podjetja v prihodnjih petih letih?","Where do you see the biggest opportunity for small Slovene companies over the next five years?"],["Predvsem v nišnih izdelkih z visoko dodano vrednostjo in zeleni tehnologiji za evropski izvoz.","Above all in niche products with high added value and green technology for European export."],["Ampak začetne naložbe so pogosto visoke, kajne?","Still, initial investments are often high, aren’t they?"],["Res je, zato je pametno povezati domače raziskovalne institute in javne razpise za inovacije.","True, which is why it’s smart to link domestic research institutes with public innovation grants."]],reading:"Kot odprto, izvozno usmerjeno gospodarstvo se Slovenija močno opira na visoko usposobljeno delovno silo ter nišno industrijo — od farmacije in precizne strojegradnje do trajnostnih rešitev za energetiko. Trajnostna konkurenčnost pa zahteva stalne naložbe v znanje.",prompt:"Present a brief 5-sentence pitch for a small sustainable product or service, explaining its target market, costs, and long-term value.",pron:"Notice stress shifts in izvoz (EEZ-voz) vs. izvažati (eez-VAH-zhah-tee) and keep č/c crisp in konkurenčnost.",culture:"Ljubljana and Maribor host lively startup incubators (Tehnološki park Ljubljana), supporting deep-tech and clean-energy spin-offs from Slovene universities."}
  },
  {
    id:62,tier:"C1",lvl:"C1 · Advanced Language Competence",e:"🏛️",t:"Architecture, Design & Urban Aesthetics",sl:"Arhitektura, oblikovanje in prostor",tag:"academic",dur:"25 min",
    desc:"Critique architectural heritage, public space and industrial design from Plečnik and Fabiani to contemporary timber architecture.",
    lessons:[{id:"62.1",title:"Spatial Proportions & Materials",summary:"Razmerje, svetloba, les, kamen, pročelje, ambient."},{id:"62.2",title:"Plečnik, Fabiani & Modern Timber Design",summary:"Javni prostor, človeško merilo, trajnostna gradnja."},{id:"62.3",title:"Describing Spatial Experience Precisely",summary:"Povezovanje notranjosti z okolico, zračnost."}],
    g:{t:"Architectural Adjectives & Prepositional Space",h:"<p>C1 spatial descriptions combine participial modifiers (<i>skrbno umeščen v krajino</i> — thoughtfully sited in the landscape) with spatial relations like <b>v sozvočju z + Instrumental</b> (in harmony with).</p>"},
    w:[["človeško merilo","human scale","chlo-VEHSH-ko meh-REE-lo","n","Javni trg naj ostane zvest človeškemu merilu.","A public square should remain faithful to human scale."],["pročelje","facade / elevation","pro-CHEL-yeh","n","Obnovljeno pročelje ohranja secesijske okraske.","The restored facade preserves Secession ornaments."],["lesena gradnja","timber construction","leh-SEH-na GRAHD-nyah","f","Sodobna lesena gradnja združuje tradicijo in fiziko.","Modern timber architecture unites tradition and physics."],["sozvočje","harmony / consonance","so-ZVOCH-yeh","n","Stavba stoji v tihem sozvočju z alpsko dolino.","The building stands in quiet harmony with the Alpine valley."],["oblikovanje","design (industrial/graphic)","ob-lee-ko-VAH-nyeh","n","Slovensko oblikovanje slovi po prečiščeni funkcionalnosti.","Slovene design is famed for distilled functionality."],["javni prostor","public space","YAHV-nee PROH-stor","m","Odprt javni prostor spodbuja srečevanje meščanov.","Open public space encourages citizens to meet."]],
    lab:{dialogue:[["Zakaj Plečnikova arhitektura tudi po stoletju deluje tako živo?","Why does Plečnik’s architecture still feel so alive after a century?"],["Ker ni ustvarjal izoliranih spomenikov, temveč povezano mrežo mostov, nabrežij in trgov po človeškem merilu.","Because he did not create isolated monuments, but a connected network of bridges, embankments, and squares on a human scale."],["In kako na to tradicijo odgovarja sodobna lesena gradnja?","And how does contemporary timber architecture respond to that tradition?"],["S spoštovanjem lokalnih materialov in zračnim vključevanjem naravne svetlobe v notranjost.","By respecting local materials and lightly bringing natural light into the interior."]],reading:"Od secesijskih pročelij Maksa Fabianija in brezčasne urbanistične osi Jožeta Plečnika do sodobnih nizkoenergijskih lesenih vrtcev — slovensko oblikovanje prostora zaznamuje občutek za material, zmernost in spoštovanje okolja.",prompt:"Describe a memorable building or public square in 6 elevated sentences, analysing its materials, light, and relationship with people.",pron:"Keep s-z clear in sozvočje (so-ZVOCH-yeh) and distinguish občina (municipality) from oblikovanje (design).",culture:"Jože Plečnik’s Ljubljana urban ensemble is inscribed on the UNESCO World Heritage List as a masterpiece of humanist 20th-century urban planning."}
  },
  {
    id:63,tier:"C1",lvl:"C1 · Advanced Language Competence",e:"🎻",t:"Music, Folklore & Oral Tradition",sl:"Glasba, ljudsko izročilo in pripovedništvo",tag:"culture",dur:"25 min",
    desc:"Explore Slovene folk ballads, Alpine choral heritage, Zeleni Jurij, Kurentovanje and regional storytelling traditions.",
    lessons:[{id:"63.1",title:"Folk Ballads, Choirs & Instruments",summary:"Ljudska pesem, citre, harmonika, večglasno petje."},{id:"63.2",title:"Seasonal Rituals & Heritage",summary:"Pust, Kurentovanje, kresovanje, martinovanje."},{id:"63.3",title:"Oral Narrative Style & Heritage Memory",summary:"Iz roda v rod, ustno izročilo, pripovedka."}],
    g:{t:"Idiomatic Time Expressions & Collective Tradition",h:"<p>Tradition idioms often anchor continuity across generations: <b>iz roda v rod</b> (from generation to generation), <b>še danes živi</b> (lives on today), and plural collective subjects with <b>večglasno petje</b> (polyphonic singing).</p>"},
    w:[["ustno izročilo","oral tradition","OOST-no eez-ro-CHEE-lo","n","Pripovedke so se prenašale po ustnem izročilu.","Folk tales were passed down via oral tradition."],["iz roda v rod","from generation to generation","eez ROH-da v rod","","Pesem se prenaša iz roda v rod.","The song passes from generation to generation."],["večglasno petje","polyphonic / choral singing","vech-GLAHS-no PET-yeh","n","Večglasno petje povezuje vaške skupnosti.","Choral singing unites village communities."],["pripovedka","folk legend / tale","pree-po-VED-kah","f","Vsaka gorska dolina pozna svojo pripovedko.","Every mountain valley knows its own folk legend."],["pustni običaj","Shrovetide custom","POOST-nee oh-bee-CHAI","m","Kurentovanje na Ptuju je znamenit pustni običaj.","Kurentovanje in Ptuj is a famous Shrovetide custom."],["citre","zither (traditional Alpine instrument)","TSEE-treh","f","Zvok citer spremlja stare koroške melodije.","The sound of the zither accompanies old Carinthian melodies."]],
    lab:{dialogue:[["Zakaj je zborovsko petje v Sloveniji tako izjemno razširjeno?","Why is choral singing so extraordinarily widespread in Slovenia?"],["Ker je skozi zgodovino krepilo skupnost, hkrati pa so se narodne pesmi prenašale iz roda v rod tudi brez not.","Because throughout history it strengthened community, while folk songs were passed down from generation to generation even without sheet music."],["In kateri ljudski običaj te najbolj očara pozimi?","And which folk custom charms you most in winter?"],["Vsekakor Kurentovanje na Ptuju — zvonci kurentov simbolično preganjajo zimo in kličejo pomlad.","Definitely Kurentovanje in Ptuj — the bells of the kurents symbolically chase away winter and summon spring."]],reading:"V slovenskih vaseh so ob dolgih zimskih večerih pripovedovali zgodbe o Zlatorogu, kralju Matjažu in povodnem možu. Čeprav danes živimo v digitalni dobi, ljudska glasba, zbori in pustni običaji še vedno dokazujejo, da dediščina živi le takrat, ko jo znova zapojemo.",prompt:"Retell a brief regional legend or describe a seasonal tradition from your culture in 6 rich sentences, highlighting why it persists.",pron:"Keep initial ts crisp in citre (TSEE-treh) and practice smooth linkage in iz roda v rod.",culture:"UNESCO lists Ptuj’s Kurenti door-to-door rounds as Intangible Cultural Heritage of Humanity; Slovene choirs consistently win top international festivals."}
  },
  {
    id:64,tier:"C2",lvl:"C2 · Near-Native Proficiency & Mastery",e:"🎭",t:"Public Speaking, Humour & Cultural Subtext",sl:"Javni nastop, humor in kulturni podtoni",tag:"discourse",dur:"25 min",
    desc:"Master pragmatic particles, understated Slovene irony, persuasive cadence, and spontaneous audience rapport at near-native fluency.",
    lessons:[{id:"64.1",title:"Pragmatic Particles: pač, saj, mar, le",summary:"Calibrating warmth, gentle concession, and disbelief."},{id:"64.2",title:"Dry Humour, Irony & Understatement",summary:"Samoironija, namig, prikrita šala, duhovitost."},{id:"64.3",title:"Persuasive Public Speaking Cadence",summary:"Osebni nagovor, premor, retorični preobrat."}],
    g:{t:"Pragmatic Particles & Subtext Precision",h:"<p>Native speakers modulate tone effortlessly with short particles: <b>saj</b> (after all / you know), <b>pač</b> (simply / that’s just how it is), <b>mar</b> (is it really?! — rhetorical doubt), and <b>le</b> (merely / come on, go ahead).</p>"},
    w:[["saj / pač","after all / simply (pragmatic particles)","sai / pach","","Takšno je pač vreme v gorah — saj veš.","That’s simply mountain weather — you know how it is."],["samoironija","self-deprecation / self-irony","sah-mo-ee-ro-NEE-yah","f","Duhovita samoironija takoj sprosti občinstvo.","Witty self-irony relaxes the audience right away."],["kulturni podton","cultural subtext / undertone","kool-TOOR-nee pod-TON","m","Prepoznal je subtilen kulturni podton šale.","He caught the subtle cultural subtext of the joke."],["prepričljiv nastop","persuasive public delivery","preh-preech-LYEEV nah-STOP","m","Miren premor naredi javni nastop bolj prepričljiv.","A calm pause makes a public delivery more persuasive."],["namig","hint / subtle allusion","nah-MEEG","m","V njegovem odgovoru se je skrival duhovit namig.","A witty hint was hidden inside his answer."],["stik z občinstvom","rapport with the audience","steek z ob-CHEENST-vom","m","Brez pristnega stika z občinstvom govor ostane hladen.","Without genuine rapport with the audience a speech stays cold."]],
    lab:{dialogue:[["Kako naj tujec v slovenščini prepozna razliko med iskreno pohvalo in prijaznim zbadanjem?","How should a foreigner recognise the difference between sincere praise and friendly teasing in Slovene?"],["Pozorno prisluhni majhnim členkom, kot sta »pač« in »mar«, ter tonu glasu — pogosto se v suhem nasmehu skriva topla samoironija.","Listen closely to little particles like 'pač' and 'mar', as well as voice tone — warm self-irony often hides inside a dry smile."],["Torej je ključ prav v ritmu in zaupanju med sogovornikoma?","So the key really lies in rhythm and trust between speakers?"],["Natanko tako. Ko obvladaš premor pred poanto, se jezik odpre kot domača dnevna soba.","Precisely. Once you master the pause before a punchline, the language opens up like a welcoming living room."]],reading:"Javni nastop v slovenščini redko ceni pretiran patos; prepričljivejši sta umirjena iskrenost in kanček samoironije. Kdor zna z natančnim premorom in pravim členkom nakazati namig brez grobosti, doseže pristen stik z občinstvom in suvereno naravnost izražanja.",prompt:"Deliver a 5-sentence toast or mini-keynote opening that blends sincere gratitude, one particle (saj / pač), and a light touch of self-irony.",pron:"Master micro-pauses before punchlines and keep particles 'saj' and 'pač' lightly unstressed so they colour rather than dominate the sentence.",culture:"Slovene humour—from Fran Milčinski Ježek to contemporary stand-up and Radio Ga-Ga satire—delights in gentle absurdity and self-deprecating understatement."}
  }
];

const TIER_ORDER: Record<CEFRTier, number> = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4, C2: 5 };

export const MODULES: CurriculumModule[] = [...RAW_L, ...EXTRA_MODULES]
  .map((m) => ({
    ...m,
    w: m.w.map((a: any) => Array.isArray(a) ? ({ sl: a[0], en: a[1], p: a[2], g: a[3] || "", x: a[4], xe: a[5] }) : a),
  }))
  .sort((a, b) => TIER_ORDER[a.tier as CEFRTier] - TIER_ORDER[b.tier as CEFRTier]);

export const VIDEOS = [
  {id:"v1",lvl:"A1 Video · 0:45",t:"Naročanje kave v Ljubljani",enTitle:"Ordering Coffee in a Ljubljana Café",speaker:"Maja & Luka",poster:"cafe",
   lines:[{sl:"Dober dan! Izvolite, kaj boste naročili?",en:"Good day! What will you order?"},{sl:"Dober dan! Eno podaljšano kavo z ovsenim mlekom, prosim.",en:"Good day! One long coffee with oat milk, please."},{sl:"Bo to za tukaj ali za s seboj?",en:"For here or to go?"},{sl:"Tukaj bom spil, hvala lepa!",en:"I'll drink it here, thank you!"}],
   q:"Kakšno mleko naroči Luka?",opts:["Ovseno mleko (Oat milk)","Navadno mleko (Regular milk)","Brez mleka (Without milk)"],a:0},
  {id:"v2",lvl:"A1 · Everyday",t:"Pozdrav in spoznavanje",enTitle:"Greetings and introductions",speaker:"Nina & Mark",poster:"greetings",
   lines:[{sl:"Živjo! Jaz sem Nina. Kako ti je ime?",en:"Hi! I'm Nina. What's your name?"},{sl:"Ime mi je Mark. Me veseli.",en:"My name is Mark. Nice to meet you."},{sl:"Od kod pa si?",en:"Where are you from?"},{sl:"Iz Kanade sem, zdaj pa živim v Ljubljani.",en:"I'm from Canada, but now I live in Ljubljana."}],
   q:"Kje Mark trenutno živi?",opts:["V Ljubljani","V Kanadi","V Mariboru"],a:0},
  {id:"v3",lvl:"A2 · Travel",t:"Na železniški postaji",enTitle:"At the railway station",speaker:"Potnica & Uslužbenec",poster:"station",
   lines:[{sl:"Dober dan. Kdaj odpelje naslednji vlak za Celje?",en:"Good day. When does the next train to Celje leave?"},{sl:"Ob enajstih in deset minut.",en:"At eleven ten."},{sl:"S katerega tira?",en:"From which platform?"},{sl:"Z drugega tira. Na zaslonu preverite morebitne spremembe.",en:"Platform two. Check the screen for any changes."}],
   q:"S katerega tira odpelje vlak?",opts:["Z drugega tira","S prvega tira","S tretjega tira"],a:0},
  {id:"v4",lvl:"A2 · Social",t:"Dogovor za konec tedna",enTitle:"Making weekend plans",speaker:"Tina & Sara",poster:"weekend",
   lines:[{sl:"Imaš v soboto kaj časa?",en:"Do you have any time on Saturday?"},{sl:"Popoldne sem prosta. Kaj predlagaš?",en:"I'm free in the afternoon. What do you suggest?"},{sl:"Lahko greva na sprehod ob Ljubljanici.",en:"We could go for a walk by the Ljubljanica."},{sl:"Odlično! Dobiva se ob treh.",en:"Great! Let's meet at three."}],
   q:"Kdaj se bosta dobili?",opts:["Ob treh","Ob dveh","Zjutraj ob osmih"],a:0},
  {id:"v5",lvl:"B1 · Professional",t:"Kratki projektni sestanek",enTitle:"A short project meeting",speaker:"Vodja & Sodelavka",poster:"meeting",
   lines:[{sl:"Kako daleč smo z novo spletno stranjo?",en:"How far along are we with the new website?"},{sl:"Osnovna različica je pripravljena, zdaj testiramo uporabniško izkušnjo.",en:"The basic version is ready; we're now testing the user experience."},{sl:"Ali lahko predstavitev pripravimo do petka?",en:"Can we prepare the presentation by Friday?"},{sl:"Da, če danes potrdimo končno besedilo.",en:"Yes, if we approve the final text today."}],
   q:"Kaj še testirajo?",opts:["Uporabniško izkušnjo","Cene izdelkov","Novo pisarno"],a:0},
  {id:"v6",lvl:"B2 · Discussion",t:"Razprava o mestnem prometu",enTitle:"Discussing urban transport",speaker:"Novinarka & Strokovnjak",poster:"city",
   lines:[{sl:"Kaj bi po vašem mnenju najbolj zmanjšalo prometne zastoje?",en:"What, in your opinion, would reduce traffic congestion most?"},{sl:"Sama širitev cest dolgoročno ne zadostuje.",en:"Road expansion alone is not sufficient in the long term."},{sl:"Kaj bi bilo torej učinkovitejše?",en:"What would therefore be more effective?"},{sl:"Povezati je treba zanesljiv javni prevoz, varne kolesarske poti in premišljeno urbanistično načrtovanje.",en:"Reliable public transport, safe cycle routes and thoughtful urban planning need to be connected."}],
   q:"Kaj sogovornik predlaga povezati?",opts:["Javni prevoz, kolesarske poti in urbanistično načrtovanje","Samo širše ceste","Parkirišča in nakupovalna središča"],a:0}
];

export const DECL = [
  { w: "kava", en: "coffee", g: "Feminine (-a)", s: ["kava", "kave", "kavi", "kavo", "kavi", "kavo"], d: ["kavi", "kav", "kavama", "kavi", "kavah", "kavama"], p: ["kave", "kav", "kavam", "kave", "kavah", "kavami"] },
  { w: "čaj", en: "tea", g: "Masculine inanimate (soft)", s: ["čaj", "čaja", "čaju", "čaj", "čaju", "čajem"], d: ["čaja", "čajev", "čajema", "čaja", "čajih", "čajema"], p: ["čaji", "čajev", "čajem", "čaje", "čajih", "čaji"] },
  { w: "prijatelj", en: "friend (animate masc.)", g: "Masculine animate", s: ["prijatelj", "prijatelja", "prijatelju", "prijatelja", "prijatelju", "prijateljem"], d: ["prijatelja", "prijateljev", "prijateljema", "prijatelja", "prijateljih", "prijateljema"], p: ["prijatelji", "prijateljev", "prijateljem", "prijatelje", "prijateljih", "prijatelji"] },
  { w: "mleko", en: "milk", g: "Neuter (-o)", s: ["mleko", "mleka", "mleku", "mleko", "mleku", "mlekom"], d: ["mleki", "mlek", "mlekoma", "mleki", "mlekih", "mlekoma"], p: ["mleka", "mlek", "mlekom", "mleka", "mlekih", "mleki"] },
  { w: "morje", en: "sea", g: "Neuter soft (-e)", s: ["morje", "morja", "morju", "morje", "morju", "morjem"], d: ["morji", "morij", "morjema", "morji", "morjih", "morjema"], p: ["morja", "morij", "morjem", "morja", "morjih", "morji"] },
  { w: "stvar", en: "thing / matter", g: "Feminine consonant (-i)", s: ["stvar", "stvari", "stvari", "stvar", "stvari", "stvarjo"], d: ["stvari", "stvari", "stvarema", "stvari", "stvareh", "stvarema"], p: ["stvari", "stvari", "stvarem", "stvari", "stvareh", "stvarmi"] },
  { w: "mesto", en: "city / town", g: "Neuter (-o)", s: ["mesto", "mesta", "mestu", "mesto", "mestu", "mestom"], d: ["mesti", "mest", "mestoma", "mesti", "mestih", "mestoma"], p: ["mesta", "mest", "mestom", "mesta", "mestih", "mesti"] },
  { w: "knjiga", en: "book", g: "Feminine (-a)", s: ["knjiga", "knjige", "knjigi", "knjigo", "knjigi", "knjigo"], d: ["knjigi", "knjig", "knjigama", "knjigi", "knjigah", "knjigama"], p: ["knjige", "knjig", "knjigam", "knjige", "knjigah", "knjigami"] }
];

export const CASES: [string, string, string][] = [
  ["1. Nominative", "Subject", "nominative"],
  ["2. Genitive", "Of / Without / Negation", "genitive"],
  ["3. Dative", "To / Toward", "dative"],
  ["4. Accusative", "Direct Object / Motion", "accusative"],
  ["5. Locative", "In / At / About", "locative"],
  ["6. Instrumental", "With / By means of", "instrumental"]
];
export const CASE_DRILLS = [
  { q: "Complete: Eno ___ prosim. (Accusative of kava)", a: "kavo", o: ["kava", "kavo", "kavi", "kave"], hint: "Feminine -a becomes -o as a direct object.", tag: "accusative" },
  { q: "Complete: Kava brez ___. (Genitive of sladkor)", a: "sladkorja", o: ["sladkor", "sladkorja", "sladkorjem", "sladkorju"], hint: "The preposition 'brez' triggers the Genitive case.", tag: "genitive" },
  { q: "Complete: Čaj z ___. (Instrumental of mleko)", a: "mlekom", o: ["mleko", "mleka", "mlekom", "mleku"], hint: "The preposition 'z/s' triggers the Instrumental (-om).", tag: "instrumental" },
  { q: "Complete: Živim v ___. (Locative of Ljubljana)", a: "Ljubljani", o: ["Ljubljana", "Ljubljano", "Ljubljani", "Ljubljane"], hint: "Static location with 'v' takes the Locative case (-i for feminine -a nouns).", tag: "locative" },
  { q: "Complete: Grem v ___ po kruh. (Accusative motion: trgovina)", a: "trgovino", o: ["trgovini", "trgovina", "trgovino", "trgovine"], hint: "Motion into a place with 'v' takes the Accusative (-o), unlike static 'v trgovini'.", tag: "accusative" },
  { q: "Complete: Imam ___. (Animate masculine Accusative of brat)", a: "brata", o: ["brat", "brata", "bratu", "bratom"], hint: "Animate masculine nouns (people/animals) take -a in the Accusative singular.", tag: "accusative" },
  { q: "Complete: Kupil sem nov ___. (Inanimate masculine Accusative of avto)", a: "avto", o: ["avta", "avto", "avtu", "avtom"], hint: "Inanimate masculine nouns keep the base form in the Accusative singular.", tag: "accusative" },
  { q: "Complete: Dam knjigo ___. (Dative of prijatelj)", a: "prijatelju", o: ["prijatelja", "prijatelju", "prijatelj", "prijateljem"], hint: "Indirect recipient ('to a friend') takes Dative (-u for masculine nouns).", tag: "dative" },
  { q: "Complete: Na mizi ni ___. (Negation + Genitive of kruh)", a: "kruha", o: ["kruh", "kruha", "kruhu", "kruhom"], hint: "Negated existence ('ni' / 'nimam') shifts direct objects to the Genitive (-a).", tag: "genitive" },
  { q: "Complete: Dve ___ prosim. (Nominative/Accusative Dual of kava)", a: "kavi", o: ["kava", "kavi", "kave", "kav"], hint: "Feminine -a nouns end in -i in the Dual (for 2 items).", tag: "dual" },
  { q: "Complete: Pet ___ sem čakal. (Genitive plural after 5+: minuta)", a: "minut", o: ["minuta", "minuti", "minute", "minut"], hint: "Numbers 5 and higher require the Genitive plural (zero ending for many -a nouns).", tag: "genitive" },
  { q: "Complete: Pogovarjava se o ___. (Locative of glasba)", a: "glasbi", o: ["glasba", "glasbo", "glasbi", "glasbe"], hint: "The preposition 'o' (about) always requires the Locative case.", tag: "locative" },
  { q: "Complete: Potujem z ___. (Instrumental of vlak)", a: "vlakom", o: ["vlak", "vlaka", "vlaku", "vlakom"], hint: "Transport with 'z/s' ('by train') uses the Instrumental (-om).", tag: "instrumental" },
  { q: "Complete: Midva ___ doma. (Dual 1st person of biti)", a: "sva", o: ["sem", "sva", "smo", "sta"], hint: "'Midva' (the two of us) always pairs with 'sva'.", tag: "dual" },
  { q: "Complete: Sprehajava se ob ___. (Locative along: reka)", a: "reki", o: ["reka", "reko", "reki", "reke"], hint: "'Ob' (along/at) for location takes the Locative (-i).", tag: "locative" },
  { q: "Complete: Prihajam iz ___. (Genitive of Slovenija)", a: "Slovenije", o: ["Slovenija", "Sloveniji", "Slovenije", "Slovenijo"], hint: "'Iz' (from / out of) takes the Genitive (-e for feminine -a nouns).", tag: "genitive" },
  { q: "Complete: Všeč ___ je ta film. (Dative of jaz)", a: "mi", o: ["me", "mi", "sem", "jaz"], hint: "'Všeč + Dative + je' expresses liking a noun: 'mi je všeč'.", tag: "dative" },
  { q: "Complete: Govorim s ___. (Soft stem Instrumental of prijatelj)", a: "prijateljem", o: ["prijateljom", "prijateljem", "prijatelju", "prijatelja"], hint: "Soft masculine stems (c, č, ž, š, j) take -em instead of -om in the Instrumental.", tag: "instrumental" },
  { q: "Complete: Gremo na ___ po znamko. (Accusative motion: pošta)", a: "pošto", o: ["pošta", "pošti", "pošto", "pošte"], hint: "Motion to an errand place with 'na' takes the Accusative (-o for feminine -a nouns).", tag: "accusative" },
  { q: "Complete: Štruklji s ___. (Instrumental after 's': pehtran)", a: "pehtranom", o: ["pehtran", "pehtrana", "pehtranom", "pehtranu"], hint: "The preposition 's' (with, before voiceless p) takes the Instrumental ending -om.", tag: "instrumental" },
  { q: "Complete: Zmanjšati odvisnost od ___. (Genitive after 'od': nafta)", a: "nafte", o: ["nafta", "nafto", "nafti", "nafte"], hint: "The preposition 'od' (from/of) always triggers the Genitive (-e for feminine -a nouns).", tag: "genitive" },
  { q: "Complete: Pokliči ___ jutri zjutraj! (Accusative of jaz: me)", a: "me", o: ["mi", "me", "jaz", "sem"], hint: "'Poklicati' takes a direct object in the Accusative: 'Pokliči me!' (Call me!).", tag: "accusative" }
];

export interface GradedReadingStory {
  id: string;
  tier: CEFRTier;
  step: number;
  lvl: string;
  difficultyLabel: string;
  t: string;
  enTitle: string;
  words: [string, string][];
}

export interface ReadingExtension {
  text: string;
  translation: string;
  focus: string;
  questions: { q: string; opts: string[]; a: number; why: string }[];
}

export const STORIES: GradedReadingStory[] = [
  {
    id: "s0a", tier: "A1", step: 1, lvl: "A1 · Gentle Start", difficultyLabel: "Step 1 · Very Easy Starter",
    t: "Živjo, jaz sem Luka!", enTitle: "Hi, I’m Luka!",
    words: [["Živjo!","Hello!"],["Jaz","I"],["sem","am"],["Luka.","Luka."],["Sem","I am"],["iz","from"],["Ljubljane.","Ljubljana."],["Imam","I have"],["mačka.","a cat."],["Maček","The cat"],["je","is"],["bel.","white."],["Rad","I like to"],["pijem","drink"],["topel","warm"],["čaj.","tea."]],
  },
  {
    id: "s0b", tier: "A1", step: 2, lvl: "A1 · Everyday Basics", difficultyLabel: "Step 2 · Easy Dialogue",
    t: "Kava in rogljiček", enTitle: "Coffee and a croissant",
    words: [["Dober","Good"],["dan!","day!"],["Eno","One"],["kavo","coffee"],["in","and"],["en","one"],["rogljiček,","croissant,"],["prosim.","please."],["Miza","The table"],["je","is"],["prosta.","free."],["Tukaj","Here"],["je","is"],["račun.","the bill."],["Hvala","Thank you"],["lepa!","very much!"]],
  },
  {
    id: "s1", tier: "A1", step: 3, lvl: "A1+ · Routine Bridge", difficultyLabel: "Step 3 · A1+ Bridge",
    t: "Jutro v Ljubljani", enTitle: "Morning in Ljubljana",
    words: [["Vsako","Every"],["jutro","morning"],["vstanem","I get up"],["ob","at"],["sedmih.","seven o'clock."],["Odprem","I open"],["okno.","the window."],["Spijem","I drink"],["kavo","coffee"],["z","with"],["mlekom.","milk."],["Ob","At"],["osmih","eight"],["grem","I go"],["peš","on foot"],["v","to"],["mesto.","the city."],["Če","If"],["dežuje,","it rains,"],["vzamem","I take"],["dežnik.","an umbrella."]],
  },
  {
    id: "s1b", tier: "A1", step: 4, lvl: "A1+ · Everyday Errands", difficultyLabel: "Step 4 · A1+ Post & Pantry",
    t: "Na pošti in v pekarni", enTitle: "At the post office and bakery",
    words: [["Danes","Today"],["grem","I go"],["na","to"],["pošto","the post office"],["in","and"],["v","to"],["pekarno.","the bakery."],["Pošljem","I send"],["pisano","a colourful"],["razglednico","postcard"],["sestri.","to my sister."],["Kupim","I buy"],["svež","fresh"],["kruh","bread"],["ter","and"],["kozarec","a jar of"],["medu.","honey."]],
  },
  {
    id: "s2a", tier: "A2", step: 5, lvl: "A2 · Plans & Weather", difficultyLabel: "Step 5 · Early A2",
    t: "Načrti za nedeljo", enTitle: "Plans for Sunday",
    words: [["Jutri","Tomorrow"],["bo","will be"],["nedelja.","Sunday."],["Vreme","The weather"],["bo","will be"],["toplo","warm"],["in","and"],["sončno.","sunny."],["Zjutraj","In the morning"],["bomo","we will"],["zajtrkovali","have breakfast"],["na","on"],["vrtu.","the garden."],["Popoldne","In the afternoon"],["gremo","we are going"],["na","on"],["sprehod","a walk"],["ob","along"],["reki.","the river."]],
  },
  {
    id: "s2", tier: "A2", step: 6, lvl: "A2 · Past Narrative", difficultyLabel: "Step 6 · Core A2",
    t: "Izlet na Bled", enTitle: "A day trip to Bled",
    words: [["V","On"],["soboto","Saturday"],["smo","we (have)"],["se","(reflexive)"],["odpravili","set off"],["na","to"],["Bled.","Bled."],["Vreme","The weather"],["je","is"],["bilo","was"],["sončno","sunny"],["in","and"],["jezero","the lake"],["mirno.","calm."],["Izposodili","We rented"],["smo","(past aux.)"],["si","for ourselves"],["čoln.","a boat."]],
  },
  {
    id: "s2b", tier: "A2", step: 7, lvl: "A2+ · Practical Errands", difficultyLabel: "Step 7 · Upper A2",
    t: "V lekarni v centru", enTitle: "At the downtown pharmacy",
    words: [["Dober","Good"],["dan.","day."],["Že","Already"],["dva","two"],["dni","days"],["me","me"],["boli","hurts"],["grlo.","throat."],["Ali","(question)"],["imate","do you have"],["kaj","anything"],["brez","without"],["recepta?","prescription?"],["Popijte","Drink (imp.)"],["veliko","lots of"],["toplega","warm"],["čaja.","tea."]],
  },
  {
    id: "s3", tier: "B1", step: 8, lvl: "B1 · Descriptive Prose", difficultyLabel: "Step 8 · Early B1",
    t: "Na sobotni tržnici", enTitle: "At the Saturday market",
    words: [["Prodajalka","The seller"],["mi","to me"],["je","(aux.)"],["priporočila","recommended"],["sveže","fresh"],["jagode,","strawberries,"],["ker","because"],["so","they are"],["bile","were"],["posebej","especially"],["sladke.","sweet."],["Med","Honey"],["je","is"],["iz","from"],["bližnjih","nearby"],["hribov.","hills."]],
  },
  {
    id: "s3b", tier: "B1", step: 9, lvl: "B1 · Heritage Cuisine", difficultyLabel: "Step 9 · B1 Kitchen & Table",
    t: "Kosilo v domači gostilni", enTitle: "Lunch at a traditional inn",
    words: [["V","In"],["leseni","a wooden"],["gostilni","inn"],["smo","we"],["naročili","ordered"],["gobovo","mushroom"],["juho","soup"],["ter","and"],["idrijske","Idrija"],["žlikrofe.","dumplings."],["Za","For"],["sladico","dessert"],["pa","and"],["pehtranove","tarragon"],["štruklje.","rolled dumplings."]],
  },
  {
    id: "s4", tier: "B1", step: 10, lvl: "B1 · Connectors & Contrast", difficultyLabel: "Step 10 · Core B1",
    t: "Delo od doma", enTitle: "Working from home",
    words: [["Delo","Work"],["od","from"],["doma","home"],["omogoča","allows"],["večjo","greater"],["prilagodljivost,","flexibility,"],["vendar","however"],["zahteva","requires"],["dobro","good"],["organizacijo","organisation"],["in","and"],["jasne","clear"],["meje.","boundaries."]],
  },
  {
    id: "s4b", tier: "B1", step: 11, lvl: "B1+ · Alpine Culture", difficultyLabel: "Step 11 · Upper B1",
    t: "Planinska koča pod Triglavom", enTitle: "Mountain hut below Triglav",
    words: [["Preden","Before"],["smo","we"],["prispeli","arrived"],["do","at"],["koče,","the hut,"],["se","(refl.)"],["je","(aux.)"],["dvignila","rose"],["jutranja","morning"],["megla.","mist."],["Planinci","Mountaineers"],["se","each other"],["vedno","always"],["prijazno","kindly"],["pozdravijo.","greet."]],
  },
  {
    id: "s5", tier: "B2", step: 12, lvl: "B2 · Civic Argument", difficultyLabel: "Step 12 · Core B2",
    t: "Mesto in trajnost", enTitle: "The city and sustainability",
    words: [["Trajnostni","Sustainable"],["razvoj","development"],["mest","of cities"],["ni","is not"],["odvisen","dependent"],["zgolj","solely"],["od","on"],["tehnologije,","technology,"],["temveč","but rather"],["od","on"],["sodelovanja","cooperation"],["prebivalcev.","of residents."]],
  },
  {
    id: "s5b", tier: "B2", step: 13, lvl: "B2+ · Digital Society", difficultyLabel: "Step 13 · Upper B2",
    t: "Digitalni odklop ob koncu tedna", enTitle: "Weekend digital detox",
    words: [["Vse","More"],["pogosteje","and more often"],["se","one"],["opaža,","notices,"],["da","that"],["stalna","constant"],["dosegljivost","availability"],["izčrpava","exhausts"],["pozornost","attention"],["in","and"],["zmanjšuje","reduces"],["pristen","genuine"],["stik.","contact."]],
  },
  {
    id: "s6", tier: "C1", step: 14, lvl: "C1 · Cultural Analysis", difficultyLabel: "Step 14 · Advanced C1",
    t: "Plečnikova Ljubljana kot živi dialog", enTitle: "Plečnik’s Ljubljana as a living dialogue",
    words: [["Arhitekturna","Architectural"],["zasnova","conception"],["mesta","of the city"],["ne","not"],["deluje","acts"],["kot","as"],["tog","rigid"],["spomenik,","monument,"],["temveč","but rather"],["kot","as"],["zračen","airy"],["odrski","stage-like"],["prostor","space"],["srečevanj.","of encounters."]],
  },
  {
    id: "s6b", tier: "C1", step: 15, lvl: "C1+ · Alpine Ecology", difficultyLabel: "Step 15 · Upper C1",
    t: "Kranjska čebela in alpski travniki", enTitle: "The Carniolan bee and alpine meadows",
    words: [["Varovanje","Protection"],["biotske","of biological"],["raznovrstnosti","diversity"],["v","in"],["alpskem","the alpine"],["svetu","world"],["ne","not"],["ohranja","preserves"],["zgolj","solely"],["redkih","rare"],["cvetlic,","flowers,"],["temveč","but also"],["ravnovesje","balance"],["celotne","of the entire"],["pokrajine.","landscape."]],
  },
  {
    id: "s7", tier: "C2", step: 16, lvl: "C2 · Literary Essay", difficultyLabel: "Step 16 · Mastery C2",
    t: "Dvojina kot prostor bližine", enTitle: "The dual number as a space of closeness",
    words: [["Slovenska","Slovene"],["dvojina","dual"],["ni","is not"],["zgolj","merely"],["slovnična","grammatical"],["zanimivost,","curiosity,"],["temveč","but rather"],["nežen","a gentle"],["jezikovni","linguistic"],["prostor,","space,"],["v","in"],["katerem","which"],["ostajava","the two of us stay"],["midva.","together (dual)."]],
  },
  {
    id: "s7b", tier: "C2", step: 17, lvl: "C2+ · Cultural Essay", difficultyLabel: "Step 17 · C2 Rhetoric",
    t: "Praznik besede in tišina Krasa", enTitle: "Festival of words and the silence of the Karst",
    words: [["Med","Among"],["apnenčastimi","limestone"],["skalami","rocks"],["in","and"],["rdečo","red"],["prstjo","soil"],["se","(refl.)"],["burja","the bora wind"],["pogovarja","converses"],["s","with"],["pesniškim","poetic"],["spominom","memory"],["pokrajine.","of the landscape."]],
  },
];

export const READING_EXTENSIONS: Record<string, ReadingExtension> = {
  s0a: {
    text: "Živjo! Jaz sem Luka. Sem iz Ljubljane. Imam majhnega belega mačka. Njegovo ime je Bine. Zjutraj sem doma. Pijem topel čaj in berem kratko knjigo. Rad imam mirno jutro.",
    translation: "Hi! I am Luka. I am from Ljubljana. I have a small white cat. His name is Bine. In the morning I am at home. I drink warm tea and read a short book. I like a quiet morning.",
    focus: "Very short A1 sentences: biti (sem/je), imeti (imam), simple present & basic nouns",
    questions: [
      { q: "Od kod je Luka? (Where is Luka from?)", opts: ["Iz Ljubljane", "Iz Maribora", "Iz Pirana"], a: 0, why: "Luka pravi: Sem iz Ljubljane. (I am from Ljubljana.)" },
      { q: "Kakšen je njegov maček Bine? (What is his cat like?)", opts: ["Črn in velik", "Majhen in bel", "Rjav"], a: 1, why: "Besedilo pravi: Imam majhnega belega mačka." },
      { q: "Kaj Luka pije zjutraj? (What does Luka drink in the morning?)", opts: ["Mrzel sok", "Topel čaj", "Mleko"], a: 1, why: "Luka zjutraj pije topel čaj." },
    ],
  },
  s0b: {
    text: "Dober dan! Ali je ta miza prosta? Da, izvolite. Kaj želite? Eno kavo z mlekom in en svež rogljiček, prosim. Prijateljica Ana pije zeleni čaj. Kava je dobra, rogljiček pa je še topel. Račun, prosim. Skupaj je pet evrov. Hvala lepa in nasvidenje!",
    translation: "Good day! Is this table free? Yes, here you go. What would you like? One coffee with milk and one fresh croissant, please. My friend Ana drinks green tea. The coffee is good, and the croissant is still warm. The bill, please. Altogether it is five euros. Thank you very much and goodbye!",
    focus: "Polite A1 café requests, food & drink, numbers (eno/en/pet)",
    questions: [
      { q: "Kaj naroči govorec? (What does the speaker order?)", opts: ["Zeleni čaj", "Kavo z mlekom in rogljiček", "Samo vodo"], a: 1, why: "Naroči eno kavo z mlekom in en svež rogljiček." },
      { q: "Kaj pije prijateljica Ana?", opts: ["Kavo", "Zeleni čaj", "Kakav"], a: 1, why: "Prijateljica Ana pije zeleni čaj." },
      { q: "Koliko stane vse skupaj?", opts: ["Dva evra", "Pet evrov", "Deset evrov"], a: 1, why: "Natakar reče: Skupaj je pet evrov." },
    ],
  },
  s1: {
    text: "Vsako jutro vstanem ob sedmih. Najprej odprem okno in pripravim preprost zajtrk. Najraje pijem kavo z ovsenim mlekom. Ob tem poslušam radio. Ob osmih grem peš na avtobusno postajo. Če zunaj dežuje, vedno vzamem moder dežnik. Mesto je zjutraj še tiho in mirno.",
    translation: "Every morning I get up at seven. First I open the window and prepare a simple breakfast. I most like drinking coffee with oat milk. Meanwhile I listen to the radio. At eight I walk to the bus stop. If it rains outside, I always take a blue umbrella. The city is still quiet and peaceful in the morning.",
    focus: "Present tense routines, clock time (ob sedmih/osmih), simple če condition",
    questions: [
      { q: "Kaj oseba naredi najprej zjutraj?", opts: ["Gre na avtobus.", "Odpre okno in pripravi zajtrk.", "Bere časopis v službi."], a: 1, why: "Besedilo pravi: Najprej odprem okno in pripravim preprost zajtrk." },
      { q: "Kdaj gre od doma na postajo?", opts: ["Ob sedmih", "Ob osmih", "Ob devetih"], a: 1, why: "Ob osmih gre peš na avtobusno postajo." },
      { q: "Kaj vzame, če zunaj dežuje?", opts: ["Sončna očala", "Moder dežnik", "Knjigo"], a: 1, why: "Če zunaj dežuje, vedno vzame moder dežnik." },
    ],
  },
  s1b: {
    text: "Danes dopoldne imam več opravkov v mestu. Najprej grem na pošto, kjer pošljem pisano razglednico sestri na Dunaj in kupim štiri znamke. Nato zavijem v majhno pekarno ob reki. Tam kupim svež kruh ter kozarec domačega cvetličnega medu. Na koncu plačam s kartico in se peš vrnem domov.",
    translation: "This morning I have several errands in town. First I go to the post office, where I send a colourful postcard to my sister in Vienna and buy four stamps. Then I turn into a small bakery by the river. There I buy fresh bread and a jar of local blossom honey. Finally, I pay by card and walk back home.",
    focus: "A1+ errands vocabulary: motion with na/v + Accusative and feminine indirect recipient (sestri)",
    questions: [
      { q: "Kaj pošlje na pošti?", opts: ["Velik paket knjig", "Pisano razglednico sestri", "Denar v banko"], a: 1, why: "Pošlje pisano razglednico sestri na Dunaj in kupi štiri znamke." },
      { q: "Kaj kupi v majhni pekarni ob reki?", opts: ["Svež kruh in kozarec medu", "Sadje in sir", "Kavo in rogljiček"], a: 0, why: "V pekarni kupi svež kruh ter kozarec domačega cvetličnega medu." },
      { q: "Kako se na koncu vrne domov?", opts: ["Z vlakom", "Z avtobusom", "Peš"], a: 2, why: "Zadnji stavek pravi: se peš vrnem domov." },
    ],
  },
  s2a: {
    text: "Jutri bo nedelja in končno bomo imeli prost dan. Vremenska napoved obljublja toplo sonce brez vetra. Zjutraj bomo počasi zajtrkovali na vrtu. Nato bomo obiskali babico, ker praznuje rojstni dan. Popoldne gremo vsi skupaj na dolg sprehod ob reki in na sladoled.",
    translation: "Tomorrow will be Sunday and we will finally have a free day. The weather forecast promises warm sunshine without wind. In the morning we will slowly have breakfast in the garden. Then we will visit Grandma because she is celebrating her birthday. In the afternoon we are all going together for a long walk along the river and for ice cream.",
    focus: "Early A2 future tense (bo/bomo + -l participle), weather & cause (ker)",
    questions: [
      { q: "Kakšno vreme obljublja napoved za nedeljo?", opts: ["Deževno in hladno", "Toplo sonce brez vetra", "Sneženje"], a: 1, why: "Napoved obljublja toplo sonce brez vetra." },
      { q: "Zakaj bodo obiskali babico?", opts: ["Ker praznuje rojstni dan.", "Ker potrebuje zdravilo.", "Ker kuha kosilo v mestu."], a: 0, why: "Obiskali jo bodo, ker praznuje rojstni dan." },
      { q: "Kam gredo popoldne?", opts: ["V kino", "Na sprehod ob reki in na sladoled", "V trgovino"], a: 1, why: "Popoldne gredo na dolg sprehod ob reki in na sladoled." },
    ],
  },
  s2: {
    text: "V soboto smo se z vlakom odpravili na Bled. Ko smo prispeli, smo se najprej sprehodili ob jezeru. Vreme je bilo sončno, zato smo si izposodili čoln in odveslali do otoka. Tam smo si ogledali cerkev in pozvonili na zvon želja. Popoldne smo pojedli kosilo v majhni gostilni. Domov smo se vrnili utrujeni, a zelo zadovoljni.",
    translation: "On Saturday we set off by train to Bled. When we arrived, we first walked along the lake. The weather was sunny, so we rented a boat and rowed to the island. There we visited the church and rang the wishing bell. In the afternoon we ate lunch in a small inn. We returned home tired, yet very happy.",
    focus: "Past tense sequencing (najprej, zato, popoldne) and travel vocabulary",
    questions: [
      { q: "Kako so prišli na Bled?", opts: ["Z avtom", "Z vlakom", "Z avtobusom"], a: 1, why: "Odpravili so se z vlakom." },
      { q: "Zakaj so si izposodili čoln?", opts: ["Ker je bilo vreme sončno.", "Ker je bila gostilna zaprta.", "Ker so zamudili vlak."], a: 0, why: "Besedilo povezuje sončno vreme z odločitvijo za čoln." },
      { q: "Kako so se počutili ob vrnitvi domov?", opts: ["Razočarani", "Utrujeni, a zelo zadovoljni", "Zaskrbljeni"], a: 1, why: "Zadnji stavek pravi: vrnili smo se utrujeni, a zelo zadovoljni." },
    ],
  },
  s2b: {
    text: "Dober dan, gospa. Že dva dni me močno boli grlo in malo kašljam, nimam pa vročine. Ali imate kakšen sirup ali pastile brez recepta? Farmacevtka mi priporoči zeliščne pastile in reče: Vzemite eno pastilo vsake štiri ure ter popijte veliko toplega čaja z medom. Če ne bo bolje do torka, obiščite zdravnika.",
    translation: "Good day, madam. For two days now my throat has hurt badly and I have been coughing a little, though I have no fever. Do you have any syrup or lozenges without a prescription? The pharmacist recommends herbal lozenges and says: Take one lozenge every four hours and drink plenty of warm tea with honey. If it isn’t better by Tuesday, visit a doctor.",
    focus: "Modals, polite requests, genitive with brez/veliko, and practical advice",
    questions: [
      { q: "Katere težave ima kupec v lekarni?", opts: ["Boli ga noga.", "Boli ga grlo in malo kašlja.", "Ima visoko vročino."], a: 1, why: "Pravi, da ga boli grlo in malo kašlja, vročine pa nima." },
      { q: "Kaj priporoči farmacevtka?", opts: ["Hladno vodo", "Zeliščne pastile in topel čaj z medom", "Samo počitek brez zdravila"], a: 1, why: "Priporoči zeliščne pastile ter veliko toplega čaja z medom." },
      { q: "Kdaj naj obišče zdravnika?", opts: ["Takoj danes", "Če ne bo bolje do torka", "Čez en mesec"], a: 1, why: "Farmacevtka svetuje obisk zdravnika, če do torka ne bo bolje." },
    ],
  },
  s3: {
    text: "Na sobotni tržnici je bilo živahno. Med stojnicami so se sprehajali domačini in obiskovalci. Prodajalka mi je priporočila sveže jagode, ker so bile tisti dan posebej sladke. Kupil sem še sir, kruh in šopek rož. Pri sosednji stojnici so prodajali med iz bližnjih hribov. Preden sem odšel, sem se ustavil še pri prijatelju, ki prodaja sezonsko zelenjavo.",
    translation: "At the Saturday market it was lively. Locals and visitors strolled among the stalls. The vendor recommended fresh strawberries to me because they were especially sweet that day. I also bought cheese, bread, and a bouquet of flowers. At the next stall they were selling honey from nearby hills. Before leaving, I stopped by a friend who sells seasonal vegetables.",
    focus: "Relative clauses (ki), genitive of origin (iz + gen.), and market vocabulary",
    questions: [
      { q: "Kaj je prodajalka priporočila?", opts: ["Domači sir", "Sveže jagode", "Zelenjavno juho"], a: 1, why: "Priporočila je sveže jagode." },
      { q: "Od kod je bil med?", opts: ["Iz bližnjih hribov", "Iz tujine", "Iz mestne trgovine"], a: 0, why: "Besedilo omenja med iz bližnjih hribov." },
      { q: "Kaj prodaja prijatelj ob koncu obiska?", opts: ["Cvetje", "Sezonsko zelenjavo", "Sveže pečen kruh"], a: 1, why: "Zadnji stavek pove, da prijatelj prodaja sezonsko zelenjavo." },
    ],
  },
  s3b: {
    text: "Po dolgem dopoldanskem sprehodu po Škofji Loki smo poiskali prijetno leseno gostilno ob reki. Natakar nam je najprej postregel vročo gobovo juho z ajdovimi žganci, nato pa še domače idrijske žlikrofe z nežno gobovo omako. Ker smo imeli še malo prostora za sladico, smo si razdelili tople pehtranove štruklje ter kozarec domačega jabolčnega soka.",
    translation: "After a long morning walk around Škofja Loka we looked for a pleasant wooden inn by the river. The waiter first served us hot mushroom soup with buckwheat žganci, and then homemade Idrija žlikrofi with a delicate mushroom sauce. Since we still had a little room for dessert, we shared warm tarragon štruklji and a glass of homemade apple juice.",
    focus: "B1 culinary vocabulary, Instrumental pairings (z ajdovimi žganci), and past narrative sequencing",
    questions: [
      { q: "Kje je stala lesena gostilna?", opts: ["Visoko na gori", "Ob reki v Škofji Loki", "V centru Maribora"], a: 1, why: "Obiskovalci so po sprehodu po Škofji Loki poiskali leseno gostilno ob reki." },
      { q: "S čim je natakar najprej postregel?", opts: ["S sladoledom in kavo", "Z vročo gobovo juho in ajdovimi žganci", "S sirovo pico"], a: 1, why: "Najprej je postregel vročo gobovo juho z ajdovimi žganci." },
      { q: "Katero sladico so si na koncu razdelili?", opts: ["Jabolčni zavitek", "Tople pehtranove štruklje", "Čokoladno torto"], a: 1, why: "Za sladico so si razdelili tople pehtranove štruklje." },
    ],
  },
  s4: {
    text: "Delo od doma omogoča večjo prilagodljivost, vendar zahteva dobro organizacijo. Maja si vsak dan pripravi seznam nalog in določi čas za odmore. Ker nima poti v pisarno, lahko jutro začne bolj mirno. Kljub temu ji včasih manjka osebni stik s sodelavci. Zato se ekipa ob sredah sestane v živo, ob petkih pa skupaj pregleda opravljeno delo in načrte za naslednji teden.",
    translation: "Working from home allows greater flexibility, however it requires good organisation. Every day Maja prepares a task list and schedules breaks. Because she has no commute to the office, she can start the morning more calmly. Nevertheless, she sometimes misses face-to-face contact with colleagues. Therefore, the team meets in person on Wednesdays, and on Fridays reviews completed work and next week’s plans together.",
    focus: "Contrast & consequence connectors (vendar, ker, kljub temu, zato)",
    questions: [
      { q: "Kaj Maja naredi vsak dan?", opts: ["Pripravi seznam nalog.", "Dela samo ob petkih.", "Vedno gre v pisarno."], a: 0, why: "Vsak dan si pripravi seznam nalog in določi odmore." },
      { q: "Zakaj se ekipa ob sredah sestane v živo?", opts: ["Da bi imeli več spletnih sestankov.", "Ker Maji včasih manjka osebni stik.", "Ker takrat ne delajo."], a: 1, why: "Sestanek v živo pomaga ohranjati osebni stik." },
      { q: "Kaj ekipa naredi ob petkih?", opts: ["Gre na izlet", "Pregleda opravljeno delo in načrte", "Vzame prost dan"], a: 1, why: "Ob petkih skupaj pregleda opravljeno delo in načrte za naslednji teden." },
    ],
  },
  s4b: {
    text: "Preden smo prispeli do planinske koče pod Triglavom, se je nad dolino dvignila gosta jutranja megla. Kmalu pa so sončni žarki osvetlili kamnite vrhove. V koči so nas pričakali z dišečim zeliščnim čajem in toplo joto. V gorah velja lepo pravilo: planinci se vedno prijazno pozdravijo, zato da se nihče ne počuti osamljenega na poti.",
    translation: "Before we reached the mountain hut below Triglav, dense morning mist had risen above the valley. Soon, however, sunbeams lit up the rocky peaks. In the hut they welcomed us with fragrant herbal tea and warm jota stew. A lovely rule applies in the mountains: hikers always greet each other warmly so that nobody feels alone on the trail.",
    focus: "Temporal (preden) & purpose (zato da) clauses, alpine culture",
    questions: [
      { q: "Kaj se je zgodilo pred prihodom v kočo?", opts: ["Začelo je snežiti.", "Nad dolino se je dvignila jutranja megla.", "Zaprl se je dostop do poti."], a: 1, why: "Pred prihodom do koče se je nad dolino dvignila gosta jutranja megla." },
      { q: "S čim so jih pričakali v planinski koči?", opts: ["S hladno limonado", "Z zeliščnim čajem in toplo joto", "Z morsko hrano"], a: 1, why: "Pričakali so jih z dišečim zeliščnim čajem in toplo joto." },
      { q: "Zakaj se planinci na poti vedno pozdravijo?", opts: ["Da bi tekmovali v hitrosti", "Da se nihče ne počuti osamljenega", "Ker to zahteva vstopnica"], a: 1, why: "Pozdravijo se zato, da se nihče ne počuti osamljenega na poti." },
    ],
  },
  s5: {
    text: "Trajnostni razvoj mest ni odvisen zgolj od novih tehnologij, temveč tudi od sodelovanja prebivalcev. Občina lahko uredi varne kolesarske poti in izboljša javni prevoz, vendar spremembe zaživijo šele, ko jih ljudje sprejmejo kot del vsakdanjega življenja. V nekaterih soseskah so zato ustanovili skupnostne vrtove, knjižnice reči in lokalne pobude za manj odpadkov. Takšni projekti ne rešujejo vseh okoljskih izzivov, lahko pa krepijo zaupanje in občutek skupne odgovornosti.",
    translation: "Sustainable urban development does not depend solely on new technologies, but also on residents’ cooperation. A municipality can arrange safe cycling paths and improve public transport, yet changes only come alive when people adopt them as part of daily life. That is why some neighbourhoods established community gardens, libraries of things, and zero-waste initiatives. Such projects do not solve every environmental challenge, but they can strengthen trust and shared responsibility.",
    focus: "Correlative contrast (ni odvisen zgolj od … temveč tudi) & civic argument",
    questions: [
      { q: "Kaj je poleg tehnologije pomembno za trajnostni razvoj?", opts: ["Sodelovanje prebivalcev", "Več parkirišč", "Manj javnih površin"], a: 0, why: "Besedilo poudari tudi sodelovanje prebivalcev." },
      { q: "Kdaj občinske spremembe zares zaživijo?", opts: ["Ko jih ljudje sprejmejo v vsakdanjem življenju.", "Takoj ob objavi načrta.", "Ko se poveča avtomobilski promet."], a: 0, why: "Spremembe zaživijo šele, ko jih ljudje sprejmejo kot del vsakdanjega življenja." },
      { q: "Kaj lahko lokalni projekti še okrepijo?", opts: ["Prometne zastoje", "Zaupanje in skupno odgovornost", "Porabo energije"], a: 1, why: "Zaključek izpostavi zaupanje in občutek skupne odgovornosti." },
    ],
  },
  s5b: {
    text: "Vse pogosteje se opaža, da stalna digitalna dosegljivost ne izčrpava zgolj naše pozornosti, temveč postopoma briše mejo med delom in počitkom. Prav zato si vedno več ljudi ob koncih tedna zavestno privošči digitalni odklop. Čeprav sprva nastopi rahel nemir zaradi tišine brez obvestil, se po nekaj urah vrneta globlja zbranost ter pristen stik z ljudmi v neposredni bližini.",
    translation: "It is increasingly observed that constant digital availability does not only exhaust our attention, but gradually blurs the boundary between work and rest. Precisely for that reason, more and more people consciously treat themselves to a weekend digital detox. Although mild restlessness initially sets in from the silence without notifications, after a few hours deeper concentration and genuine contact with people nearby return.",
    focus: "Impersonal reflexive (se opaža), concessive (čeprav), and dual verb agreement",
    questions: [
      { q: "Kaj po besedilu povzroča stalna digitalna dosegljivost?", opts: ["Več prostega časa", "Izčrpava pozornost in briše mejo med delom in počitkom.", "Krepi spanec."], a: 1, why: "Opaža se, da izčrpava pozornost in briše mejo med delom in počitkom." },
      { q: "Kaj se pogosto pojavi na začetku digitalnega odklopa?", opts: ["Rahel nemir zaradi tišine brez obvestil.", "Dolgčas v pisarni.", "Takojšnja zaspanost."], a: 0, why: "Besedilo omenja rahel nemir zaradi tišine brez obvestil." },
      { q: "Kaj se povrne po nekaj urah brez zaslonov?", opts: ["Več delovnih sporočil", "Globlja zbranost in pristen stik z ljudmi", "Hitrejša internetna povezava"], a: 1, why: "Po nekaj urah se vrneta globlja zbranost ter pristen stik." },
    ],
  },
  s6: {
    text: "Arhitekturna zasnova Plečnikove Ljubljane ne deluje kot tog spomenik preteklosti, temveč kot zračen odrski prostor vsakdanjih srečevanj. Mojster ni preuredil zgolj posameznih stavb, marveč je obrežja Ljubljanice, trge in mostove povezal v enotno mestno sprehajališče. Zaradi prepleta klasičnih motivov, domačega kamna in človeškega merila ostaja njegovo delo hkrati slovesno in presenetljivo intimno.",
    translation: "The architectural design of Plečnik’s Ljubljana does not function as a rigid monument to the past, but rather as an airy stage-like space for everyday encounters. The master did not redesign merely individual buildings, rather he linked the banks of the Ljubljanica, squares, and bridges into a unified urban promenade. Because of the interplay of classical motifs, local stone, and human scale, his work remains simultaneously solemn and surprisingly intimate.",
    focus: "C1 nominal style, elevated conjunctions (marveč), and cultural critique",
    questions: [
      { q: "Kako avtor primerja Plečnikovo zasnovo mesta?", opts: ["Kot zaprt muzej", "Kot zračen odrski prostor vsakdanjih srečevanj", "Kot industrijsko cono"], a: 1, why: "Prvi stavek jo opiše kot zračen odrski prostor vsakdanjih srečevanj." },
      { q: "Kaj je Plečnik povezal v enotno sprehajališče?", opts: ["Samo železniške postaje", "Obrežja Ljubljanice, trge in mostove", "Gorske ceste"], a: 1, why: "Povezal je obrežja Ljubljanice, trge in mostove." },
      { q: "Katero navidezno nasprotje zaznamuje njegovo delo?", opts: ["Je hkrati slovesno in presenetljivo intimno.", "Je hkrati staro in povsem neuporabno.", "Je poceni in začasno."], a: 0, why: "Zaključek izpostavi združitev slovesnega značaja in človeškega, intimnega merila." },
    ],
  },
  s6b: {
    text: "Varovanje biotske raznovrstnosti v alpskem svetu ne ohranja zgolj redkih gorskih cvetlic, temveč krhko ravnovesje celotne pokrajine. Kranjska čebela, ki jo slovenski čebelarji skrbno negujejo že stoletja, opravi neprecenljivo opraševalno delo od sadovnjakov v dolini do visokih planin. Ko podpremo trajnostno kmetijstvo in ohranjamo pisane travnike brez nepotrebnih posegov, varujemo hkrati čistost voda ter rodovitnost prihodnjih let.",
    translation: "Protecting biodiversity in the alpine world does not preserve merely rare mountain flowers, but rather the fragile balance of the entire landscape. The Carniolan honeybee, carefully tended by Slovene beekeepers for centuries, performs invaluable pollination work from valley orchards up to high alpine pastures. When we support sustainable agriculture and preserve colourful meadows without unnecessary interventions, we safeguard both clean waters and the fertility of future years.",
    focus: "C1 environmental prose, non-finite/relative clauses (ki jo ...), and 'ne zgolj ... temveč' framing",
    questions: [
      { q: "Kaj poleg redkih cvetlic ohranja varovanje biotske raznovrstnosti?", opts: ["Večji cestni promet", "Ravnovesje celotne pokrajine", "Zgolj mestne parke"], a: 1, why: "Varovanje ohranja krhko ravnovesje celotne pokrajine." },
      { q: "Kje vse opravlja kranjska čebela svoje opraševalno delo?", opts: ["Od sadovnjakov v dolini do visokih planin", "Samo v zimskem času", "Izključno ob morju"], a: 0, why: "Oprašuje od sadovnjakov v dolini do visokih planin." },
      { q: "Kaj poleg travnikov varujemo s podporo trajnostnemu kmetijstvu?", opts: ["Čistost voda in rodovitnost prihodnjih let", "Hrupnejšo industrijo", "Višje cene vstopnic"], a: 0, why: "Varujemo hkrati čistost voda ter rodovitnost prihodnjih let." },
    ],
  },
  s7: {
    text: "Slovenska dvojina za govorca ni zgolj eksotična slovnična kategorija, temveč tih, skoraj neopazen okvir za doživljanje bližine. Kadar rečemo 'sva šla' ali 'najina pot', jezik še pred kakršno koli čustveno izpovedjo že vzpostavi skupni prostor dveh oseb. Morda prav v tej varčni natančnosti leži skrivnost njene trdoživosti: v svetu, ki neprestano posplošuje v množino, dvojina še vedno varuje edinstvenost srečanja v dvoje.",
    translation: "To its speakers, the Slovene dual is not merely an exotic grammatical category, but a quiet, almost imperceptible framework for experiencing closeness. Whenever we say 'the two of us went' or 'our (two) path', the language already establishes a shared space for two people before any emotional confession. Perhaps the secret of its resilience lies precisely in that sparing precision: in a world that constantly generalises into the plural, the dual still protects the uniqueness of an encounter for two.",
    focus: "C2 literary essay register, abstract syntax, and metaphorical nuance",
    questions: [
      { q: "Kaj dvojina po mnenju eseja vzpostavi še pred čustveno izpovedjo?", opts: ["Uradno razdaljo", "Skupni prostor dveh oseb", "Dolgočasno pravilo"], a: 1, why: "Jezik že pred izpovedjo vzpostavi skupni prostor dveh oseb." },
      { q: "V čem naj bi se skrivala trdoživost slovenske dvojine?", opts: ["V njeni varčni natančnosti in varovanju bližine v dvoje.", "V zakonodaji srednjega veka.", "V množični uporabi tujk."], a: 0, why: "Avtor povezuje trdoživost z njeno varčno natančnostjo in varovanjem edinstvenosti srečanja." },
      { q: "Kakšen je ton zaključka besedila?", opts: ["Tehnično-birokratski", "Refleksiven in poetičen", "Sarkastičen"], a: 1, why: "Esej uporablja poetične podobe ('tih okvir', 'varuje edinstvenost srečanja') v refleksivnem tonu." },
    ],
  },
  s7b: {
    text: "Na Krasu, kjer med apnenčastimi skalami in rdečo prstjo neprestano piha trmasta burja, se tišina nikoli ne zdi prazna. Pesniki od Srečka Kosovela naprej v tej ostri pokrajini niso slišali zgolj vetra, temveč odmev človeške krhkosti in vztrajnosti. Kadar se ob zori nad borovci dvigne tenka meglica, se zazdi, kot da se beseda sama še enkrat uči skromnosti pred naravo.",
    translation: "On the Karst, where between limestone rocks and red soil the stubborn bora wind blows unceasingly, silence never feels empty. From Srečko Kosovel onward, poets in this austere landscape have heard not merely wind, but an echo of human fragility and resilience. Whenever a thin mist rises above the pines at dawn, it seems as though the word itself learns modesty anew before nature.",
    focus: "C2 poetic prose, sensory metaphor, and nuanced comparative 'kot da'",
    questions: [
      { q: "Zakaj se tišina na Krasu po besedilu nikoli ne zdi prazna?", opts: ["Zaradi gostega mestnega prometa", "Ker med skalami in prstjo odmevata burja ter spomin pokrajine", "Zaradi velikih industrijskih dvoran"], a: 1, why: "Pesniki v ostri pokrajini slišijo odmev človeške krhkosti in vztrajnosti." },
      { q: "Katera prispodoba zapre besedilo ob zori?", opts: ["Da se beseda sama uči skromnosti pred naravo.", "Da je vreme vedno deževno.", "Da borovci rastejo v mestu."], a: 0, why: "Zadnji stavek pravi, da se zazdi, kot da se beseda sama še enkrat uči skromnosti pred naravo." },
      { q: "Kateri pesnik je v besedilu izrecno omenjen kot glasnik Krasa?", opts: ["Primož Trubar", "Srečko Kosovel", "Ivan Cankar"], a: 1, why: "Omenjeni so pesniki od Srečka Kosovela naprej." },
    ],
  },
};

export const GENDER_LABELS: Record<string, string> = { m: "masculine", f: "feminine", n: "neuter" };

export const GLOSSARY: Record<string, { title: string; q: string; desc: string; example: string }> = {
  "accusative": { title: "Accusative Case", q: "Koga? Kaj?", desc: "Used for direct objects and motion destinations.", example: "Eno kavo, prosim." },
  "genitive": { title: "Genitive Case", q: "Koga? Česa?", desc: "Indicates possession, amounts, and negation.", example: "Kava brez sladkorja." },
  "locative": { title: "Locative Case", q: "O kom? O čem?", desc: "Used after prepositions for static location, such as 'v' meaning “in”. With motion into a place, 'v' takes the accusative instead.", example: "Sedim v kavarni." },
  "instrumental": { title: "Instrumental Case", q: "S kom? S čim?", desc: "Indicates accompaniment with 'z' or 's'.", example: "Kava z mlekom." },
  "dual": { title: "Dual Number", q: "Exactly 2 items", desc: "Dedicated grammatical number for pairs.", example: "Dve kavi." },
  "gender": { title: "Grammatical Gender", q: "Masculine, Feminine, Neuter", desc: "Dictates adjective agreement.", example: "Dober čaj, dobra kava." },
  "aspect": { title: "Verb Aspect", q: "Nedovršni / dovršni vid", desc: "Slovene verbs distinguish an action in progress or repeated from an action viewed as completed. Aspect often changes the verb stem or prefix.", example: "Piti kavo. → Spiti kavo." },
  "nominative": { title: "Nominative Case", q: "Kdo? Kaj?", desc: "The basic dictionary form, commonly used for the subject of a sentence and for naming things.", example: "Miza je velika. — The table is big." },
  "dative": { title: "Dative Case", q: "Komu? Čemu?", desc: "Often marks the recipient or person/thing affected by an action.", example: "Dam knjigo prijatelju. — I give a book to a friend." },
  "plural": { title: "Plural Number", q: "Three or more", desc: "Slovene has singular, dual and plural. Plural is generally used for three or more referents.", example: "ena knjiga · dve knjigi · tri knjige" },
  "singular": { title: "Singular Number", q: "Ena oseba ali stvar", desc: "The singular form refers to one person, animal or thing.", example: "ena miza · en stol · eno okno" },
  "adjective": { title: "Adjectives", q: "Kakšen? Kakšna? Kakšno?", desc: "Adjectives describe nouns and agree with them in gender, number and case.", example: "dober čaj · dobra kava · dobro mleko" },
  "verb": { title: "Verbs", q: "Glagoli", desc: "Verbs express actions, events or states. Slovene verbs are conjugated for person and number, and have aspect.", example: "Jaz govorim slovensko. — I speak Slovene." },
  "pronoun": { title: "Pronouns", q: "Zaimek", desc: "Pronouns stand in for nouns or refer to participants. Slovene pronouns change form according to case, number and sometimes gender.", example: "Jaz sem tukaj. Ona je doma." },
  "preposition": { title: "Prepositions", q: "Predlogi", desc: "Prepositions express relationships such as place, direction, source or accompaniment and govern particular cases.", example: "v mestu · iz mesta · s prijateljem" },
  "word-order": { title: "Word Order", q: "Besedni red", desc: "Slovene word order is relatively flexible because case endings mark grammatical roles; information structure and clitic placement still matter.", example: "Danes grem v šolo. — Today I am going to school." },
  "conjugation": { title: "Conjugation", q: "Spreganje glagolov", desc: "A verb changes its form to agree with the subject in person and number.", example: "jaz sem · ti si · on/ona je · midva sva" },
  "declension": { title: "Declension", q: "Sklanjanje", desc: "Nouns, adjectives, pronouns and numerals change endings according to case, number and gender.", example: "miza · mize · mizi · mizo" },
  "clitic": { title: "Clitics", q: "Naslonke", desc: "Short unstressed words, including many pronoun and auxiliary forms, occupy a specific position in the clause, often the second position.", example: "Včeraj sem ga videl. — I saw him yesterday." },
  "conditional": { title: "Conditional Mood", q: "Pogojnik", desc: "The conditional expresses hypothetical, desired or polite situations and uses bi with the appropriate participle.", example: "Rad bi kavo. — I would like a coffee." },
  "imperative": { title: "Imperative", q: "Velelnik", desc: "The imperative is used for commands, requests and instructions.", example: "Pridi! · Pridita! · Pridite!" },
  "participle": { title: "Participles", q: "Deležniki", desc: "Participial forms are used in compound tenses and other constructions; their endings can agree in gender and number.", example: "Sem prišel. · Sem prišla." },
  "pronunciation": { title: "Pronunciation", q: "Izgovorjava", desc: "Slovene spelling is largely phonemic, but stress and vowel length/quality are important and are not fully shown by ordinary spelling.", example: "č · š · ž" },
  "dual-agreement": { title: "Dual Agreement", q: "Skladanje v dvojini", desc: "When referring to exactly two, the noun, adjective, pronoun and verb forms must agree in the dual.", example: "Midva sva dobra prijatelja." },
  "academic": { title: "Academic Slovene", q: "Akademski jezik", desc: "Formal language used in research, lectures and academic writing. It favours precise terminology, explicit logical relationships and carefully structured argument.", example: "Raziskava obravnava vpliv podnebnih sprememb." },
  "biti": { title: "The Verb BITI (to be)", q: "Sem · si · je · sva · sta · smo · ste · so", desc: "Biti is a highly frequent irregular verb. Its present forms agree with person and number, including the dual.", example: "Jaz sem · ti si · midva sva · mi smo." },
  "business": { title: "Business Vocabulary", q: "Poslovno izrazje", desc: "Language used in professional settings, meetings, correspondence and negotiations. Choose register and politeness to fit the relationship.", example: "Prosim, pošljite mi ponudbo." },
  "capstone": { title: "Capstone Task", q: "Zaključna naloga", desc: "An integrated task that asks you to combine vocabulary, grammar and communication strategies from a wider unit.", example: "Predstavite svoje stališče in ga utemeljite." },
  "cases": { title: "The Six Slovene Cases", q: "Imenovalnik · rodilnik · dajalnik · tožilnik · mestnik · orodnik", desc: "Slovene nouns, adjectives and pronouns change form across six cases. The case signals grammatical roles and relationships in a sentence.", example: "miza · mize · mizi · mizo · pri mizi · z mizo" },
  "comparative": { title: "Comparatives & Superlatives", q: "Stopnjevanje pridevnikov", desc: "Adjectives form comparatives with -ši/-ji or bolj (boljši, večji) and superlatives with naj- (najboljši, najcenejši). Always match noun gender and case.", example: "Ta pulover je cenejši, modri pa je najbolj udoben." },
  "connectors": { title: "Discourse Connectors", q: "Povezovalci", desc: "Words and phrases that connect clauses and organize ideas, such as contrast, cause, consequence and addition.", example: "Vendar je deževalo, zato smo ostali doma." },
  "culture": { title: "Culture & Pragmatics", q: "Kultura in pragmatika", desc: "Communication also depends on social conventions, context, politeness and shared cultural knowledge.", example: "Dober tek! — Enjoy your meal!" },
  "dialects": { title: "Slovene Dialects", q: "Narečja", desc: "Slovene has a rich dialect landscape. Regional speech can differ in pronunciation, vocabulary and grammar; standard Slovene is used in formal public contexts.", example: "Standardna slovenščina · narečni govor" },
  "discourse": { title: "Discourse & Cohesion", q: "Besedilo in povezanost", desc: "Discourse features help a speaker or writer build a coherent longer text, maintain reference and guide the listener through an argument.", example: "Najprej … poleg tega … na koncu …" },
  "future": { title: "Future Tense", q: "Prihodnjik", desc: "Built with the future auxiliary (bom, boš, bo, bova, bomo …) plus the gender- and number-agreeing -l participle. Auxiliary clitics sit in Slot #2.", example: "Jutri bom potoval. · Midva bova ostala dva dni." },
  "idioms": { title: "Idioms", q: "Frazemi", desc: "Fixed expressions whose meaning is not always predictable from the individual words. Learn them as complete phrases and note their register.", example: "Imeti polne roke dela. — To be very busy." },
  "locative-time": { title: "Locative for Time Expressions", q: "Mestnik v časovnih izrazih", desc: "The locative appears in some time expressions, often after prepositions such as v and ob. The exact construction depends on the phrase.", example: "V januarju je mrzlo. · Sestanek je ob osmih." },
  "narrative": { title: "Past Narration & Sequencing", q: "Pripovedovanje v pretekliku", desc: "Combines temporal clauses (ko, medtem ko), discourse markers (sprva, nenadoma, na koncu), and consistent past participle agreement.", example: "Ko smo hodili po poti, se je nenadoma stemnilo." },
  "participles": { title: "Participles", q: "Deležniki", desc: "Participles are verb-derived forms used in compound tenses and adjectival constructions. Some forms agree in gender and number.", example: "Prišel sem. · Prišla sem. · Prišli smo." },
  "past": { title: "Past Tense", q: "Preteklik", desc: "Formed with present-tense biti (sem, si, je …) plus the -l participle matching gender and number. Reflexive 'se' stands before 'je'.", example: "Včeraj sem prebral knjigo. · Ona je prišla domov." },
  "register": { title: "Language Register", q: "Jezikovna zvrst", desc: "Register is the level or style of language chosen for a situation, from informal conversation to formal or professional communication.", example: "Živjo! (informal) · Spoštovani! (formal)" },
  "reported": { title: "Reported Speech", q: "Odvisni govor", desc: "Reported speech conveys what someone said without quoting their exact words. Pronouns, time expressions and verb forms may shift with context.", example: "Rekel je, da pride jutri. — He said he would come tomorrow." },
  "requests": { title: "Polite Requests & Service", q: "Vljudne prošnje", desc: "Softens direct asks using conditional 'bi lahko', clarifying checks ('Ali prav razumem…?'), and constructive service phrasing.", example: "Bi mi lahko pomagali z računom, prosim?" },
  "rhetoric": { title: "Rhetorical Techniques", q: "Retorična sredstva", desc: "Rhetorical techniques shape how an argument is presented and received, for example through emphasis, contrast, repetition and carefully chosen examples.", example: "Po eni strani … po drugi strani …" },
  "tenses": { title: "Verb Tenses", q: "Časi", desc: "Slovene uses present, past and future time reference. The past and future are commonly formed with auxiliary verbs and participial or infinitive forms.", example: "Delam. · Delal sem. · Delal bom." },
  "verbs": { title: "Verb Forms", q: "Glagoli", desc: "Slovene verbs change for person and number and are characterized by aspect. Learn the infinitive together with common present and past forms.", example: "delati · delam · delal sem" }
};

export const WOTD_BANK = [
  { sl: "domotožje", en: "homesickness / longing for home", p: "do-mo-TOZH-yeh", pos: "Noun (n.)", cat: "Slovene Culture",
    x: "Ko potujem v tujino, me včasih zgrabi domotožje po slovenskih gorah.",
    xe: "When I travel abroad, I sometimes feel homesick for the Slovene mountains.",
    note: "A compound of 'dom' (home) + 'tožiti' (to long for)." },
  { sl: "privoščiti si", en: "to treat oneself / to afford a pleasure", p: "pree-VOSH-chee-tee see", pos: "Reflexive Verb", cat: "Everyday Slovene",
    x: "Po napornem tednu si rad privoščim kos kremne rezine na Bledu.",
    xe: "After a busy week, I like to treat myself to a slice of Bled cream cake.",
    note: "Expresses guilt-free enjoyment; requires dative reflexive 'si'." },
  { sl: "Vaja dela mojstra.", en: "Practice makes perfect (lit. makes the master).", p: "VAH-ya DEH-la MOY-stra", pos: "Proverb", cat: "Slovene Proverb",
    x: "Ne obupaj pri sklanjanju — vaja dela mojstra!",
    xe: "Don't give up on declensions — practice makes perfect!",
    note: "Note the animate accusative 'mojstra' after 'dela'." },
  { sl: "dvojina", en: "the grammatical dual (exact pair of two)", p: "dvo-YEE-na", pos: "Noun (f.)", cat: "Signature Grammar",
    x: "Midva sva šla na kavo ob Ljubljanici.",
    xe: "The two of us went for coffee along the Ljubljanica.",
    note: "One of Europe's rarest living grammar features—used for every pair!" },
  { sl: "obraz", en: "face (FALSE FRIEND: not 'picture')", p: "ob-RAHZ", pos: "Noun (m.)", cat: "False Friend",
    x: "Ko se je nasmejala, se ji je razjasnil ves obraz.",
    xe: "When she smiled, her whole face lit up.",
    note: "In Croatian/Serbian 'obraz' can relate to cheek/honor; in Russian it means image. A painting/picture in Slovene is 'slika'." },
  { sl: "imeti mačka", en: "to have a hangover (lit. to have a cat)", p: "ee-MEH-tee MACH-ka", pos: "Idiom", cat: "Everyday Idiom",
    x: "Po včerajšnji zabavi imam danes hudega mačka.",
    xe: "After yesterday's party, I have a terrible hangover today.",
    note: "Used conversationally; masculine animate accusative takes '-a' even idiomatically!" },
  { sl: "počasi se daleč pride", en: "slowly one gets far (steady pacing wins)", p: "po-CHAH-see seh DAH-lech PREE-deh", pos: "Proverb", cat: "Alpine Wisdom",
    x: "V klanec gremo umirjeno — počasi se daleč pride.",
    xe: "We take the uphill slope calmly — slow and steady wins the trail.",
    note: "Frequently heard from experienced Slovene hikers ascending Julian Alps trails." },
  { sl: "malica", en: "mid-morning meal / work or school meal break", p: "MAH-lee-tsa", pos: "Noun (f.)", cat: "Slovene Culture",
    x: "Ob deseti uri gremo s sodelavci na toplo malico.",
    xe: "At ten o'clock my colleagues and I go for a warm mid-morning meal.",
    note: "In Slovenia, schools and workplaces treat 'malica' as an essential social break." },
  { sl: "zdravljica", en: "toast (raising a glass) · national anthem title", p: "ZDRAHV-lyee-tsa", pos: "Noun (f.)", cat: "Heritage",
    x: "Ob koncu večerje je gostitelj povedal lepo zdravljico.",
    xe: "At the end of dinner the host gave a lovely toast.",
    note: "France Prešeren's 1844 poem 'Zdravljica' gave Slovenia one of the world's few peaceful drinking-song anthems." },
  { sl: "ni za kaj", en: "you're welcome (lit. there's nothing for it)", p: "nee za KAY", pos: "Phrase", cat: "Politeness",
    x: "Hvala za pomoč! — Ni za kaj, z veseljem!",
    xe: "Thanks for the help! — You're welcome, gladly!",
    note: "Everyday friendly alternative to 'Prosim' after someone thanks you." },
  { sl: "skrbno", en: "carefully / attentively", p: "SKRB-no", pos: "Adverb", cat: "Pronunciation Gem",
    x: "Skrbno smo pripravili načrt za potovanje.",
    xe: "We carefully prepared the travel plan.",
    note: "Notice vocalic 'r' carrying the syllable between s-k-r-b without a written vowel!" },
  { sl: "pohodnik", en: "hiker / mountaineer", p: "po-HOD-neek", pos: "Noun (m.)", cat: "Outdoors",
    x: "Vsak pravi pohodnik v gorah pozdravi mimoidoče.",
    xe: "Every true hiker in the mountains greets passers-by.",
    note: "Feminine form: 'pohodnica'. Hiking is practically a national pastime in Slovenia." },
  { sl: "kupiti mačka v žaklju", en: "to buy a pig in a poke (lit. cat in a sack)", p: "KOO-pee-tee MACH-ka v ZHAHK-lyoo", pos: "Idiom", cat: "Everyday Idiom",
    x: "Preveri ponudbo, da ne boš kupil mačka v žaklju.",
    xe: "Check the offer so you don't buy sight unseen.",
    note: "'Žakelj' is an expressive Slovene word for a large sack or bag." },
  { sl: "srečno!", en: "good luck! / cheers! / drive safely!", p: "SRECH-no", pos: "Greeting / Wish", cat: "Everyday Slovene",
    x: "Srečno na jutrišnjem izpitu!",
    xe: "Good luck on tomorrow's exam!",
    note: "Originally a traditional miners' parting greeting—used warmly for journeys and exams." },
  { sl: "zmeden", en: "confused (masc.) / zmedena (fem.)", p: "ZMEH-den", pos: "Adjective", cat: "Emotions",
    x: "Ko sem prvič videl šest sklonov, sem bil čisto zmeden.",
    xe: "When I first saw six cases, I was completely confused.",
    note: "Participle-style adjective; always match -a for feminine speakers!" },
  { sl: "vreme", en: "weather (neuter noun ending in -e)", p: "VREH-meh", pos: "Noun (n.)", cat: "Everyday Slovene",
    x: "Kakšno vreme bo jutri ob morju?",
    xe: "What will the weather be like tomorrow by the sea?",
    note: "Stealth stem: in Genitive and Locative it expands with -n-: 'vremena / v vremenu'!" },
  { sl: "kremna rezina", en: "Bled vanilla custard & puff-pastry cake", p: "KREM-na reh-ZEE-na", pos: "Noun Phrase (f.)", cat: "Cuisine",
    x: "Na Bledu si vedno naročim eno kremno rezino.",
    xe: "In Bled I always order one cream cake.",
    note: "Often affectionately shortened to 'kremšnita' in everyday speech." },
  { sl: "otrok", en: "child (plural: otroci!)", p: "oh-TROK", pos: "Noun (m.)", cat: "Grammar Quirks",
    x: "Otroci se veselo igrajo na dvorišču.",
    xe: "The children are happily playing in the yard.",
    note: "Classic palatalization k → c in Nominative plural: en otrok · dva otroka · trije otroci." },
  { sl: "čebela", en: "honeybee", p: "cheh-BEH-la", pos: "Noun (f.)", cat: "Slovene Heritage",
    x: "Kranjska čebela je simbol slovenskega čebelarstva.",
    xe: "The Carniolan honeybee is a symbol of Slovene beekeeping.",
    note: "Slovenia championed World Bee Day (May 20) and boasts painted beehive panels ('panjske končnice')." },
  { sl: "brez muje se še čevelj ne obuje", en: "nothing is achieved without effort", p: "brez MOO-yeh", pos: "Proverb", cat: "Slovene Proverb",
    x: "Vem, da je težko, ampak brez muje se še čevelj ne obuje.",
    xe: "I know it's hard, but without effort not even a shoe puts itself on.",
    note: "One of the most beloved rhyming Slovene proverbs for learners." },
  { sl: "razgled", en: "scenic view / lookout", p: "rahz-GLED", pos: "Noun (m.)", cat: "Outdoors",
    x: "Z vrha Šmarne gore se odpre čudovit razgled na Alpe.",
    xe: "From the top of Šmarna gora a wonderful view of the Alps opens up.",
    note: "Built from 'raz-' (spread out) + 'gled' (look)." },
  { sl: "všeč mi je", en: "I like it (lit. it is pleasing to me)", p: "VSHECH mee yeh", pos: "Dative Construction", cat: "Core Structure",
    x: "Ta knjiga mi je res zelo všeč.",
    xe: "I really like this book very much.",
    note: "Notice the thing liked is the subject, and the person liking takes Dative ('mi', 'ti', 'nam')." },
  { sl: "samo malo", en: "just a moment / just a little", p: "SAH-mo MAH-lo", pos: "Phrase", cat: "Everyday Slovene",
    x: "Samo malo, takoj preverim na urniku.",
    xe: "Just a second, I'll check the timetable right away.",
    note: "Invaluable polite filler while thinking of a Slovene word in conversation." },
  { sl: "sladkosned", en: "having a sweet tooth", p: "slahd-ko-SNED", pos: "Adjective / Noun", cat: "Fun Vocabulary",
    x: "Sem pravi sladkosned — potici se ne morem upreti.",
    xe: "I have a real sweet tooth — I can't resist potica roll.",
    note: "Literally 'sweet-eater' (sladek + jesti)." },
  { sl: "kdor prej pride, prej melje", en: "first come, first served (lit. grinds first)", p: "kdor prey PREE-deh prey MEL-yeh", pos: "Proverb", cat: "Slovene Proverb",
    x: "Pohiti v pekarno po sveže rogljičke — kdor prej pride, prej melje!",
    xe: "Hurry to the bakery for fresh croissants — first come, first served!",
    note: "Rooted in traditional rural watermills along Slovene rivers." },
  { sl: "spomniti se", en: "to remember (takes Genitive!)", p: "SPOM-nee-tee seh", pos: "Reflexive Verb", cat: "Grammar Gem",
    x: "Ali se spomniš našega prvega izleta na Primorsko?",
    xe: "Do you remember our first trip to Primorska?",
    note: "What you remember is put in the Genitive case ('našega izleta', not 'naš izlet')." },
  { sl: "mimogrede", en: "by the way / in passing", p: "mee-mo-GREH-deh", pos: "Adverb", cat: "Discourse Connector",
    x: "Mimogrede, ali si že poskusil štruklje?",
    xe: "By the way, have you tried štruklji yet?",
    note: "Literal compound: 'mimo' (past) + 'grede' (going)." },
  { sl: "zastonj", en: "free of charge / in vain", p: "zahs-TOYN", pos: "Adverb", cat: "Everyday Slovene",
    x: "Vstop v muzej je vsako prvo nedeljo v mesecu zastonj.",
    xe: "Museum admission is free every first Sunday of the month.",
    note: "Synonym of 'brezplačno' (free of charge) in informal speech." },
  { sl: "dobro jutro · dober dan · dober večer", en: "the three daily greeting shifts", p: "DOH-bro YOO-tro", pos: "Polite Greeting", cat: "Pragmatics",
    x: "Dober dan, gospa — kako ste danes?",
    xe: "Good day, madam — how are you today?",
    note: "Locals switch from 'dobro jutro' (until ~9 AM) to 'dober dan' (day) and 'dober večer' (evening)." },
  { sl: "se vidiva!", en: "see you two later! (dual farewell)", p: "seh VEE-dee-va", pos: "Dual Farewell", cat: "Dual in Real Life",
    x: "Super je bilo! Se vidiva jutri ob petih!",
    xe: "It was great! See you tomorrow at five (between two of us)!",
    note: "Even casual goodbyes respect numbers: 'Se vidiva' (you & me) vs 'Se vidimo' (3+ people)." },
  { sl: "gostilna", en: "traditional family-run Slovene restaurant / inn", p: "goh-STEEL-nah", pos: "Noun (f.)", cat: "Slovene Culture",
    x: "V soboto smo šli na kosilo v domačo gostilno ob reki.",
    xe: "On Saturday we went for lunch to a traditional family inn by the river.",
    note: "More intimate and regional than 'restavracija', often serving homemade štruklji, jota, or gobova juha." },
  { sl: "kurentovanje", en: "Ptuj’s traditional Shrovetide carnival ritual", p: "koo-ren-to-VAH-nyeh", pos: "Noun (n.)", cat: "Heritage",
    x: "Kurentovanje na Ptuju vsako zimo preganja mraz in kliče pomlad.",
    xe: "Kurentovanje in Ptuj chases away the cold each winter and summons spring.",
    note: "Recognised by UNESCO; sheepskin-clad Kurenti wear heavy cowbells as they dance through town squares." },
  { sl: "sožitje", en: "coexistence / living in harmony", p: "so-ZHEET-yeh", pos: "Noun (n.)", cat: "Nature & Society",
    x: "Trajnostni razvoj temelji na sožitju človeka in alpske narave.",
    xe: "Sustainable development rests on harmony between people and Alpine nature.",
    note: "Formed from 'so-' (together) + 'žitje' (living)." },
  { sl: "navdih", en: "inspiration", p: "nahv-DEEH", pos: "Noun (m.)", cat: "Arts & Literature",
    x: "Plečnik je pogosto črpal navdih iz ljudskega obrtništva.",
    xe: "Plečnik frequently drew inspiration from folk craftsmanship.",
    note: "From 'na-' + 'dih' (breath)—literally a breath of creative spirit." }
];

