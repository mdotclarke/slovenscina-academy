import type { UserState } from '../types';

export interface CosmeticItem {
  id: string;
  name: string;
  icon: string;
  desc: string;
  price?: number;
  overlay: string;
}

export const MASCOT_COSMETICS: CosmeticItem[] = [
  { id: 'none', name: 'Natural Dragon Scales', icon: '🐉', desc: 'Classic Triglavček look', overlay: '' },
  {
    id: 'alpine_cap',
    name: 'Triglav Alpine Cap',
    icon: '🧢',
    desc: 'Earned via Daily Mascot Quest',
    price: 18,
    overlay: `<path d="M21 15 Q32 7 43 15 Z" fill="#38b87c" stroke="#f5efe6" stroke-width="1.2"/><rect x="20" y="14" width="25" height="3" rx="1.5" fill="#e6b44c"/>`,
  },
  {
    id: 'barista_scarf',
    name: 'Ljubljana Barista Scarf',
    icon: '🧣',
    desc: 'Earned via Conversational Streaks',
    price: 24,
    overlay: `<path d="M21 31 Q32 36 43 31 L45 36 Q32 41 19 36 Z" fill="#d4521c" stroke="#e6b44c" stroke-width="1"/><path d="M36 35 L40 46 L34 46 Z" fill="#e86830"/>`,
  },
  {
    id: 'scholar_glasses',
    name: 'NUK Scholar Spectacles',
    icon: '👓',
    desc: 'Earned via Grammar & Story Mastery',
    price: 42,
    overlay: `<circle cx="27.5" cy="23" r="4.3" fill="none" stroke="#e6b44c" stroke-width="1.4"/><circle cx="36.5" cy="23" r="4.3" fill="none" stroke="#e6b44c" stroke-width="1.4"/><line x1="31.8" y1="23" x2="32.2" y2="23" stroke="#e6b44c" stroke-width="1.4"/>`,
  },
  {
    id: 'royal_crown',
    name: 'Golden Crown of Triglav',
    icon: '👑',
    desc: 'Earned via Daily Tri-Goal Chest',
    price: 110,
    overlay: `<polygon points="23,14 25,6 29,12 32,4 35,12 39,6 41,14" fill="#e6b44c" stroke="#fff9f2" stroke-width="0.9"/><circle cx="32" cy="10" r="1.3" fill="#d4521c"/>`,
  },
  {
    id: 'star_aura',
    name: 'Julian Starlight Aura',
    icon: '✨',
    desc: 'A shimmering halo from the Julian Alps',
    price: 145,
    overlay: `<circle cx="32" cy="32" r="29" fill="none" stroke="#e6b44c" stroke-width="1.4" stroke-dasharray="3 4"/><text x="10" y="16" font-size="9" fill="#e6b44c">✦</text><text x="48" y="18" font-size="9" fill="#e6b44c">✦</text>`,
  },
  {
    id: 'lake_wings',
    name: 'Bled Breeze Wings',
    icon: '🪽',
    desc: 'Light wings inspired by Lake Bled',
    price: 58,
    overlay: `<path d="M19 28 Q5 15 10 9 Q23 11 28 27 Z" fill="#8bd5e8" stroke="#fff" stroke-width="1"/><path d="M45 28 Q59 15 54 9 Q41 11 36 27 Z" fill="#8bd5e8" stroke="#fff" stroke-width="1"/>`,
  },
  {
    id: 'ruby_gem',
    name: 'Karst Ruby Pendant',
    icon: '💎',
    desc: 'A bright red gem pendant',
    price: 28,
    overlay: `<path d="M28 40 L36 40 L34 48 L30 48 Z" fill="#d4521c" stroke="#f6d365" stroke-width="1.2"/><circle cx="32" cy="44" r="2" fill="#fff"/>`,
  },
  {
    id: 'forest_cape',
    name: 'Kočevje Forest Cape',
    icon: '🧥',
    desc: 'A deep green adventurer cape',
    price: 72,
    overlay: `<path d="M20 31 Q32 38 44 31 L48 52 Q32 57 16 52 Z" fill="#236b4a" stroke="#e6b44c" stroke-width="1.2"/>`,
  },
  {
    id: 'piran_shell',
    name: 'Piran Sea Shell',
    icon: '🐚',
    desc: 'A little keepsake from the coast',
    price: 16,
    overlay: `<path d="M25 13 Q32 5 39 13 L37 19 L27 19 Z" fill="#f0a6b8" stroke="#fff" stroke-width="1"/>`,
  },
];

