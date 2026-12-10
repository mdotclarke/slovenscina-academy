import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { GENDER_LABELS, MODULES, STORIES } from '../data/curriculum';
import { STORY_CHAPTERS } from '../data/stories';
import {
  ALL_DICTIONARY_ENTRIES,
  getExposedDictionaryEntries,
  normalizeSloveneSearch,
  type DictionaryRefEntry,
  type DictionarySourceType,
  type ExposedDictionaryItem,
  type MasteryStatus,
  type WordEntry,
} from '../data/wordDictionary';
import type { CEFRTier, UserState } from '../types';
import { AudioButton } from './AudioButton';

const SLOVENE_ALPHABET = [
  'A', 'B', 'C', 'Č', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L',
  'M', 'N', 'O', 'P', 'R', 'S', 'Š', 'T', 'U', 'V', 'Z', 'Ž',
] as const;

const CEFR_TIERS: CEFRTier[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function getSloveneInitial(word: string): string {
  const upper = word.trim().toLocaleUpperCase('sl');
  if (!upper) return '';
  const ch = upper[0];
  if ((SLOVENE_ALPHABET as readonly string[]).includes(ch)) return ch;
  const plain = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return (SLOVENE_ALPHABET as readonly string[]).includes(plain) ? plain : '';
}

function getStatusDisplay(status: MasteryStatus): { label: string; colorClass: string } {
  switch (status) {
    case 'mastered':
      return { label: 'Mastered', colorClass: 'text-[var(--ok)]' };
    case 'weak':
      return { label: 'Needs review', colorClass: 'text-[#ff9b54]' };
    case 'practising':
      return { label: 'Practising', colorClass: 'text-[var(--gold)]' };
    case 'saved':
      return { label: 'Saved', colorClass: 'text-[#8ec5ff]' };
    default:
      return { label: 'Seen in story', colorClass: 'text-[var(--mut)]' };
  }
}

interface DictionaryViewProps {
  mode: 'learnt' | 'dictionary';
  state: UserState;
  onChangeMode: (next: 'learnt' | 'dictionary') => void;
  onPlayAudio: (text: string) => void;
  onBookmarkWord: (word: string, entry: WordEntry) => void;
  onOpenModule: (moduleId: number) => void;
  onOpenStory: (chapterId: number) => void;
  onQuizEntries?: (entries: DictionaryRefEntry[]) => void;
}

interface DisplayRow {
  entry: DictionaryRefEntry;
  exposed?: ExposedDictionaryItem;
}

export const DictionaryView: React.FC<DictionaryViewProps> = ({
  mode,
  state,
  onChangeMode,
  onPlayAudio,
  onBookmarkWord,
  onOpenModule,
  onOpenStory,
  onQuizEntries,
}) => {
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'All' | CEFRTier | 'Core'>('All');
  const [sourceFilter, setSourceFilter] = useState<'All' | DictionarySourceType>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | MasteryStatus>('All');
  const [letterFilter, setLetterFilter] = useState<string>('All');
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(80);

  const exposedItems = useMemo(() => getExposedDictionaryEntries(state), [state]);

  const exposedByKey = useMemo(() => {
    const map = new Map<string, ExposedDictionaryItem>();
    for (const item of exposedItems) map.set(item.entry.key, item);
    return map;
  }, [exposedItems]);

  const statusCounts = useMemo(() => {
    let mastered = 0;
    let practising = 0;
    let weak = 0;
    for (const it of exposedItems) {
      if (it.status === 'mastered') mastered++;
      else if (it.status === 'weak') weak++;
      else practising++;
    }
    return { total: exposedItems.length, mastered, practising, weak };
  }, [exposedItems]);

  const basePool: DisplayRow[] = useMemo(() => {
    if (mode === 'learnt') {
      return exposedItems.map((it) => ({ entry: it.entry, exposed: it }));
    }
    return ALL_DICTIONARY_ENTRIES.map((entry) => ({
      entry,
      exposed: exposedByKey.get(entry.key),
    }));
  }, [mode, exposedItems, exposedByKey]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const row of basePool) {
      const init = getSloveneInitial(row.entry.sl);
      if (init) set.add(init);
    }
    return set;
  }, [basePool]);

  const filteredRows = useMemo(() => {
    const normQuery = normalizeSloveneSearch(query);

    return basePool.filter(({ entry, exposed }) => {
      if (mode === 'learnt' && statusFilter !== 'All') {
        if (statusFilter === 'practising') {
          if (!exposed || (exposed.status !== 'practising' && exposed.status !== 'exposed' && exposed.status !== 'saved')) {
            return false;
          }
        } else if (exposed?.status !== statusFilter) {
          return false;
        }
      }

      if (tierFilter === 'Core') {
        if (entry.tier) return false;
      } else if (tierFilter !== 'All') {
        if (entry.tier !== tierFilter) return false;
      }

      if (sourceFilter !== 'All') {
        if (!entry.sources.some((s) => s.type === sourceFilter)) return false;
      }

      if (letterFilter !== 'All') {
        if (getSloveneInitial(entry.sl) !== letterFilter) return false;
      }

      if (normQuery) {
        const haySl = normalizeSloveneSearch(entry.sl);
        const hayEn = normalizeSloveneSearch(entry.en);
        const hayBase = entry.base ? normalizeSloveneSearch(entry.base) : '';
        const hayEx = entry.exampleSl ? normalizeSloveneSearch(entry.exampleSl) : '';
        if (
          !haySl.includes(normQuery) &&
          !hayEn.includes(normQuery) &&
          !hayBase.includes(normQuery) &&
          !hayEx.includes(normQuery)
        ) {
          return false;
        }
      }

      return true;
    });
  }, [basePool, mode, statusFilter, tierFilter, sourceFilter, letterFilter, query]);

  const shownRows = useMemo(() => filteredRows.slice(0, visibleLimit), [filteredRows, visibleLimit]);
  const hasFiltersActive =
    query.trim().length > 0 ||
    tierFilter !== 'All' ||
    sourceFilter !== 'All' ||
    letterFilter !== 'All' ||
    statusFilter !== 'All';

  const resetFilters = () => {
    setQuery('');
    setTierFilter('All');
    setSourceFilter('All');
    setStatusFilter('All');
    setLetterFilter('All');
    setVisibleLimit(80);
  };

  const savedMap = state.savedWords || {};

  return (
    <div className="space-y-4">
      {/* Header + Mastery Breakdown for Learnt Mode */}
      <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="sl text-lg font-bold text-[var(--ink)]">
              {mode === 'learnt' ? 'Learnt & Exposed Words' : 'Slovene–English Reference Dictionary'}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--mut)]">
              {mode === 'learnt'
                ? 'Every word and expression you have encountered across completed lessons, stories, readings, and saved bookmarks.'
                : `Complete searchable index of ${ALL_DICTIONARY_ENTRIES.length} Slovene words & expressions across all ${MODULES.length} modules, ${STORY_CHAPTERS.length} stories, and ${STORIES.length} readings.`}
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-1">
            <button
              type="button"
              onClick={() => {
                onChangeMode('learnt');
                setVisibleLimit(80);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'learnt'
                  ? 'bg-[var(--acc)] text-[var(--on)]'
                  : 'text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              Learnt ({exposedItems.length})
            </button>
            <button
              type="button"
              onClick={() => {
                onChangeMode('dictionary');
                setStatusFilter('All');
                setVisibleLimit(80);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'dictionary'
                  ? 'bg-[var(--acc)] text-[var(--on)]'
                  : 'text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              All Words ({ALL_DICTIONARY_ENTRIES.length})
            </button>
          </div>
        </div>

        {/* Mastery Status Filter Cards (Learnt Mode) */}
        {mode === 'learnt' && exposedItems.length > 0 && (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(
              [
                { id: 'All', label: 'All Exposed', count: statusCounts.total, tone: 'text-[var(--ink)]' },
                { id: 'mastered', label: 'Mastered', count: statusCounts.mastered, tone: 'text-[var(--ok)]' },
                { id: 'practising', label: 'In Progress', count: statusCounts.practising, tone: 'text-[var(--gold)]' },
                { id: 'weak', label: 'Needs Review', count: statusCounts.weak, tone: 'text-[#ff9b54]' },
              ] as const
            ).map((card) => {
              const active = statusFilter === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(card.id);
                    setVisibleLimit(80);
                  }}
                  className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-[var(--gold)] bg-[var(--gold-bg)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--gold)]/60'
                  }`}
                >
                  <div className={`text-base font-extrabold tabular-nums ${card.tone}`}>
                    {card.count}
                  </div>
                  <div className="text-[11px] font-medium text-[var(--mut)]">{card.label}</div>
                </button>
              );
            })}
          </div>
        )}

        {/* Search + CEFR + Source Filters */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--mut)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleLimit(80);
              }}
              placeholder="Search Slovene or English (c/s/z matches č/š/ž)…"
              aria-label="Search Slovene or English words"
              className="min-h-[42px] w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] pl-9 pr-9 text-sm text-[var(--ink)] placeholder:text-[var(--mut)] focus:border-[var(--gold)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[var(--mut)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* CEFR Filter */}
            <div className="flex flex-wrap items-center gap-1">
              {(['All', ...CEFR_TIERS, ...(mode === 'dictionary' ? (['Core'] as const) : [])] as const).map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTierFilter(t);
                      setVisibleLimit(80);
                    }}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      tierFilter === t
                        ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                        : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t}
                  </button>
                )
              )}
            </div>

            {/* Source Filter */}
            <div className="flex flex-wrap items-center gap-1">
              {(
                [
                  { id: 'All', label: 'All Sources' },
                  { id: 'lesson', label: 'Lessons' },
                  { id: 'story', label: 'Stories' },
                  { id: 'reading', label: 'Readings' },
                ] as const
              ).map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => {
                    setSourceFilter(src.id);
                    setVisibleLimit(80);
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    sourceFilter === src.id
                      ? 'border-[var(--acc)] bg-[var(--acc-soft)] text-[var(--ink)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </div>

          {/* A–Ž Quick Letter Jump */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setLetterFilter('All');
                setVisibleLimit(80);
              }}
              className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                letterFilter === 'All'
                  ? 'bg-[var(--acc)] text-[var(--on)]'
                  : 'bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              A–Ž
            </button>
            {SLOVENE_ALPHABET.map((letter) => {
              const hasEntries = availableLetters.has(letter);
              const active = letterFilter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  disabled={!hasEntries}
                  onClick={() => {
                    setLetterFilter(active ? 'All' : letter);
                    setVisibleLimit(80);
                  }}
                  className={`shrink-0 rounded-md px-1.5 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? 'bg-[var(--gold)] text-[#1a0d2e]'
                      : hasEntries
                      ? 'bg-[var(--bg-elev)] text-[var(--ink)] hover:text-[var(--gold)]'
                      : 'bg-transparent text-[var(--mut)] opacity-30'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--mut)]">
        <span className="tabular-nums">
          Showing <b className="text-[var(--ink)]">{shownRows.length}</b> of{' '}
          <b className="text-[var(--ink)]">{filteredRows.length}</b> matching{' '}
          {filteredRows.length === 1 ? 'word' : 'words'}
        </span>
        <div className="flex flex-wrap items-center gap-2.5">
          {hasFiltersActive && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-[var(--gold)] hover:underline"
            >
              Reset filters
            </button>
          )}
          {onQuizEntries && filteredRows.length > 0 && (
            <button
              type="button"
              onClick={() => onQuizEntries(filteredRows.map((r) => r.entry))}
              className="min-h-[30px] rounded-xl border border-[var(--gold)]/55 bg-[var(--gold-bg)] px-3 text-[11px] font-bold text-[var(--gold)] transition-colors hover:brightness-110"
            >
              🔁 Quiz Filtered ({Math.min(15, filteredRows.length)})
            </button>
          )}
        </div>
      </div>

      {/* Empty States */}
      {mode === 'learnt' && exposedItems.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[var(--line)] bg-[var(--card)] p-6 text-center shadow-[var(--shadow)] space-y-3">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--gold)]/45 bg-[var(--gold-bg)] text-[var(--gold)]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[var(--ink)]">Your Learnt Words list starts here</h3>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[var(--mut)]">
              Complete any course module, Story Mode chapter, or Reading Studio text—or tap any word to save it—and your exposed vocabulary will build automatically here with mastery tracking.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onChangeMode('dictionary')}
              className="min-h-[38px] rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs font-semibold text-[var(--on)]"
            >
              Browse Full Dictionary ({ALL_DICTIONARY_ENTRIES.length} Words)
            </button>
            <button
              type="button"
              onClick={() => onOpenModule(state.activeId || 1)}
              className="min-h-[38px] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
            >
              Start Module {state.activeId || 1} →
            </button>
          </div>
        </div>
      ) : filteredRows.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[var(--line)] bg-[var(--card)] p-6 text-center text-xs text-[var(--mut)]">
          No words match your current search or filters.{' '}
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-[var(--gold)] hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[var(--line)] rounded-[20px] border border-[var(--line)] bg-[var(--card)] shadow-[var(--shadow)]">
          {shownRows.map(({ entry, exposed }) => {
            const isExpanded = expandedKey === entry.key;
            const isSaved = !!savedMap[entry.key];
            const hasDetails =
              !!entry.exampleSl || !!entry.base || entry.sources.length > 0 || !!exposed;
            const statusInfo = exposed ? getStatusDisplay(exposed.status) : null;
            const genderLabel = entry.gender ? GENDER_LABELS[entry.gender] : '';

            return (
              <div key={entry.key} className="px-4 py-3 transition-colors hover:bg-[var(--bg-elev)]/45">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="sl text-base font-bold text-[var(--ink)]" lang="sl">
                        {entry.sl}
                      </span>
                      {entry.pron && (
                        <span className="text-xs italic text-[var(--mut)]">/{entry.pron}/</span>
                      )}
                      {(genderLabel || entry.pos) && (
                        <span className="text-[11px] text-[var(--mut)]">
                          {genderLabel || entry.pos}
                        </span>
                      )}
                      <span className="text-[11px] font-semibold text-[var(--gold)]">
                        {entry.tier || 'Core'}
                      </span>
                      {statusInfo && (
                        <span className={`text-[11px] font-semibold ${statusInfo.colorClass}`}>
                          · {statusInfo.label}
                        </span>
                      )}
                    </div>

                    <div className="mt-0.5 text-sm font-medium text-[var(--ink)]/90">
                      {entry.en}
                    </div>

                    {!isExpanded && entry.sources.length > 0 && (
                      <div className="mt-1 truncate text-[11px] text-[var(--mut)]">
                        {exposed && exposed.exposureReasons.length > 0
                          ? `Learned in: ${exposed.exposureReasons.slice(0, 2).join(' · ')}`
                          : `Source: ${entry.sources
                              .slice(0, 2)
                              .map((s) => s.label)
                              .join(' · ')}`}
                        {entry.sources.length > 2 ? ` (+${entry.sources.length - 2})` : ''}
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <AudioButton text={entry.sl} compact onPlay={onPlayAudio} />
                    <button
                      type="button"
                      onClick={() =>
                        onBookmarkWord(entry.sl, {
                          en: entry.en,
                          base: entry.base,
                          pos: entry.pos || genderLabel || undefined,
                        })
                      }
                      aria-label={isSaved ? `Remove ${entry.sl} from Wordbook` : `Save ${entry.sl} to Wordbook`}
                      title={isSaved ? 'Saved in Wordbook (click to remove)' : 'Save to personal Wordbook'}
                      className={`inline-flex h-8 items-center gap-1 rounded-full border px-2.5 text-[11px] font-semibold transition-colors ${
                        isSaved
                          ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                          : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                      <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                    {hasDetails && (
                      <button
                        type="button"
                        onClick={() => setExpandedKey(isExpanded ? null : entry.key)}
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? 'Hide word details' : 'Show word details'}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--ink)]"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-3 space-y-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-xs">
                    {entry.base && (
                      <div className="text-[var(--mut)]">
                        Dictionary base form: <b className="sl text-[var(--ink)]">{entry.base}</b>
                      </div>
                    )}

                    {entry.exampleSl && (
                      <div className="flex items-start justify-between gap-2 rounded-lg border border-[var(--line)]/70 bg-[var(--card)] px-3 py-2">
                        <div className="min-w-0">
                          <div className="sl font-semibold text-[var(--ink)]" lang="sl">
                            {entry.exampleSl}
                          </div>
                          {entry.exampleEn && (
                            <div className="mt-0.5 text-[11px] text-[var(--mut)]">
                              {entry.exampleEn}
                            </div>
                          )}
                        </div>
                        <AudioButton text={entry.exampleSl} compact onPlay={onPlayAudio} />
                      </div>
                    )}

                    {exposed && exposed.srsBox !== undefined && (
                      <div className="flex items-center gap-1.5 text-[11px] text-[var(--mut)]">
                        <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" />
                        <span>
                          Spaced-Repetition Box <b className="text-[var(--ink)]">{exposed.srsBox}/5</b>
                          {exposed.mistakeCount > 0 ? ` · ${exposed.mistakeCount} missed review(s)` : ''}
                        </span>
                      </div>
                    )}

                    {entry.sources.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[11px] font-semibold text-[var(--mut)]">Appears in:</span>
                        {entry.sources.map((src, idx) => {
                          if (src.type === 'lesson' && src.moduleId) {
                            return (
                              <button
                                key={`${src.type}-${src.moduleId}-${idx}`}
                                type="button"
                                onClick={() => onOpenModule(src.moduleId!)}
                                className="rounded-lg border border-[var(--line)] bg-[var(--card)] px-2 py-1 text-[11px] font-semibold text-[var(--gold)] hover:border-[var(--gold)]"
                              >
                                {src.label} →
                              </button>
                            );
                          }
                          if (src.type === 'story' && src.chapterId) {
                            return (
                              <button
                                key={`${src.type}-${src.chapterId}-${idx}`}
                                type="button"
                                onClick={() => onOpenStory(src.chapterId!)}
                                className="rounded-lg border border-[var(--line)] bg-[var(--card)] px-2 py-1 text-[11px] font-semibold text-[var(--gold)] hover:border-[var(--gold)]"
                              >
                                {src.label} →
                              </button>
                            );
                          }
                          return (
                            <span
                              key={`${src.type}-${idx}`}
                              className="rounded-lg border border-[var(--line)] bg-[var(--card)] px-2 py-1 text-[11px] text-[var(--mut)]"
                            >
                              {src.label}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Load More Pagination */}
      {filteredRows.length > visibleLimit && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setVisibleLimit((v) => v + 80)}
            className="min-h-[40px] rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 text-xs font-semibold text-[var(--gold)] transition-colors hover:border-[var(--gold)]"
          >
            Show 80 more ({filteredRows.length - visibleLimit} remaining)
          </button>
        </div>
      )}
    </div>
  );
};
