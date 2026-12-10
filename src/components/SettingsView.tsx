import React, { useRef, useState } from 'react';
import { Check, ClipboardCopy, ShieldCheck } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { GUARDIAN_STAGES, TOTAL_EVOLUTION_STAGES } from '../data/mascot';
import { STORY_CHAPTERS } from '../data/stories';
import type { UserState } from '../types';
import { hasSloveneTtsVoice } from '../utils/storage';

interface SettingsViewProps {
  state: UserState;
  hasPreModBackup: boolean;
  onBackHome: () => void;
  onToggleTheme: () => void;
  onToggleLargeText: () => void;
  onToggleSound: () => void;
  onToggleSlowSpeech: () => void;
  onToggleStrictDiacritics: () => void;
  onOpenPlacement: () => void;
  onSetGoal: (goal: number) => void;
  onReplayIntro: () => void;
  onImportProgress: (data: UserState) => void;
  onToast: (msg: string) => void;
  onToggleModeratorMode: () => void;
  onSetModeratorStage: (stage: number | null) => void;
  onModeratorUnlockAllRewards: () => void;
  onModeratorUnlockAllContent: () => void;
  onRestorePreModBackup: () => void;
  onPreviewEvolution: (stage: number) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  state,
  hasPreModBackup,
  onBackHome,
  onToggleTheme,
  onToggleLargeText,
  onToggleSound,
  onToggleSlowSpeech,
  onToggleStrictDiacritics,
  onOpenPlacement,
  onSetGoal,
  onReplayIntro,
  onImportProgress,
  onToast,
  onToggleModeratorMode,
  onSetModeratorStage,
  onModeratorUnlockAllRewards,
  onModeratorUnlockAllContent,
  onRestorePreModBackup,
  onPreviewEvolution,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteCode, setPasteCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const slVoiceAvailable = hasSloveneTtsVoice();

  const buildBackupPayload = () =>
    JSON.stringify({
      app: 'Slovenščina Academy',
      version: 2,
      exportedAt: new Date().toISOString(),
      progress: state,
    });

  const handleExport = () => {
    const blob = new Blob(
      [JSON.stringify(JSON.parse(buildBackupPayload()), null, 2)],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'slovenscina-academy-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    onToast('Progress backup exported.');
  };

  const handleCopyBackupCode = async () => {
    try {
      const jsonStr = buildBackupPayload();
      const encoded = btoa(unescape(encodeURIComponent(jsonStr)));
      await navigator.clipboard.writeText(encoded);
      setCopiedCode(true);
      onToast('📋 Backup code copied to clipboard — keep it safe to restore on any browser!');
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      onToast('Could not copy automatically — use Export Progress JSON instead.');
    }
  };

  const handleRestoreFromCode = () => {
    try {
      const trimmed = pasteCode.trim();
      if (!trimmed) return;
      const decoded = trimmed.startsWith('{')
        ? trimmed
        : decodeURIComponent(escape(atob(trimmed)));
      const parsed = JSON.parse(decoded);
      const imported = parsed.progress || parsed;
      if (!imported || typeof imported !== 'object' || !imported.done || !imported.days) {
        throw new Error('This backup code is not valid.');
      }
      onImportProgress({ ...state, ...imported });
      setPasteCode('');
      setPasteOpen(false);
      onToast('Progress restored from backup code.');
    } catch (err) {
      onToast('Could not restore code: ' + (err as Error).message);
    }
  };

  const handleDownloadStandaloneHtml = async () => {
    try {
      let blob: Blob | null = null;
      if (window.location.protocol !== 'file:') {
        const res = await fetch('/slovenscina-academy.html');
        if (res.ok) {
          const text = await res.text();
          if (text.includes('id="root"') && !text.includes('/src/main.tsx')) {
            blob = new Blob([text], { type: 'text/html;charset=utf-8' });
          }
        }
      }
      if (!blob) {
        const clone = document.documentElement.cloneNode(true) as HTMLElement;
        const clonedRoot = clone.querySelector('#root');
        if (clonedRoot) clonedRoot.innerHTML = '';
        blob = new Blob([`<!doctype html>\n${clone.outerHTML}`], { type: 'text/html;charset=utf-8' });
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'slovenscina-academy.html';
      a.click();
      URL.revokeObjectURL(url);
      onToast('Downloaded slovenscina-academy.html — share it with friends!');
    } catch {
      onToast('Could not generate HTML download.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="sl text-2xl font-bold text-[var(--ink)]">Settings</h1>
          <p className="text-sm text-[var(--mut)]">Customise appearance, goals, and progress backups.</p>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[36px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)]"
        >
          ← Home
        </button>
      </div>

      <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
        <h2 className="mb-2 text-base font-bold text-[var(--ink)]">Appearance</h2>
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-3">
          <div>
            <b className="text-sm text-[var(--ink)]">Light appearance</b>
            <p className="text-xs text-[var(--mut)]">Use a brighter, paper-like colour palette.</p>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)]"
          >
            {state.lightTheme ? '☀ On' : '🌙 Off'}
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 pt-3">
          <div>
            <b className="text-sm text-[var(--ink)]">Larger text</b>
            <p className="text-xs text-[var(--mut)]">Increase the size of learning text and interface labels.</p>
          </div>
          <button
            type="button"
            onClick={onToggleLargeText}
            className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)]"
          >
            {state.largeText ? 'On ✓' : 'Off'}
          </button>
        </div>
      </section>