export function makeDragonStageSvg(stage: number): string {
  const palettes = [
    { skin: '#63cf91', shade: '#217450', belly: '#c7f2d4', horn: '#f3d49b', wing: '#2d9367', wingEdge: '#a7f3c9', ring: '#38b87c', glow: '#63cf91' }, // 1 A1 Hatchling
    { skin: '#4fd1a5', shade: '#1f705b', belly: '#d2faec', horn: '#f5dc9f', wing: '#298d75', wingEdge: '#9bf2d8', ring: '#4fd1a5', glow: '#4fd1a5' }, // 2 A1+ Castle Sprout
    { skin: '#4cc4b0', shade: '#1c6c70', belly: '#d7fbf3', horn: '#f6d365', wing: '#278d92', wingEdge: '#9beee2', ring: '#4fd1c5', glow: '#4fd1c5' }, // 3 A2 Bled Explorer
    { skin: '#3bb8c9', shade: '#195f7a', belly: '#d6f7fc', horn: '#e8eff5', wing: '#247f9e', wingEdge: '#97e6f7', ring: '#38bdf8', glow: '#38bdf8' }, // 4 A2+ Soča Glider
    { skin: '#e8a84a', shade: '#99581b', belly: '#fff0c2', horn: '#ffe08a', wing: '#c97128', wingEdge: '#ffd88a', ring: '#e6b44c', glow: '#f6ad55' }, // 5 B1 Piran Scholar
    { skin: '#d98a5b', shade: '#7d402c', belly: '#fce6d4', horn: '#fbd38d', wing: '#b55b38', wingEdge: '#fcc89b', ring: '#ed8936', glow: '#ed8936' }, // 6 B1+ Škocjan Chronicler
    { skin: '#9d7de8', shade: '#523499', belly: '#e7ddff', horn: '#f6d365', wing: '#6a46ba', wingEdge: '#d8b4fe', ring: '#a78bfa', glow: '#9f7aea' }, // 7 B2 Vršič Guardian
    { skin: '#b85c8a', shade: '#61254d', belly: '#f9d8eb', horn: '#ffd67a', wing: '#873664', wingEdge: '#f3a8d4', ring: '#ec4899', glow: '#e879f9' }, // 8 B2+ Karst Sentinel
    { skin: '#ec9b38', shade: '#963f1e', belly: '#fff2c6', horn: '#fff2b2', wing: '#c85826', wingEdge: '#ffd97d', ring: '#f6d365', glow: '#f6ad55' }, // 9 C1 NUK Master
    { skin: '#a86bf5', shade: '#4c268c', belly: '#efe3ff', horn: '#ffe38f', wing: '#7039bd', wingEdge: '#e9d5ff', ring: '#c084fc', glow: '#f6d365' }, // 10 C1+ Julian Archmage
    { skin: '#e86843', shade: '#872526', belly: '#ffead1', horn: '#ffe58f', wing: '#be342b', wingEdge: '#ffd67a', ring: '#fb923c', glow: '#ff9b54' }, // 11 C2 Triple Peaks Harbinger
    { skin: '#f26b3a', shade: '#7c1d24', belly: '#ffe7ae', horn: '#ffe38f', wing: '#b8292f', wingEdge: '#ffd666', ring: '#ffd166', glow: '#ff9e44' }, // 12 C2+ Sovereign of Triglav
  ];
  const s = Math.max(1, Math.min(12, stage));
  const c = palettes[s - 1];
  const uid = `drg_${s}`;

  const bgGlow =
    s >= 9
      ? `<defs>
          <radialGradient id="${uid}_aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${c.glow}" stop-opacity="${s === 12 ? '0.48' : s >= 10 ? '0.36' : '0.28'}"/>
            <stop offset="65%" stop-color="#d4521c" stop-opacity="${s === 12 ? '0.2' : '0.1'}"/>
            <stop offset="100%" stop-color="#0b0614" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="${s === 12 ? '38' : '35'}" fill="url(#${uid}_aura)"/>`
      : '';

  const halos =
    s === 12
      ? `<g class="mascot-halo-cw">
          <circle cx="32" cy="32" r="34" fill="none" stroke="#ffd67a" stroke-width="1.35" stroke-dasharray="4 3 1 3" opacity="0.92"/>
          <polygon points="32,-4 33.8,0.5 30.2,0.5" fill="#ffd67a"/>
          <polygon points="32,68 33.8,63.5 30.2,63.5" fill="#ffd67a"/>
          <polygon points="-4,32 0.5,33.8 0.5,30.2" fill="#ffd67a"/>
          <polygon points="68,32 63.5,33.8 63.5,30.2" fill="#ffd67a"/>
        </g>
        <g class="mascot-halo-ccw">
          <circle cx="32" cy="32" r="29" fill="none" stroke="#ff8c42" stroke-width="1.15" stroke-dasharray="2 5" opacity="0.82"/>
        </g>`
      : s >= 10
      ? `<g class="mascot-halo-cw">
          <circle cx="32" cy="32" r="33" fill="none" stroke="${c.ring}" stroke-width="1.25" stroke-dasharray="4 3" opacity="0.85"/>
        </g>
        <g class="mascot-halo-ccw">
          <circle cx="32" cy="32" r="28" fill="none" stroke="#ffd67a" stroke-width="1" stroke-dasharray="2 6" opacity="0.72"/>
        </g>`
      : s === 9
      ? `<g class="mascot-halo-cw">
          <circle cx="32" cy="32" r="32" fill="none" stroke="#f6d365" stroke-width="1.2" stroke-dasharray="3 4" opacity="0.78"/>
        </g>`
      : s >= 6
      ? `<circle cx="32" cy="32" r="30" fill="none" stroke="${c.ring}" stroke-width="1.1" stroke-dasharray="2 5" opacity="${s >= 7 ? '0.68' : '0.45'}"/>`
      : '';

  const wings =
    s >= 11
      ? `<g class="mascot-epic-wing-l">
          <path d="M22 39 Q-3 28 -4 5 Q14 7 28 34 Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.4"/>
          <path d="M23 41 Q1 34 2 17 Q14 19 27 38 Z" fill="${c.shade}" stroke="${c.wingEdge}" stroke-width="1"/>
          <path d="M4 10 L17 24 M3 20 L18 30" stroke="${c.wingEdge}" stroke-width="1.1" opacity="0.85"/>
        </g>
        <g class="mascot-epic-wing-r">
          <path d="M42 39 Q67 28 68 5 Q50 7 36 34 Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.4"/>
          <path d="M41 41 Q63 34 62 17 Q50 19 37 38 Z" fill="${c.shade}" stroke="${c.wingEdge}" stroke-width="1"/>
          <path d="M60 10 L47 24 M61 20 L46 30" stroke="${c.wingEdge}" stroke-width="1.1" opacity="0.85"/>
        </g>`
      : s >= 7
      ? `<g class="mascot-epic-wing-l">
          <path d="M20 39 Q1 31 2 12 Q16 14 27 36 Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.3"/>
          ${s >= 8 ? `<path d="M8 17 L19 28" stroke="${c.wingEdge}" stroke-width="1" opacity="0.75"/>` : ''}
        </g>
        <g class="mascot-epic-wing-r">
          <path d="M44 39 Q63 31 62 12 Q48 14 37 36 Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.3"/>
          ${s >= 8 ? `<path d="M56 17 L45 28" stroke="${c.wingEdge}" stroke-width="1" opacity="0.75"/>` : ''}
        </g>`
      : s >= 3
      ? `<g class="mascot-wing-l">
          <path d="M21 40 Q6 33 8 18 Q18 20 27 38 Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.2"/>
        </g>
        <g class="mascot-wing-r">
          <path d="M43 40 Q58 33 56 18 Q46 20 37 38 Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.2"/>
        </g>`
      : s === 2
      ? `<g class="mascot-wing-l">
          <path d="M21 40 Q8 33 10 22 Q20 24 27 39Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.2"/>
        </g>
        <g class="mascot-wing-r">
          <path d="M43 40 Q56 33 54 22 Q44 24 37 39Z" fill="${c.wing}" stroke="${c.wingEdge}" stroke-width="1.2"/>
        </g>`
      : `<g class="mascot-wing-l">
          <path d="M21 40 Q10 34 12 25 Q21 27 27 39Z" fill="${c.shade}" stroke="${c.horn}" stroke-width="1.2"/>
        </g>
        <g class="mascot-wing-r">
          <path d="M43 40 Q54 34 52 25 Q43 27 37 39Z" fill="${c.shade}" stroke="${c.horn}" stroke-width="1.2"/>
        </g>`;

  const horns =
    s >= 11
      ? `<path d="M22 18 Q7 2 15 -2 Q25 3 28 16 M42 18 Q57 2 49 -2 Q39 3 36 16" fill="${c.horn}" stroke="${c.shade}" stroke-width="1.3"/>`
      : s >= 7
      ? `<path d="M22 19 Q11 5 17 2 Q27 5 29 18 M42 19 Q53 5 47 2 Q37 5 35 18" fill="${c.horn}" stroke="${c.shade}" stroke-width="1.3"/>`
      : s >= 4
      ? `<path d="M23 18 Q13 6 18 3 Q27 7 29 18 M41 18 Q51 6 46 3 Q37 7 35 18" fill="${c.horn}" stroke="${c.shade}" stroke-width="1.2"/>`
      : `<path d="M23 18 Q15 7 20 5 Q27 8 29 18 M41 18 Q49 7 44 5 Q37 8 35 18" fill="${c.horn}" stroke="${c.shade}" stroke-width="1.2"/>`;

  const crown =
    s === 12
      ? `<path d="M20 14 L23 4 L29 11 L32 0 L35 11 L41 4 L44 14 Z" fill="#ffd666" stroke="#fff9d6" stroke-width="1.1"/>
         <circle cx="32" cy="9.5" r="2.1" fill="#e23b28" stroke="#fff3c4" stroke-width="0.7"/>
         <circle cx="25" cy="11.5" r="1.2" fill="#38b87c"/>
         <circle cx="39" cy="11.5" r="1.2" fill="#38b87c"/>`
      : s >= 9
      ? `<path d="M21 15 L24 7 L30 13 L32 4 L35 13 L41 7 L43 15Z" fill="#f6d365" stroke="#fff2b9" stroke-width="1"/><circle cx="32" cy="11" r="1.8" fill="${s >= 11 ? '#e23b28' : '#d4521c'}"/>`
      : '';

  const crest =
    s >= 11
      ? `<path d="M29 22 L32 15 L35 22 L32 26 Z" fill="#ffe999" stroke="#d4521c" stroke-width="0.8"/>`
      : s >= 5
      ? `<path d="M30 24 L32 18 L34 24 L32 28Z" fill="${c.horn}"/>`
      : s >= 2
      ? `<circle cx="32" cy="22" r="1.8" fill="${c.horn}"/>`
      : '';

  const armorAndCore =
    s >= 7
      ? `<path d="M22 40 L27 45 L32 42 L37 45 L42 40" fill="none" stroke="${c.horn}" stroke-width="1.4" stroke-linecap="round"/>
         ${s >= 8 ? `<path d="M18 39 L23 37 M46 39 L41 37" stroke="${c.wingEdge}" stroke-width="2.2" stroke-linecap="round"/>` : ''}
         <g class="mascot-core-glow">
           <polygon points="32,42 35.5,46.5 32,51 28.5,46.5" fill="${s >= 11 ? '#ffd666' : c.horn}" stroke="${s >= 11 ? '#ff4e2a' : c.shade}" stroke-width="0.9"/>
         </g>`
      : s >= 4
      ? `<circle cx="32" cy="45" r="2.3" fill="${c.horn}" opacity="0.85"/>`
      : '';

  const maneAndTailSpire =
    s >= 10
      ? `<path d="M17 29 Q11 27 12 22 M47 29 Q53 27 52 22" fill="none" stroke="#ffd67a" stroke-width="1.5" stroke-linecap="round"/>`
      : '';

  const tailTipSpire =
    s === 12 ? `<circle cx="55" cy="36" r="2.4" fill="#ff9e44" class="mascot-core-glow"/>` : '';

  const embers =
    s >= 9
      ? `<circle cx="9" cy="16" r="${s === 12 ? '1.8' : '1.3'}" fill="#ffd67a" class="mascot-ember-1"/>
         <circle cx="55" cy="14" r="${s === 12 ? '1.8' : '1.3'}" fill="#ff9b54" class="mascot-ember-2"/>
         ${s >= 11 ? `<circle cx="14" cy="54" r="1.5" fill="#ffe58f" class="mascot-ember-3"/>` : ''}`
      : '';

  const viewBox = s >= 11 ? '-8 -8 80 80' : s >= 6 ? '-4 -4 72 72' : '0 0 64 64';

  return `<svg viewBox="${viewBox}" width="54" height="54" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triglavček dragon mascot, evolution stage ${s}">
    ${bgGlow}
    ${halos}
    <g class="mascot-dragon-body">
      ${wings}
      <g class="mascot-tail">
        <path d="M43 48 Q57 53 56 41 Q55 36 49 40" fill="none" stroke="${c.shade}" stroke-width="5" stroke-linecap="round"/>
        <path d="M49 40 L59 34 L56 45Z" fill="${c.horn}" stroke="${c.shade}" stroke-width="1"/>
        ${tailTipSpire}
      </g>
      ${maneAndTailSpire}
      <ellipse cx="25" cy="55" rx="7" ry="3.5" fill="${c.shade}"/><ellipse cx="39" cy="55" rx="7" ry="3.5" fill="${c.shade}"/>
      <path d="M18 39 Q12 43 16 51 Q22 58 32 57 Q43 58 48 50 Q52 42 45 37Z" fill="${c.skin}" stroke="${c.shade}" stroke-width="1.8"/>
      <ellipse cx="32" cy="46" rx="9" ry="10" fill="${c.belly}"/>
      ${armorAndCore}
      <g class="mascot-head">
        ${horns}
        <ellipse cx="32" cy="27" rx="14" ry="13" fill="${c.skin}" stroke="${c.shade}" stroke-width="1.8"/>
        <g class="mascot-eyes">
          <ellipse cx="25" cy="28" rx="4.2" ry="5" fill="#fff"/><ellipse cx="39" cy="28" rx="4.2" ry="5" fill="#fff"/>
          <g class="mascot-pupils" transform="translate(0, 0)">
            <circle cx="26" cy="29" r="2.1" fill="${s >= 11 ? '#3a1012' : '#172333'}"/><circle cx="38" cy="29" r="2.1" fill="${s >= 11 ? '#3a1012' : '#172333'}"/>
            ${s >= 9 ? `<circle cx="26" cy="29" r="0.9" fill="#ffd666"/><circle cx="38" cy="29" r="0.9" fill="#ffd666"/>` : ''}
            <circle cx="26.7" cy="28.2" r=".8" fill="#fff"/><circle cx="38.7" cy="28.2" r=".8" fill="#fff"/>
          </g>
        </g>
        <path d="M29 35 Q32 38 35 35" stroke="${c.shade}" stroke-width="1.4" stroke-linecap="round" fill="none"/>
        <circle cx="20" cy="34" r="2" fill="#f59b91"/><circle cx="44" cy="34" r="2" fill="#f59b91"/>
        ${crest}
        ${crown}
      </g>
    </g>
    ${embers}
  </svg>`;
}

