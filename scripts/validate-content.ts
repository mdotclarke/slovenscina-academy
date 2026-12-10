// Checks the lesson data for broken links, impossible answers and duplicates.
// Run with `npm run check:content`; exits non-zero when it finds a problem.
import { CONVERSATION_SCENARIOS } from '../src/data/conversations';
import { STORY_CHAPTERS } from '../src/data/stories';
import { MODULES, STORIES, READING_EXTENSIONS, CASE_DRILLS } from '../src/data/curriculum';
import { VIDEO_DIALOGUES } from '../src/data/videoDialogues';
import { ALL_DICTIONARY_ENTRIES } from '../src/data/wordDictionary';
const issues: string[] = [];
const P = (s: string) => issues.push(s);
const dup = (arr: any[], name: string) => { const seen = new Map(); arr.forEach(x => seen.set(x, (seen.get(x)||0)+1)); for (const [k,v] of seen) if (v>1) P(`${name}: duplicate id ${k} x${v}`); };
dup(CONVERSATION_SCENARIOS.map(s=>s.id), 'conversations');
for (const s of CONVERSATION_SCENARIOS) {
  if (!s.nodes[s.startNodeId]) P(`conv ${s.id}: startNodeId ${s.startNodeId} missing`);
  for (const [k,n] of Object.entries(s.nodes)) {
    if (n.id !== k) P(`conv ${s.id}: node key ${k} has id ${n.id}`);
    if (!n.replies?.length) P(`conv ${s.id}/${k}: no replies`);
    dup(n.replies.map(r=>r.id), `conv ${s.id}/${k} replies`);
    for (const r of n.replies) if (r.nextNodeId && !s.nodes[r.nextNodeId]) P(`conv ${s.id}/${k}: reply ${r.id} -> missing node ${r.nextNodeId}`);
    for (const m of n.customMatchers||[]) if (m.nextNodeId && !s.nodes[m.nextNodeId]) P(`conv ${s.id}/${k}: matcher -> missing node ${m.nextNodeId}`);
  }
  // reachability
  const seen = new Set<string>(); const st=[s.startNodeId];
  while (st.length) { const id=st.pop()!; if (seen.has(id)||!s.nodes[id]) continue; seen.add(id); for (const r of s.nodes[id].replies) r.nextNodeId && st.push(r.nextNodeId); for (const m of s.nodes[id].customMatchers||[]) m.nextNodeId && st.push(m.nextNodeId); }
  for (const k of Object.keys(s.nodes)) if (!seen.has(k)) P(`conv ${s.id}: node ${k} unreachable`);
}
dup(STORY_CHAPTERS.map(c=>c.id), 'story chapters');
for (const c of STORY_CHAPTERS) c.scenes.forEach((sc: any, i) => {
  const at = `story ch${c.id} scene ${i} (${sc.type})`;
  if ('answer' in sc && typeof sc.answer === 'number' && !(sc.answer >= 0 && sc.answer < sc.options.length)) P(`${at}: answer index ${sc.answer} out of range (${sc.options.length} options)`);
  if (sc.type==='cloze' && !sc.options.includes(sc.answer)) P(`${at}: cloze answer "${sc.answer}" not in options ${JSON.stringify(sc.options)}`);
  if (sc.type==='cloze' && new Set(sc.options).size !== sc.options.length) P(`${at}: duplicate options`);
  if ((sc.type==='choice'||sc.type==='annotate'||sc.type==='morph') && new Set(sc.options).size !== sc.options.length) P(`${at}: duplicate options ${JSON.stringify(sc.options)}`);
  if (sc.type==='build') { const norm=(x:string)=>x.replace(/[.,!?¿¡]/g,'').trim().toLowerCase(); const ans = norm(sc.answer).split(/\s+/); const tiles = sc.tiles.map(norm); const pool=[...tiles]; for (const w of ans) { const j = pool.indexOf(w); if (j<0) { P(`${at}: answer word "${w}" not in tiles ${JSON.stringify(sc.tiles)} (answer "${sc.answer}")`); break;} pool.splice(j,1);} }
  if (sc.type==='dialogue' && !sc.options.some((o:any)=>o.ok)) P(`${at}: no correct dialogue option`);
  if (sc.type==='match') { if (new Set(sc.pairs.map((p:any)=>p[0])).size!==sc.pairs.length || new Set(sc.pairs.map((p:any)=>p[1])).size!==sc.pairs.length) P(`${at}: duplicate match items`); }
});
dup(MODULES.map(m=>m.id), 'modules');
MODULES.forEach((m) => { if (!m.w?.length) P(`module ${m.id}: no vocab`); if (!m.lessons?.length) P(`module ${m.id}: no lessons`); dup(m.w.map(w=>w.sl), `module ${m.id} vocab`); for (const w of m.w) if (!w.sl||!w.en) P(`module ${m.id}: empty vocab ${JSON.stringify(w)}`); });
dup(VIDEO_DIALOGUES.map(v=>v.id), 'videos');
for (const v of VIDEO_DIALOGUES) { v.questions.forEach((q,i)=>{ if(!(q.a>=0&&q.a<q.opts.length)) P(`video ${v.id} q${i}: answer out of range`); }); v.lines.forEach((l,i)=>{ if (l.speakerIdx!==0&&l.speakerIdx!==1) P(`video ${v.id} line ${i}: bad speaker`);}); }
for (const s of STORIES as any[]) { for (const q of (s.qs||s.questions||[])) { const a = q.a ?? q.answer; const o = q.o ?? q.opts ?? q.options; if (o && typeof a==='number' && !(a>=0&&a<o.length)) P(`reading ${s.id}: question answer out of range`); } }
for (const k of Object.keys(READING_EXTENSIONS)) if (!(STORIES as any[]).some(s=>String(s.id)===k)) P(`reading extension ${k}: no matching reading story`);
for (const d of CASE_DRILLS as any[]) { const o=d.o??d.opts??d.options; const a=d.a??d.answer; if (o&&typeof a==='number'&&!(a>=0&&a<o.length)) P(`case drill answer out of range ${JSON.stringify(d).slice(0,80)}`); }
const dk = ALL_DICTIONARY_ENTRIES.map(e=>e.key); dup(dk, 'dictionary keys');
console.log(`modules ${MODULES.length}, chapters ${STORY_CHAPTERS.length}, convs ${CONVERSATION_SCENARIOS.length}, videos ${VIDEO_DIALOGUES.length}, readings ${STORIES.length}, dict ${ALL_DICTIONARY_ENTRIES.length}`);
console.log(issues.length + ' issues'); console.log(issues.join('\n'));
if (issues.length) process.exit(1);