      <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
        <h2 className="mb-2 text-base font-bold text-[var(--ink)]">Learning Experience</h2>
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-3">
          <div>
            <b className="text-sm text-[var(--ink)]">Sound effects</b>
            <p className="text-xs text-[var(--mut)]">Play gentle sounds for correct answers and milestones.</p>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)]"
          >
            {state.sound ? '🔊 On' : '🔇 Off'}
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-3">
          <div>
            <b className="text-sm text-[var(--ink)]">Slow pronunciation (0.75×)</b>
            <p className="text-xs text-[var(--mut)]">
              Speak Slovene words and examples more slowly across lessons.
              {!slVoiceAvailable && (
                <span className="mt-0.5 block text-[var(--gold)]">
                  Note: Your current browser has no native `sl-SI` voice installed—phonetic guides remain active on every card.
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleSlowSpeech}
            className="min-h-[34px] shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)]"
          >
            {state.slowSpeech ? '🐢 Slow On ✓' : 'Normal Speed'}
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-3">
          <div>
            <b className="text-sm text-[var(--ink)]">Require č / š / ž diacritics when typing</b>
            <p className="text-xs text-[var(--mut)]">
              Turn on at A2+ to train accurate Slovene spelling (lenient mode accepts plain c / s / z).
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleStrictDiacritics}
            className={`min-h-[34px] shrink-0 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
              state.strictDiacritics
                ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)]'
            }`}
          >
            {state.strictDiacritics ? 'Strict č/š/ž ✓' : 'Lenient'}
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-3">
          <div>
            <b className="text-sm text-[var(--ink)]">Daily learning goal</b>
            <p className="text-xs text-[var(--mut)]">Choose your target XP for each day.</p>
          </div>
          <select
            value={state.goal}
            onChange={(e) => onSetGoal(Number(e.target.value))}
            aria-label="Daily XP goal"
            className="min-h-[36px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)]"
          >
            {[20, 30, 50, 75, 100].map((g) => (
              <option key={g} value={g}>
                {g} XP
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-3">
          <div>
            <b className="text-sm text-[var(--ink)]">CEFR Level Placement Check</b>
            <p className="text-xs text-[var(--mut)]">
              {state.placementDone
                ? `Last assessed level: ${state.placementDone}. Retake anytime.`
                : '8-question quick check to jump straight to your ideal A1–C2 starting point.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPlacement}
            className="min-h-[34px] rounded-full border border-[var(--gold)]/55 bg-[var(--gold-bg)] px-3.5 text-xs font-semibold text-[var(--gold)]"
          >
            🎯 Find Level
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 pt-3">
          <div>
            <b className="text-sm text-[var(--ink)]">Welcome introduction</b>
            <p className="text-xs text-[var(--mut)]">Show Triglavček’s introduction tour again.</p>
          </div>
          <button
            type="button"
            onClick={onReplayIntro}
            className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)]"
          >
            Show again
          </button>
        </div>
      </section>

      <section className="rounded-[20px] border border-[var(--gold)]/45 bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
        <h2 className="text-base font-bold text-[var(--ink)]">Share with Friends (Offline HTML)</h2>
        <p className="mt-1 text-xs text-[var(--mut)]">
          Download the entire app as a single self-contained HTML file. Friends can double-click it in any desktop or mobile browser—no server or install required.
        </p>
        <div className="mt-3">
          <button
            type="button"
            onClick={handleDownloadStandaloneHtml}
            className="min-h-[42px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs font-semibold text-[var(--on)]"
          >
            ⬇ Download Standalone HTML (slovenscina-academy.html)
          </button>
        </div>
      </section>

      <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-3">
        <div>
          <h2 className="text-base font-bold text-[var(--ink)]">Progress Backup</h2>
          <p className="mt-1 text-xs text-[var(--mut)]">
            Progress stays locally in your browser. Export a file or copy a portable backup code anytime so you never lose multi-day Triglavček evolution progress.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopyBackupCode}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[var(--gold)]/55 bg-[var(--gold-bg)] px-4 text-xs font-semibold text-[var(--gold)]"
          >
            {copiedCode ? <Check className="h-3.5 w-3.5" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
            {copiedCode ? 'Copied Backup Code!' : 'Copy Backup Code'}
          </button>
          <button
            type="button"
            onClick={() => setPasteOpen((v) => !v)}
            className="min-h-[40px] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
          >
            {pasteOpen ? 'Cancel Paste' : 'Paste Backup Code'}
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[40px] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
          >
            ⬇ Export JSON File
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="min-h-[40px] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
          >
            ⬆ Import JSON File
          </button>
        </div>
        {pasteOpen && (
          <div className="space-y-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
            <textarea
              rows={3}
              value={pasteCode}
              onChange={(e) => setPasteCode(e.target.value)}
              placeholder="Paste your copied backup code here…"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--card)] p-2 text-xs text-[var(--ink)] focus:border-[var(--gold)] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleRestoreFromCode}
              className="min-h-[36px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-xs font-semibold text-[var(--on)]"
            >
              Restore Progress From Code
            </button>
          </div>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              try {
                const parsed = JSON.parse(String(reader.result));
                const imported = parsed.progress || parsed;
                if (!imported || typeof imported !== 'object' || !imported.done || !imported.days) {
                  throw new Error('This file is not a valid academy backup.');
                }
                onImportProgress({ ...state, ...imported });
                onToast('Progress restored successfully.');
              } catch (err) {
                onToast('Could not import: ' + (err as Error).message);
              }
            };
            reader.readAsText(file);
            e.target.value = '';
          }}
        />
      </section>

      <section className="rounded-[20px] border border-[var(--gold)]/45 bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-[var(--gold)]">
              <ShieldCheck className="h-4 w-4" />
              Moderator &amp; Testing Access
            </h2>
            <p className="mt-0.5 text-xs text-[var(--mut)]">
              Unlock all bonuses, rewards, mascot upgrades, evolution stages, and curriculum chapters for testing.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleModeratorMode}
            className={`min-h-[36px] rounded-full border px-4 text-xs font-bold transition-colors ${
              state.moderatorMode
                ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                : 'border-[var(--gold)]/55 bg-[var(--gold-bg)] text-[var(--gold)]'
            }`}
          >
            {state.moderatorMode ? 'Moderator ON ✓' : 'Enable Moderator Mode'}
          </button>
        </div>

        {state.moderatorMode && (
          <div className="mt-4 space-y-3 border-t border-[var(--line)] pt-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onModeratorUnlockAllRewards}
                className="min-h-[40px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-3.5 text-xs font-semibold text-[var(--on)]"
              >
                🎁 Grant All Upgrades, Chests &amp; +500 💎
              </button>
              <button
                type="button"
                onClick={onModeratorUnlockAllContent}
                className="min-h-[40px] flex-1 rounded-xl border border-[var(--gold)]/50 bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--gold)]"
              >
                🏆 Unlock All {MODULES.length} Modules, {STORY_CHAPTERS.length} Stories &amp; Grammar
              </button>
            </div>

            <div>
              <div className="mb-1.5 text-xs font-semibold text-[var(--ink)]">
                Test Mascot Evolution Stage:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {GUARDIAN_STAGES.map((st) => {
                  const active = state.moderatorStageOverride === st.stage;
                  return (
                    <button
                      key={st.stage}
                      type="button"
                      onClick={() => onSetModeratorStage(st.stage)}
                      className={`min-h-[32px] rounded-lg border px-2.5 text-xs font-semibold ${
                        active
                          ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                          : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                      }`}
                    >
                      Stage {st.stage} ({st.tier})
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => onSetModeratorStage(null)}
                  className={`min-h-[32px] rounded-lg border px-2.5 text-xs font-semibold ${
                    !state.moderatorStageOverride
                      ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)]'
                  }`}
                >
                  Natural Progress
                </button>
                <button
                  type="button"
                  onClick={() => onPreviewEvolution(state.moderatorStageOverride || TOTAL_EVOLUTION_STAGES)}
                  className="min-h-[32px] rounded-lg border border-[var(--gold)]/60 bg-[var(--gold-bg)] px-2.5 text-xs font-bold text-[var(--gold)] hover:brightness-110"
                >
                  ✨ Preview Awakening Ceremony
                </button>
              </div>
            </div>

            {hasPreModBackup && (
              <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
                <p className="text-xs text-[var(--mut)]">
                  Want to return to your exact learner state from before testing?
                </p>
                <button
                  type="button"
                  onClick={onRestorePreModBackup}
                  className="min-h-[34px] shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
                >
                  ↺ Restore Pre-Moderator Progress
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