export const GUARDIAN_STAGES = [
  {
    tier: 'A1',
    stage: 1,
    essenceReq: 0,
    daysReq: 0,
    name: 'Triglavček — Hatchling of the Alps',
    shortName: 'Alps Hatchling',
    sl: 'Mladi zmajček',
    slBattleCry: 'Živjo! Začniva skupaj!',
    unlockReq: 'Starter stage',
    traits: ['Alpine Emerald Scales', 'Curious Hatchling Bob'],
    quote: 'Živjo! I am Triglavček. Return across the days to help me grow and awaken!',
    svg: makeDragonStageSvg(1),
  },
  {
    tier: 'A1+',
    stage: 2,
    essenceReq: 40,
    daysReq: 2,
    name: 'Triglavček — Castle Sprout',
    shortName: 'Castle Sprout',
    sl: 'Grajski poganjek',
    slBattleCry: 'Dober začetek, greva naprej!',
    unlockReq: '40 Ess. · 2 Active Days',
    traits: ['Jade Castle Scales', 'Pearl Forehead Gem', 'Unfurling Wing Buds'],
    quote: 'You returned for another day! Consistent daily practice awakens my castle scales.',
    svg: makeDragonStageSvg(2),
  },
  {
    tier: 'A2',
    stage: 3,
    essenceReq: 95,
    daysReq: 3,
    name: 'Triglavček — Explorer of Lake Bled',
    shortName: 'Bled Explorer',
    sl: 'Blejski popotnik',
    slBattleCry: 'Odlično napredujeva!',
    unlockReq: '95 Ess. · 3 Active Days',
    traits: ['Lake-Teal Scales', 'Swaying Glider Wings'],
    quote: 'Odlično! Three active days and steady modules have unfurled my glider wings.',
    svg: makeDragonStageSvg(3),
  },
  {
    tier: 'A2+',
    stage: 4,
    essenceReq: 165,
    daysReq: 4,
    name: 'Triglavček — Glider of the Soča',
    shortName: 'Soča Glider',
    sl: 'Soški jadralec',
    slBattleCry: 'Kot reka Soča tečeva naprej!',
    unlockReq: '165 Ess. · 4 Active Days',
    traits: ['River-Cyan Sheen', 'Silver-Tipped Horns', 'Chest Spark Gem'],
    quote: 'Your Slovene sentences flow like the emerald Soča River!',
    svg: makeDragonStageSvg(4),
  },
  {
    tier: 'B1',
    stage: 5,
    essenceReq: 250,
    daysReq: 5,
    name: 'Triglavček — Scholar of Piran',
    shortName: 'Piran Scholar',
    sl: 'Piranski učenjak',
    slBattleCry: 'Mojstrsko! Gremo naprej!',
    unlockReq: '250 Ess. · 5 Active Days',
    traits: ['Coastal Amber Scales', 'Scholar Brow Crest & Hover'],
    quote: 'Five days of commitment! Levitation and coastal amber scales are ours.',
    svg: makeDragonStageSvg(5),
  },
  {
    tier: 'B1+',
    stage: 6,
    essenceReq: 355,
    daysReq: 7,
    name: 'Triglavček — Chronicler of Škocjan',
    shortName: 'Škocjan Chronicler',
    sl: 'Škocjanski kronist',
    slBattleCry: 'V globini znanja sijeva!',
    unlockReq: '355 Ess. · 7 Active Days',
    traits: ['Copper-Bronze Scales', 'Inner Rune Ring'],
    quote: 'A full week of return learning! Ancient Karst runes orbit my wings.',
    svg: makeDragonStageSvg(6),
  },
  {
    tier: 'B2',
    stage: 7,
    essenceReq: 480,
    daysReq: 9,
    name: 'Triglavček — Guardian of Vršič',
    shortName: 'Vršič Guardian',
    sl: 'Vršiški čuvaj',
    slBattleCry: 'Močan sem kot Triglav!',
    unlockReq: '480 Ess. · 9 Active Days',
    traits: ['Amethyst Armor', 'Beating Wings & Mana Heart Core'],
    quote: 'Nine days on the mountain pass — armored and radiant with a beating mana heart!',
    svg: makeDragonStageSvg(7),
  },
  {
    tier: 'B2+',
    stage: 8,
    essenceReq: 625,
    daysReq: 11,
    name: 'Triglavček — Sentinel of the Karst',
    shortName: 'Karst Sentinel',
    sl: 'Kraški stražar',
    slBattleCry: 'Noben sklon naju ne ustavi!',
    unlockReq: '625 Ess. · 11 Active Days',
    traits: ['Crimson-Plum Scales', 'Shoulder Pauldrons & Wing Veins'],
    quote: 'Complex grammar cases and idioms bend to your command across eleven days.',
    svg: makeDragonStageSvg(8),
  },
  {
    tier: 'C1',
    stage: 9,
    essenceReq: 790,
    daysReq: 13,
    name: 'Triglavček — Master of NUK',
    shortName: 'NUK Master',
    sl: 'Mojster besede',
    slBattleCry: 'Besede letijo z nama!',
    unlockReq: '790 Ess. · 13 Active Days',
    traits: ['Radiant Solar Crown', 'Spinning Halo & Ember Sparks'],
    quote: 'Thirteen days of mastery! Academic nuance flows naturally from your pen.',
    svg: makeDragonStageSvg(9),
  },
  {
    tier: 'C1+',
    stage: 10,
    essenceReq: 975,
    daysReq: 15,
    name: 'Triglavček — Archmage of Julian Alps',
    shortName: 'Julian Archmage',
    sl: 'Julijski mag',
    slBattleCry: 'Zvezde sijejo nad Alpami!',
    unlockReq: '975 Ess. · 15 Active Days',
    traits: ['Celestial Violet Armor', 'Dual-Orbit Astral Halos', 'Golden Mane Plumes'],
    quote: 'Fifteen return days! Dual astral halos awaken as your fluency soars.',
    svg: makeDragonStageSvg(10),
  },
  {
    tier: 'C2',
    stage: 11,
    essenceReq: 1180,
    daysReq: 18,
    name: 'Triglavček — Harbinger of Triple Peaks',
    shortName: 'Peak Harbinger',
    sl: 'Glasnik Triglava',
    slBattleCry: 'Vrh je že tik pred nama!',
    unlockReq: '1180 Ess. · 18 Active Days',
    traits: ['Sweeping Crimson-Gold Filigree Wings', 'Diamond Crest & Triple Sparks'],
    quote: 'Eighteen days of devotion — the summit of Triglav gleams just ahead!',
    svg: makeDragonStageSvg(11),
  },
  {
    tier: 'C2+',
    stage: 12,
    essenceReq: 1400,
    daysReq: 21,
    name: 'Triglavček — Sovereign of Triglav',
    shortName: 'Triglav Sovereign',
    sl: 'Vladar Triglava',
    slBattleCry: 'Čestitke! Skupaj sva osvojila vrh Triglava!',
    unlockReq: '1400 Ess. · 21 Active Days',
    traits: ['Imperial Multi-Layered Wings', 'Dual-Spinning Astral Runes', 'Three-Peaked Triglav Crown', 'Solar Heart & Epic Presence'],
    quote: 'Čestitke! Three weeks of dedication have crowned us Sovereign of Triglav.',
    svg: makeDragonStageSvg(12),
  },
];

