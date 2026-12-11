import { Fragment } from 'react';
import { motion } from 'motion/react';
import {
  ChevronRight,
  Cpu,
  FilterX,
  Globe,
  Smartphone,
  TabletSmartphone,
} from 'lucide-react';
import { FilterState, Release, ReleasePlatform } from '@/types/release';
import { StatusPill } from './StatusPill';
import { BACK } from '@/components/ui/corbel-primitives';

interface ReleaseTableProps {
  releases: Release[];
  filters: FilterState;
  selectedId: string | null;
  onSelectRelease: (id: string) => void;
  onResetFilters: () => void;
}

export function PlatformIcon({ platform }: { platform: ReleasePlatform }) {
  switch (platform) {
    case 'Web':
      return <Globe size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'API':
      return <Cpu size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'iOS':
      return <Smartphone size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'Android':
      return <TabletSmartphone size={14} strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function ReleaseTable({
  releases,
  filters,
  selectedId,
  onSelectRelease,
  onResetFilters,
}: ReleaseTableProps) {
  if (releases.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 px-6 py-14 text-center">
        <div className="cb-well grid h-11 w-11 place-items-center rounded-full">
          <FilterX size={18} strokeWidth={1.7} className="cb-muted" />
        </div>
        <h2 className="text-[15px] font-semibold">No releases found</h2>
        <p className="cb-muted max-w-[38ch] text-[13.5px]">
          Try clearing your search or choosing another status or platform filter.
        </p>
        <button type="button" className="cb-btn cb-btn-sm mt-1" onClick={onResetFilters}>
          Reset filters
        </button>
      </div>
    );
  }

  const upcomingRows: Release[] = [];
  const pastRows: Release[] = [];
  for (const item of releases) {
    if (item.horizon === 'upcoming') upcomingRows.push(item);
    else pastRows.push(item);
  }
  const showSections =
    filters.horizon === 'all' && upcomingRows.length > 0 && pastRows.length > 0;

  const renderRow = (release: Release, idx: number) => (
    <motion.button
      key={release.id}
      type="button"
      onClick={() => onSelectRelease(release.id)}
      aria-pressed={selectedId === release.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: BACK, delay: Math.min(idx, 8) * 0.025 }}
      className={`cb-row group grid w-full grid-cols-[minmax(240px,2.4fr)_104px_165px_124px_22px] items-center gap-4 border-b border-[var(--cb-line)] px-5 py-4 text-left last:border-b-0 max-md:grid-cols-[1fr_auto] max-md:gap-x-3 max-md:gap-y-2 max-md:px-4 ${
        selectedId === release.id ? 'is-selected' : ''
      }`}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono rounded-lg bg-[var(--cb-well)] px-2 py-0.5 text-[12px] font-semibold">
            {release.version}
          </span>
          <span className="text-[14.5px] font-semibold tracking-[-0.01em] md:truncate">
            {release.title}
          </span>
        </div>
        <span className="cb-muted text-[13px] md:truncate">{release.summary}</span>
      </div>

      <div className="cb-muted flex items-center gap-1.5 text-[13px] max-md:hidden">
        <PlatformIcon platform={release.platform} />
        <span>{release.platform}</span>
      </div>

      <div className="flex flex-col gap-0.5 max-md:hidden">
        <span className="text-[13px] font-semibold">{release.dateLabel}</span>
        <span className="cb-faint text-[12px]">{release.relativeLabel}</span>
      </div>

      <div className="max-md:self-start">
        <StatusPill status={release.status} />
      </div>

      <div className="cb-faint flex justify-end transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--cb-text)] max-md:hidden">
        <ChevronRight size={15} />
      </div>

      <div className="cb-muted col-span-2 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[12.5px] md:hidden">
        <span className="inline-flex items-center gap-1.5">
          <PlatformIcon platform={release.platform} />
          {release.platform}
        </span>
        <span>{release.dateLabel}</span>
        <span className="cb-faint">{release.relativeLabel}</span>
      </div>
    </motion.button>
  );

  return (
    <div>
      <div
        className="cb-faint grid grid-cols-[minmax(240px,2.4fr)_104px_165px_124px_22px] items-center gap-4 border-b border-[var(--cb-line)] bg-[var(--cb-surface-2)] px-5 py-2.5 text-[12px] font-semibold max-md:hidden"
        aria-hidden="true"
      >
        <span>Release</span>
        <span>Platform</span>
        <span>Date</span>
        <span>Status</span>
        <span />
      </div>

      <div aria-label="Releases">
        {showSections ? (
          <Fragment>
            <div className="cb-muted flex items-center justify-between border-b border-[var(--cb-line)] bg-[var(--cb-well)] px-5 py-2.5 text-[12.5px] font-semibold max-sm:px-4">
              <span>Upcoming releases</span>
              <span className="cb-faint">{upcomingRows.length}</span>
            </div>
            {upcomingRows.map((item, idx) => renderRow(item, idx))}

            <div className="cb-muted flex items-center justify-between border-y border-[var(--cb-line)] bg-[var(--cb-well)] px-5 py-2.5 text-[12.5px] font-semibold max-sm:px-4">
              <span>Past releases</span>
              <span className="cb-faint">{pastRows.length}</span>
            </div>
            {pastRows.map((item, idx) => renderRow(item, idx))}
          </Fragment>
        ) : (
          releases.map((item, idx) => renderRow(item, idx))
        )}
      </div>
    </div>
  );
}
