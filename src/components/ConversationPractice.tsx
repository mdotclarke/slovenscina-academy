import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Keyboard, MessageSquare, RotateCcw, Sparkles } from 'lucide-react';
import { CONVERSATION_SCENARIOS } from '../data/conversations';
import type { ConversationReplyOption, ConversationScenario, CEFRTier } from '../types';
import { fuzzyMatch, normText, stripDiacritics } from '../utils/storage';
import { AudioButton } from './AudioButton';

interface ChatMessage {
  id: string;
  who: 'npc' | 'me';
  speaker: string;
  sl: string;
  en: string;
  tone?: string;
  feedback?: string;
}

interface ConversationPracticeProps {
  completedScenarios: Record<string, boolean>;
  onCompleteScenario: (scenarioId: string, xpEarned: number) => void;
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle') => void;
}

export const ConversationPractice: React.FC<ConversationPracticeProps> = ({
  completedScenarios,
  onCompleteScenario,
  onPlayAudio,
  onPlayTone,
}) => {
  const [tierFilter, setTierFilter] = useState<'All' | CEFRTier>('All');
  const [activeScenario, setActiveScenario] = useState<ConversationScenario | null>(null);
  const [currentNodeId, setCurrentNodeId] = useState<string | null>(null);
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
  const [showTranslations, setShowTranslations] = useState<boolean>(true);
  const [pitfallCoach, setPitfallCoach] = useState<{ attempt: string; message: string } | null>(null);
  const [inputMode, setInputMode] = useState<'choices' | 'custom'>('choices');
  const [customInput, setCustomInput] = useState<string>('');
  const [triedPitfalls, setTriedPitfalls] = useState<Record<string, boolean>>({});
  const [lastEarnedXp, setLastEarnedXp] = useState<number>(25);

  const filteredScenarios = useMemo(() => {
    if (tierFilter === 'All') return CONVERSATION_SCENARIOS;
    return CONVERSATION_SCENARIOS.filter((s) => s.tier === tierFilter);
  }, [tierFilter]);

  const startScenario = (scenario: ConversationScenario) => {
    const firstNode = scenario.nodes[scenario.startNodeId];
    setActiveScenario(scenario);
    setCurrentNodeId(scenario.startNodeId);
    setChatLog([
      {
        id: 'start-' + firstNode.id,
        who: 'npc',
        speaker: firstNode.speaker,
        sl: firstNode.npcSl,
        en: firstNode.npcEn,
      },
    ]);
    setPitfallCoach(null);
    setInputMode('choices');
    setCustomInput('');
    setTriedPitfalls({});
  };

  const exitScenario = () => {
    setActiveScenario(null);
    setCurrentNodeId(null);
    setChatLog([]);
    setPitfallCoach(null);
  };

  const advanceConversation = (
    userSl: string,
    userEn: string,
    tone: string,
    feedback: string,
    nextNodeId?: string,
    npcReactionSl?: string,
    npcReactionEn?: string
  ) => {
    if (!activeScenario || !currentNodeId) return;
    const currentNode = activeScenario.nodes[currentNodeId];
    const userMsg: ChatMessage = {
      id: `me-${Date.now()}-${Math.random()}`,
      who: 'me',
      speaker: 'Vi (You)',
      sl: userSl,
      en: userEn,
      tone,
      feedback,
    };

    const nextLog = [...chatLog, userMsg];

    if (nextNodeId && activeScenario.nodes[nextNodeId]) {
      const nextNode = activeScenario.nodes[nextNodeId];
      // Show tailored reaction to what the user just said (without repeating the exact previous prompt)
      const npcSl = npcReactionSl || nextNode.npcSl;
      const npcEn = npcReactionEn || nextNode.npcEn;
      nextLog.push({
        id: `npc-${nextNodeId}-${Date.now()}`,
        who: 'npc',
        speaker: nextNode.speaker,
        sl: npcSl,
        en: npcEn,
      });
      setChatLog(nextLog);
      setCurrentNodeId(nextNodeId);
    } else {
      if (npcReactionSl) {
        nextLog.push({
          id: `npc-end-${Date.now()}`,
          who: 'npc',
          speaker: currentNode.speaker,
          sl: npcReactionSl,
          en: npcReactionEn || '',
        });
      }
      setChatLog(nextLog);
      setCurrentNodeId(null);
      const isReplay = !!completedScenarios[activeScenario.id];
      const earned = isReplay ? 10 : 25;
      setLastEarnedXp(earned);
      onCompleteScenario(activeScenario.id, earned);
    }

    setPitfallCoach(null);
    setCustomInput('');
    onPlayTone('correct');
  };

  const handleSelectReply = (opt: ConversationReplyOption) => {
    if (!opt.isNatural) {
      onPlayTone('gentle');
      setTriedPitfalls((prev) => ({ ...prev, [opt.id]: true }));
      setPitfallCoach({
        attempt: opt.sl,
        message: opt.feedback,
      });
      return;
    }

    advanceConversation(
      opt.sl,
      opt.en,
      opt.tone,
      opt.feedback,
      opt.nextNodeId,
      opt.npcReactionSl,
      opt.npcReactionEn
    );
  };

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeScenario || !currentNodeId) return;
    const trimmed = customInput.trim();
    if (!trimmed) return;

    const node = activeScenario.nodes[currentNodeId];
    const cleanInput = stripDiacritics(normText(trimmed));

    // 1. Check exact/fuzzy match against any natural reply option
    const naturalReplies = node.replies.filter((r) => r.isNatural);
    const exactOrFuzzy = naturalReplies.find((r) => fuzzyMatch(trimmed, r.sl));
    if (exactOrFuzzy) {
      advanceConversation(
        trimmed,
        exactOrFuzzy.en,
        exactOrFuzzy.tone,
        exactOrFuzzy.feedback,
        exactOrFuzzy.nextNodeId,
        exactOrFuzzy.npcReactionSl,
        exactOrFuzzy.npcReactionEn
      );
      return;
    }

    // 2. Check custom keyword matchers for natural freeform Slovene variations
    if (node.customMatchers) {
      for (const m of node.customMatchers) {
        const minReq = m.minMatches || 1;
        const hits = m.keywords.filter((kw) => cleanInput.includes(stripDiacritics(kw.toLowerCase()))).length;
        if (hits >= minReq) {
          advanceConversation(
            trimmed,
            `Matched intent (${m.sampleSl})`,
            'Custom reply',
            m.feedback,
            m.nextNodeId,
            m.npcReactionSl,
            m.npcReactionEn
          );
          return;
        }
      }
    }

    // 3. Check token overlap against natural replies (>= 50% meaningful words)
    const inputWords = cleanInput.split(' ').filter((w) => w.length >= 3);
    for (const r of naturalReplies) {
      const targetWords = stripDiacritics(normText(r.sl)).split(' ').filter((w) => w.length >= 3);
      const overlap = inputWords.filter((w) => targetWords.includes(w)).length;
      if (inputWords.length >= 2 && overlap >= Math.max(2, Math.ceil(targetWords.length * 0.45))) {
        advanceConversation(
          trimmed,
          r.en,
          'Custom reply',
          `Understood! Standard phrasing: "${r.sl}" — ${r.feedback}`,
          r.nextNodeId,
          r.npcReactionSl,
          r.npcReactionEn
        );
        return;
      }
    }

    // 4. Helpful coaching if unrecognized or too short
    onPlayTone('gentle');
    const suggestions =
      node.suggestedPatterns && node.suggestedPatterns.length
        ? node.suggestedPatterns.join(' / ')
        : naturalReplies
            .slice(0, 2)
            .map((r) => r.sl)
            .join(' / ');
    setPitfallCoach({
      attempt: trimmed,
      message: `Your conversation partner didn’t quite catch that in this context. Try including key Slovene words like: ${suggestions}`,
    });
  };

  if (!activeScenario) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-[var(--mut)]">
              Branching, multi-turn dialogues where your choices shape how the conversation unfolds—no repetitive gap-fills.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter scenarios by CEFR level">
            {(['All', 'A1', 'A2', 'B1', 'B2'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`min-h-[36px] rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                  tierFilter === tier
                    ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                    : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {filteredScenarios.map((sc) => {
            const isDone = !!completedScenarios[sc.id];
            const turnCount = Object.keys(sc.nodes).length;
            return (
              <div
                key={sc.id}
                className={`flex flex-col justify-between rounded-[20px] border p-4 shadow-[var(--shadow)] transition-colors ${
                  isDone ? 'border-[var(--ok)]/40 bg-[var(--card)]' : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--gold)]/60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] text-2xl">
                        {sc.e}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[var(--mut)]">
                          <span className="font-bold text-[var(--gold)]">{sc.lvl}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{turnCount} dialogue nodes</span>
                          {isDone && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[var(--ok)]">Completed</span>
                            </>
                          )}
                        </div>
                        <h2 className="mt-0.5 text-base font-bold text-[var(--ink)]">{sc.t}</h2>
                        <p className="sl text-xs text-[var(--mut)]">{sc.slTitle}</p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[var(--mut)]">{sc.intro}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3">
                  <span className="text-xs text-[var(--mut)]">{sc.partnerRole}</span>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="min-h-[38px] rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs font-semibold text-[var(--on)] shadow-sm transition-opacity hover:opacity-95 whitespace-nowrap"
                  >
                    {isDone ? 'Practice Again →' : 'Start Conversation →'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const currentNode = currentNodeId ? activeScenario.nodes[currentNodeId] : null;
  const isFinished = !currentNode;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={exitScenario}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Scenarios
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTranslations((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-medium text-[var(--ink)] hover:border-[var(--gold)]"
          >
            {showTranslations ? <EyeOff className="h-3.5 w-3.5 text-[var(--gold)]" /> : <Eye className="h-3.5 w-3.5 text-[var(--gold)]" />}
            {showTranslations ? 'Hide English' : 'Show English'}
          </button>
          <button
            type="button"
            onClick={() => startScenario(activeScenario)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-medium text-[var(--ink)] hover:border-[var(--gold)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
        </div>
      </div>

      <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--mut)]">
              <span className="font-bold text-[var(--gold)]">{activeScenario.lvl}</span>
              <span aria-hidden="true">·</span>
              <span>{activeScenario.setting}</span>
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-[var(--ink)]">
              {activeScenario.e} {activeScenario.t}
            </h2>
          </div>
          <span className="text-xs font-medium text-[var(--mut)] tabular-nums">
            {chatLog.filter((m) => m.who === 'me').length} turns spoken
          </span>
        </div>

        {/* Live Dialogue Thread */}
        <div className="my-4 flex flex-col gap-3" aria-live="polite">
          {chatLog.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[88%] rounded-2xl px-4 py-3 animate-fadeIn ${
                msg.who === 'npc'
                  ? 'self-start rounded-bl-sm border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)]'
                  : 'self-end rounded-br-sm bg-[var(--acc)] text-[var(--on)]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${msg.who === 'npc' ? 'text-[var(--gold)]' : 'text-[var(--on)]/80'}`}>
                  {msg.speaker}
                  {msg.tone ? ` · ${msg.tone}` : ''}
                </span>
                <AudioButton text={msg.sl} onPlay={onPlayAudio} compact />
              </div>
              <p className="sl mt-1 text-base font-semibold leading-snug" lang="sl">
                {msg.sl}
              </p>
              {showTranslations && msg.en && (
                <p className={`mt-1 text-xs ${msg.who === 'npc' ? 'text-[var(--mut)]' : 'text-[var(--on)]/85'}`}>
                  {msg.en}
                </p>
              )}
              {msg.feedback && (
                <p className="mt-2 rounded-lg bg-black/20 px-2.5 py-1.5 text-xs text-[var(--on)]/95">
                  {msg.feedback}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Active Turn Response Deck */}
        {!isFinished && currentNode && (
          <div className="mt-4 border-t border-[var(--line)] pt-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[var(--ink)]">Choose how to respond</h3>
                {currentNode.contextTip && (
                  <p className="mt-0.5 text-xs text-[var(--gold)]">{currentNode.contextTip}</p>
                )}
              </div>

              <div className="flex rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setInputMode('choices');
                    setPitfallCoach(null);
                  }}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                    inputMode === 'choices' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Guided Choices
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputMode('custom');
                    setPitfallCoach(null);
                  }}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                    inputMode === 'custom' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Keyboard className="h-3.5 w-3.5" />
                  Type Your Reply
                </button>
              </div>
            </div>

            {pitfallCoach && (
              <div className="mb-3 rounded-xl border border-[var(--gold)]/45 bg-[var(--gold-bg)] p-3 text-sm animate-fadeIn">
                <div className="font-bold text-[var(--gold)]">Coach’s Tip — Let’s refine that reply</div>
                <p className="mt-0.5 text-xs text-[var(--mut)]">
                  You tried: <span className="sl font-semibold text-[var(--ink)]">“{pitfallCoach.attempt}”</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">{pitfallCoach.message}</p>
              </div>
            )}

            {inputMode === 'choices' ? (
              <div className="space-y-2.5">
                {currentNode.replies.map((opt) => {
                  const alreadyTriedPitfall = !!triedPitfalls[opt.id];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectReply(opt)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                        alreadyTriedPitfall
                          ? 'border-[var(--bad)]/40 bg-[var(--bad-bg)] opacity-75'
                          : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--gold)] hover:bg-[var(--card)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="sl text-base font-semibold text-[var(--ink)]" lang="sl">
                          {opt.sl}
                        </span>
                        <span className="shrink-0 text-[11px] font-semibold text-[var(--gold)]">
                          {opt.tone}
                        </span>
                      </div>
                      {showTranslations && (
                        <div className="mt-1 text-xs text-[var(--mut)]">{opt.en}</div>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <form onSubmit={handleSubmitCustom} className="space-y-2.5">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Write your Slovene response…"
                  aria-label="Write your Slovene response"
                  className="sl min-h-[46px] w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-base text-[var(--ink)]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-[var(--mut)]">Accents:</span>
                    {['č', 'š', 'ž', 'Č', 'Š', 'Ž'].map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setCustomInput((prev) => prev + ch)}
                        className="sl h-8 min-w-[34px] rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] px-2 text-sm font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-5 text-sm font-semibold text-[var(--on)]"
                  >
                    Send Reply
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Post-Conversation Summary & Takeaways */}
        {isFinished && (
          <div className="mt-4 space-y-4 border-t border-[var(--line)] pt-4 animate-fadeIn">
            <div className="rounded-2xl border border-[var(--ok)]/40 bg-[var(--ok-bg)] p-4">
              <div className="flex items-center gap-2 text-[var(--ok)] font-bold">
                <CheckCircle2 className="h-5 w-5" />
                Conversation Complete! (+{lastEarnedXp} XP)
              </div>
              <p className="mt-1 text-sm text-[var(--ink)]">
                You navigated the full dialogue naturally. Try replaying with a different choice branch or test yourself with English hidden!
              </p>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-[var(--gold)]">
                <Sparkles className="h-4 w-4" />
                Key Conversational Takeaways
              </h3>
              <div className="space-y-2">
                {activeScenario.takeaways.map((tk, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3"
                  >
                    <div>
                      <div className="sl text-sm font-bold text-[var(--ink)]" lang="sl">
                        {tk.sl}
                      </div>
                      <div className="text-xs text-[var(--mut)]">
                        {tk.en} · {tk.note}
                      </div>
                    </div>
                    <AudioButton text={tk.sl} onPlay={onPlayAudio} compact />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => startScenario(activeScenario)}
                className="min-h-[44px] flex-1 rounded-xl border border-[var(--gold)]/50 px-4 text-sm font-semibold text-[var(--gold)] hover:bg-[var(--gold-bg)]"
              >
                Replay (Try Another Branch)
              </button>
              <button
                type="button"
                onClick={exitScenario}
                className="min-h-[44px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
              >
                Choose Another Conversation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