export const TOTAL_EVOLUTION_STAGES = GUARDIAN_STAGES.length;
export const STREAK_FREEZE_PRICE = 25;

export function getMascotPresenceClass(stage: number): string {
  if (stage >= 12) return 'mascot-presence-epic';
  if (stage >= 9) return 'mascot-presence-high';
  if (stage >= 7) return 'mascot-presence-mid';
  return '';
}

export function getActiveStudyDays(state: UserState): number {
  return Object.values(state.days || {}).filter((xp) => xp > 0).length;
}

export function computeDragonEssence(state: UserState): number {
  const modsDone = Object.keys(state.done || {}).length;
  const storiesDone = Object.keys(state.storyDone || {}).length;
  const readingsDone = Object.keys(state.readingsDone || {}).length;
  const grammarDone = Object.keys(state.gramMastered || {}).length;
  const activeDays = getActiveStudyDays(state);
  const xpTotal = Object.values(state.days || {}).reduce((a, b) => a + b, 0);
  return modsDone * 12 + storiesDone * 15 + readingsDone * 8 + grammarDone * 10 + activeDays * 15 + Math.floor(xpTotal / 25);
}

export function getNaturalGuardianStage(state: UserState): number {
  const essence = computeDragonEssence(state);
  const activeDays = getActiveStudyDays(state);

  for (let i = GUARDIAN_STAGES.length - 1; i >= 0; i--) {
    const st = GUARDIAN_STAGES[i];
    if (essence >= st.essenceReq && activeDays >= st.daysReq) {
      return st.stage;
    }
  }
  return 1;
}

