import { RefObject } from 'react';
import { ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { PLATFORMS, STATUS_META } from '@/data/releases';
import { FilterState, ReleasePlatform, ReleaseStatus } from '@/types/release';
import { Segmented } from '@/components/ui/corbel-primitives';

interface FilterToolbarProps {
  counts: {
    all: number;
    upcoming: number;
    past: number;
  };
  filters: FilterState;
  searchRef: RefObject<HTMLInputElement | null>;
  onChangeHorizon: (horizon: FilterState['horizon']) => void;
  onChangeStatus: (status: FilterState['status']) => void;
  onChangePlatform: (platform: FilterState['platform']) => void;
  onChangeQuery: (query: string) => void;
  onResetFilters: () => void;
}

const HORIZON_ITEMS: { id: FilterState['horizon']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past' },
];

const STATUS_OPTIONS: ReleaseStatus[] = [
  'in-progress',
  'upcoming',
  'delayed',
  'released',
];

export function FilterToolbar({
  counts,
  filters,
  searchRef,
  onChangeHorizon,
  onChangeStatus,
  onChangePlatform,
  onChangeQuery,
  onResetFilters,
}: FilterToolbarProps) {
  const hasActiveFilters =
    filters.horizon !== 'all' ||
    filters.status !== 'all' ||
    filters.platform !== 'all' ||
    filters.query.trim().length > 0;

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cb-line)] px-5 py-4 max-sm:px-4"
      role="search"
      aria-label="Filter releases"
    >
      <Segmented<FilterState['horizon']>
        label="Show releases"
        value={filters.horizon}
        onChange={onChangeHorizon}
        items={HORIZON_ITEMS}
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
            placeholder="Search releases..."
            aria-label="Search releases"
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
            onChange={(e) => onChangeStatus(e.target.value as 'all' | ReleaseStatus)}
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
            value={filters.platform}
            onChange={(e) => onChangePlatform(e.target.value as 'all' | ReleasePlatform)}
            aria-label="Filter by platform"
          >
            <option value="all">All platforms</option>
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>
                {p}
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
