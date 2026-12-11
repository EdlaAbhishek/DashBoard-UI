import { RefObject } from 'react';
import { ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { STATUS_META, TRACKS } from '@/data/cues';
import { CueStatus, FilterState, StudioTrack } from '@/types/studio';
import { Segmented } from '@/components/ui/corbel-primitives';

interface FilterToolbarProps {
  counts: {
    all: number;
    active: number;
    delivered: number;
  };
  filters: FilterState;
  searchRef: RefObject<HTMLInputElement | null>;
  onChangePhase: (phase: FilterState['phase']) => void;
  onChangeStatus: (status: FilterState['status']) => void;
  onChangeTrack: (track: FilterState['track']) => void;
  onChangeQuery: (query: string) => void;
  onResetFilters: () => void;
}

const PHASE_ITEMS: { id: FilterState['phase']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'In Pipeline' },
  { id: 'delivered', label: 'Delivered' },
];

const STATUS_OPTIONS: CueStatus[] = ['in-progress', 'queued', 'needs-fix', 'approved'];

export function FilterToolbar({
  counts,
  filters,
  searchRef,
  onChangePhase,
  onChangeStatus,
  onChangeTrack,
  onChangeQuery,
  onResetFilters,
}: FilterToolbarProps) {
  const hasActiveFilters =
    filters.phase !== 'all' ||
    filters.status !== 'all' ||
    filters.track !== 'all' ||
    filters.query.trim().length > 0;

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cb-line)] px-5 py-4 max-sm:px-4"
      role="search"
      aria-label="Filter shots and audio cues"
    >
      <Segmented<FilterState['phase']>
        label="Show cues"
        value={filters.phase}
        onChange={onChangePhase}
        items={PHASE_ITEMS}
        counts={counts}
      />

      <div className="flex flex-1 flex-wrap items-center justify-end gap-2 max-sm:w-full max-sm:justify-start">
        <div className="relative min-w-[190px] max-w-[260px] flex-1 max-sm:min-w-full">
          <Search
            size={15}
            className="cb-faint pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            ref={searchRef}
            type="text"
            className="cb-input pl-9 pr-8 text-[13.5px]"
            value={filters.query}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="Search shots, cues, prompts..."
            aria-label="Search shots, cues, or prompts"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChangeQuery('')}
              aria-label="Clear search"
              className="cb-muted absolute right-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full hover:bg-[var(--cb-well)]"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="relative inline-flex items-center">
          <select
            className="cb-select"
            value={filters.status}
            onChange={(e) => onChangeStatus(e.target.value as 'all' | CueStatus)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {STATUS_META[st].label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="cb-faint pointer-events-none absolute right-3"
            aria-hidden="true"
          />
        </div>

        <div className="relative inline-flex items-center">
          <select
            className="cb-select"
            value={filters.track}
            onChange={(e) => onChangeTrack(e.target.value as 'all' | StudioTrack)}
            aria-label="Filter by studio track"
          >
            <option value="all">All tracks</option>
            {TRACKS.map((track) => (
              <option key={track} value={track}>
                {track}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="cb-faint pointer-events-none absolute right-3"
            aria-hidden="true"
          />
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="cb-btn cb-btn-ghost cb-btn-sm"
            onClick={onResetFilters}
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}