export function getGuardian(state: UserState) {
  if (
    state.moderatorMode &&
    state.moderatorStageOverride &&
    state.moderatorStageOverride >= 1 &&
    state.moderatorStageOverride <= GUARDIAN_STAGES.length
  ) {
    return GUARDIAN_STAGES[state.moderatorStageOverride - 1];
  }
  return GUARDIAN_STAGES[getNaturalGuardianStage(state) - 1];
}

export type MascotMood = 'idle' | 'happy' | 'encourage' | 'celebrate' | 'thinking';

export interface DragonProverbGift {
  sl: string;
  en: string;
  meaning: string;
  base: string;
}

export const DRAGON_PROVERB_GIFTS: DragonProverbGift[] = [
  { sl: 'Vaja dela mojstra.', en: 'Practice makes the master.', meaning: 'Every daily sentence shapes natural Slovene instinct.', base: 'vaja' },
  { sl: 'Kdor išče, ta najde.', en: 'Whoever seeks, finds.', meaning: 'Curiosity through stories unlocks living vocabulary.', base: 'iskati' },
  { sl: 'Lepa beseda lepo mesto najde.', en: 'A kind word finds a welcome place.', meaning: 'Polite Slovene openings warm every conversation.', base: 'beseda' },
  { sl: 'Počasi se daleč pride.', en: 'Slowly one goes far.', meaning: 'Steady daily steps outlast cramming.', base: 'počasi' },
  { sl: 'Brez dela ni jela.', en: 'Without effort there is no feast.', meaning: 'Active recall builds lasting memory.', base: 'delo' },
  { sl: 'Kamen na kamen palača.', en: 'Stone upon stone builds a palace.', meaning: 'Word by word, your A1–C2 fluency rises like Ljubljana Castle.', base: 'kamen' },
  { sl: 'Kdor prej pride, prej melje.', en: 'Early arrival grinds the grain first.', meaning: 'Morning practice sets your daily rhythm early.', base: 'priti' },
  { sl: 'V slogi je moč.', en: 'In unity there is strength.', meaning: 'Stories, grammar, and listening reinforce one another.', base: 'sloga' },
  { sl: 'Konec dober, vse dobro.', en: 'All is well that ends well.', meaning: 'Finishing a chapter locks key grammar patterns in place.', base: 'konec' },
  { sl: 'Znanje je zaklad.', en: 'Knowledge is a treasure.', meaning: 'Every saved word becomes part of your lasting Slovene voice.', base: 'znanje' },
  { sl: 'Bolje pozno kot nikoli.', en: 'Better late than never.', meaning: 'Returning after a break still sparks forward momentum.', base: 'pozno' },
  { sl: 'Dobra volja je najbolja.', en: 'Good spirits are the best medicine.', meaning: 'Playful practice turns difficult cases into second nature.', base: 'volja' },
];

