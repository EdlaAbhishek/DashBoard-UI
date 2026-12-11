import { Fragment } from 'react';
import { motion } from 'motion/react';
import {
  ChevronRight,
  Film,
  FilterX,
  Mic,
  Music,
  SlidersHorizontal,
} from 'lucide-react';
import { FilterState, StudioCue, StudioTrack } from '@/types/studio';
import { BACK } from '@/components/ui/corbel-primitives';
import { StatusPill } from './StatusPill';

interface CueTableProps {
  cues: StudioCue[];
  filters: FilterState;
  selectedId: string | null;
  onSelectCue: (id: string) => void;
  onResetFilters: () => void;
}

export function TrackIcon({ track }: { track: StudioTrack }) {
  switch (track) {
    case 'Film':
      return <Film size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'Music':
      return <Music size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'Voice':
      return <Mic size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'Master':
      return <SlidersHorizontal size={14} strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function CueTable({
  cues,
  filters,
  selectedId,
  onSelectCue,
  onResetFilters,
}: CueTableProps) {
  if (cues.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 px-6 py-14 text-center">
        <div className="cb-well grid size-11 place-items-center rounded-full">
          <FilterX size={18} strokeWidth={1.7} className="cb-muted" />
        </div>
        <h2 className="text-[15px] font-semibold">No shots or cues found</h2>
        <p className="cb-muted max-w-[38ch] text-[13.5px]">
          Try clearing your search or choosing another status or studio track filter.
        </p>
        <button type="button" className="cb-btn cb-btn-sm mt-1" onClick={onResetFilters}>
          Reset filters
        </button>
      </div>
    );
  }

  const activeRows: StudioCue[] = [];
  const deliveredRows: StudioCue[] = [];
  for (const item of cues) {
    if (item.phase === 'active') activeRows.push(item);
    else deliveredRows.push(item);
  }
  const showSections =
    filters.phase === 'all' && activeRows.length > 0 && deliveredRows.length > 0;

  const renderRow = (cue: StudioCue, idx: number) => (
    <motion.button
      key={cue.id}
      type="button"
      onClick={() => onSelectCue(cue.id)}
      aria-pressed={selectedId === cue.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: BACK, delay: Math.min(idx, 8) * 0.025 }}
      className={`cb-row group grid w-full grid-cols-[minmax(240px,2.4fr)_116px_165px_124px_22px] items-center gap-4 border-b border-[var(--cb-line)] px-5 py-4 text-left last:border-b-0 max-md:grid-cols-[1fr_auto] max-md:gap-x-3 max-md:gap-y-2 max-md:px-4 ${
        selectedId === cue.id ? 'is-selected' : ''
      }`}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono rounded-lg bg-[var(--cb-well)] px-2 py-0.5 text-[12px] font-semibold">
            {cue.code}
          </span>
          <span className="text-[14.5px] font-semibold tracking-[-0.01em] md:truncate">
            {cue.title}
          </span>
          <span className="cb-faint text-[12px] font-medium max-sm:hidden">
            · {cue.project}
          </span>
        </div>
        <span className="cb-muted text-[13px] md:truncate">{cue.summary}</span>
      </div>

      <div className="flex flex-col gap-0.5 max-md:hidden">
        <span className="cb-muted inline-flex items-center gap-1.5 text-[13px] font-medium">
          <TrackIcon track={cue.track} />
          <span>{cue.track}</span>
        </span>
        <span className="mono cb-faint text-[11.5px]">{cue.duration}</span>
      </div>

      <div className="flex flex-col gap-0.5 max-md:hidden">
        <span className="text-[13px] font-semibold">{cue.dateLabel}</span>
        <span className="cb-faint text-[12px]">{cue.relativeLabel}</span>
      </div>

      <div className="max-md:self-start">
        <StatusPill status={cue.status} />
      </div>

      <div className="cb-faint flex justify-end transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--cb-text)] max-md:hidden">
        <ChevronRight size={15} />
      </div>

      <div className="cb-muted col-span-2 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[12.5px] md:hidden">
        <span className="inline-flex items-center gap-1.5">
          <TrackIcon track={cue.track} />
          {cue.track}
        </span>
        <span className="mono text-[11.5px]">{cue.duration}</span>
        <span>{cue.project}</span>
        <span className="cb-faint">{cue.relativeLabel}</span>
      </div>
    </motion.button>
  );

  return (
    <div>
      <div
        className="cb-faint grid grid-cols-[minmax(240px,2.4fr)_116px_165px_124px_22px] items-center gap-4 border-b border-[var(--cb-line)] bg-[var(--cb-surface-2)] px-5 py-2.5 text-[12px] font-semibold max-md:hidden"
        aria-hidden="true"
      >
        <span>Shot / Audio Cue</span>
        <span>Track</span>
        <span>Target</span>
        <span>Status</span>
        <span />
      </div>

      <div aria-label="Shots and audio cues">
        {showSections ? (
          <Fragment>
            <div className="cb-muted flex items-center justify-between border-b border-[var(--cb-line)] bg-[var(--cb-well)] px-5 py-2.5 text-[12.5px] font-semibold max-sm:px-4">
              <span>In pipeline</span>
              <span className="cb-faint">{activeRows.length}</span>
            </div>
            {activeRows.map((item, idx) => renderRow(item, idx))}

            <div className="cb-muted flex items-center justify-between border-y border-[var(--cb-line)] bg-[var(--cb-well)] px-5 py-2.5 text-[12.5px] font-semibold max-sm:px-4">
              <span>Delivered &amp; locked</span>
              <span className="cb-faint">{deliveredRows.length}</span>
            </div>
            {deliveredRows.map((item, idx) => renderRow(item, idx))}
          </Fragment>
        ) : (
          cues.map((item, idx) => renderRow(item, idx))
        )}
      </div>
    </div>
  );
}