export function renderMascotSvg(
  stageObj: { svg: string },
  equippedCosmetic: string,
  size = 54,
  mood: MascotMood = 'idle',
  look?: { x: number; y: number }
): string {
  const cos = MASCOT_COSMETICS.find((c) => c.id === equippedCosmetic) || MASCOT_COSMETICS[0];
  const lx = look ? Math.max(-1.8, Math.min(1.8, look.x)).toFixed(2) : '0';
  const ly = look ? Math.max(-1.6, Math.min(1.6, look.y)).toFixed(2) : '0';

  const moodOverlay =
    mood === 'celebrate'
      ? `<path d="M27.5 34.5 Q32 40 36.5 34.5" stroke="#fff9d6" stroke-width="1.7" stroke-linecap="round" fill="none"/>
         <circle cx="19" cy="34" r="2.8" fill="#ff9e91" opacity="0.82"/><circle cx="45" cy="34" r="2.8" fill="#ff9e91" opacity="0.82"/>
         <text x="4" y="14" font-size="9" fill="#ffd666" class="mascot-ember-1">✦</text>
         <text x="51" y="13" font-size="9" fill="#ffd666" class="mascot-ember-2">✦</text>`
      : mood === 'happy'
      ? `<path d="M28 34.5 Q32 39 36 34.5" stroke="#fff9d6" stroke-width="1.5" stroke-linecap="round" fill="none"/>
         <circle cx="19" cy="34" r="2.7" fill="#ff9e91" opacity="0.78"/><circle cx="45" cy="34" r="2.7" fill="#ff9e91" opacity="0.78"/>`
      : mood === 'thinking'
      ? `<path d="M21 22 L28 23.5 M36 22.5 L42.5 21" stroke="#ffe7ad" stroke-width="1.3" stroke-linecap="round"/>
         <circle cx="53" cy="11" r="4.4" fill="#23123f" stroke="#ffd666" stroke-width="1.2"/>
         <text x="50.8" y="14" font-size="7" font-weight="bold" fill="#ffd666">?</text>`
      : mood === 'encourage'
      ? `<path d="M29 35.5 Q32 37.5 35 35.5" stroke="#fff2cc" stroke-width="1.4" stroke-linecap="round" fill="none"/>
         <circle cx="53" cy="12" r="4.4" fill="#3a1618" stroke="#ff9b54" stroke-width="1.2"/>
         <text x="49.7" y="14.5" font-size="6.5" fill="#ffd67a">✦</text>`
      : '';

  let out = stageObj.svg.replace('width="54" height="54"', `width="${size}" height="${size}"`);
  if (look) {
    out = out.replace('transform="translate(0, 0)"', `transform="translate(${lx}, ${ly})"`);
  }
  return out.replace('</svg>', `${cos.overlay}${moodOverlay}</svg>`);
}

export function getChapterSceneBackdrop(chapterId: number): string {
  // Subtle, domain-authentic Slovene landmark SVG backdrops rendered behind unboxed Triglavček in Story Mode
  if (chapterId <= 4) {
    // Ljubljana: Dragon Bridge arches, Ljubljanica river & Castle Hill silhouette
    return `<svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="h-full w-full opacity-55">
      <defs><linearGradient id="sc_lj" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#271248"/><stop offset="100%" stop-color="#3c1b1d"/></linearGradient></defs>
      <rect width="600" height="120" fill="url(#sc_lj)"/>
      <circle cx="520" cy="28" r="18" fill="#ffd67a" opacity="0.22"/>
      <path d="M0 95 L90 70 L170 95 L250 76 L310 56 L360 72 L450 86 L600 95 L600 120 L0 120 Z" fill="#160a2b"/>
      <rect x="295" y="42" width="28" height="16" fill="#2d174d"/>
      <rect x="305" y="32" width="8" height="12" fill="#e6b44c" opacity="0.65"/>
      <path d="M0 102 Q150 96 300 102 T600 102 L600 120 L0 120 Z" fill="#100622"/>
      <path d="M35 104 Q75 82 115 104 M115 104 Q155 82 195 104" fill="none" stroke="#ffd67a" stroke-width="1.6" opacity="0.45"/>
    </svg>`;
  }
  if (chapterId <= 8) {
    // Lake Bled & Bohinj: Island church reflection + Karavanke/Julian peaks
    return `<svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="h-full w-full opacity-55">
      <defs><linearGradient id="sc_bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#13253e"/><stop offset="100%" stop-color="#24143e"/></linearGradient></defs>
      <rect width="600" height="120" fill="url(#sc_bl)"/>
      <path d="M0 92 L95 45 L195 88 L305 34 L420 82 L515 44 L600 92 L600 120 L0 120 Z" fill="#121c34"/>
      <ellipse cx="465" cy="96" rx="58" ry="12" fill="#20394f"/>
      <rect x="460" y="70" width="10" height="18" fill="#f5efe6" opacity="0.4"/>
      <polygon points="459,70 465,61 471,70" fill="#d4521c" opacity="0.75"/>
      <path d="M0 100 Q150 97 300 101 T600 100 L600 120 L0 120 Z" fill="#0d1729"/>
    </svg>`;
  }
  if (chapterId <= 12) {
    // Coast, Piran Belltower, Salt Pans & Soča River
    return `<svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="h-full w-full opacity-55">
      <defs><linearGradient id="sc_co" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#182a3a"/><stop offset="100%" stop-color="#3b1d28"/></linearGradient></defs>
      <rect width="600" height="120" fill="url(#sc_co)"/>
      <circle cx="490" cy="34" r="20" fill="#ff9b54" opacity="0.28"/>
      <path d="M0 98 L160 80 L280 94 L420 74 L600 96 L600 120 L0 120 Z" fill="#141e30"/>
      <rect x="435" y="42" width="12" height="44" fill="#2a223b"/>
      <polygon points="434,42 441,28 448,42" fill="#e6b44c" opacity="0.7"/>
      <path d="M0 104 Q150 98 300 104 T600 104 L600 120 L0 120 Z" fill="#0f2336"/>
    </svg>`;
  }
  if (chapterId <= 16) {
    // High Passes & Castles: Vršič ridge, Celje towers, Drava river
    return `<svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="h-full w-full opacity-55">
      <defs><linearGradient id="sc_vr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#22123c"/><stop offset="100%" stop-color="#2e1945"/></linearGradient></defs>
      <rect width="600" height="120" fill="url(#sc_vr)"/>
      <path d="M0 96 L110 38 L220 84 L350 26 L475 76 L560 44 L600 84 L600 120 L0 120 Z" fill="#140928"/>
      <rect x="103" y="28" width="14" height="14" fill="#321e54"/>
      <path d="M0 106 Q200 94 400 106 T600 102 L600 120 L0 120 Z" fill="#0c0618"/>
    </svg>`;
  }
  if (chapterId <= 20) {
    // Plečnik's Library & Ptuj: Classical colonnade arches
    return `<svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="h-full w-full opacity-55">
      <defs><linearGradient id="sc_nk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#201138"/><stop offset="100%" stop-color="#3a1929"/></linearGradient></defs>
      <rect width="600" height="120" fill="url(#sc_nk)"/>
      <rect x="60" y="24" width="14" height="84" fill="#321b52" opacity="0.7"/>
      <rect x="130" y="24" width="14" height="84" fill="#321b52" opacity="0.7"/>
      <rect x="440" y="24" width="14" height="84" fill="#321b52" opacity="0.7"/>
      <rect x="510" y="24" width="14" height="84" fill="#321b52" opacity="0.7"/>
      <rect x="0" y="102" width="600" height="18" fill="#110822"/>
    </svg>`;
  }
  // C2 Summit: Three peaks of Mount Triglav & Aljaž Tower above silver clouds
  return `<svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="h-full w-full opacity-60">
    <defs><linearGradient id="sc_tr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1a0b34"/><stop offset="55%" stop-color="#381642"/><stop offset="100%" stop-color="#5a231c"/></linearGradient></defs>
    <rect width="600" height="120" fill="url(#sc_tr)"/>
    <circle cx="470" cy="24" r="1.4" fill="#ffd67a"/><circle cx="535" cy="18" r="1.6" fill="#fff2cc"/><circle cx="385" cy="30" r="1.2" fill="#ffd67a"/>
    <path d="M0 105 L140 62 L245 88 L355 48 L430 68 L480 28 L530 68 L600 88 L600 120 L0 120 Z" fill="#130724"/>
    <rect x="476" y="19" width="8" height="10" rx="1" fill="#ffd67a" opacity="0.85"/>
    <polygon points="475,19 480,13 485,19" fill="#ff9b54"/>
    <ellipse cx="180" cy="108" rx="140" ry="14" fill="#f5efe6" opacity="0.08"/>
    <ellipse cx="440" cy="106" rx="170" ry="14" fill="#ffd67a" opacity="0.08"/>
  </svg>`;
}

export const HERO_BANNER_SVG = `<svg viewBox="0 0 400 118" xmlns="http://www.w3.org/2000/svg" class="w-full h-full object-cover">
  <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2d174d"/><stop offset="55%" stop-color="#1a0d30"/><stop offset="100%" stop-color="#3d1a16"/></linearGradient></defs>
  <rect width="400" height="118" fill="url(#g2)"/>
  <circle cx="325" cy="30" r="22" fill="#e6b44c" opacity="0.24"/>
  <polygon points="0,94 90,38 190,94" fill="#130824"/>
  <polygon points="130,94 240,28 360,94" fill="#1d0e36"/>
  <rect x="225" y="18" width="30" height="15" fill="#e6b44c" rx="2"/>
  <rect x="236" y="9" width="8" height="10" fill="#d4521c"/>
  <rect x="0" y="92" width="400" height="26" fill="#0b0614"/>
  <text x="20" y="42" fill="#f5efe6" font-family="Georgia,serif" font-size="18" font-weight="bold">Slovenščina A1 → C2</text>
  <text x="20" y="62" fill="#e6b44c" font-family="sans-serif" font-size="11.5">Structured Courses, Branching Conversations &amp; Story Mode</text>
</svg>`;
