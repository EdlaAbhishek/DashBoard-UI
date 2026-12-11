import { STATUS_META } from '@/data/releases';
import { ReleaseStatus } from '@/types/release';

const TONE: Record<ReleaseStatus, { bg: string; fg: string; dot: string }> = {
  'in-progress': {
    bg: 'var(--cb-warn-soft)',
    fg: 'var(--cb-warn)',
    dot: 'var(--cb-warn)',
  },
  upcoming: {
    bg: 'var(--cb-primary-soft)',
    fg: 'var(--cb-primary-ink)',
    dot: 'var(--cb-primary)',
  },
  delayed: {
    bg: 'var(--cb-down-soft)',
    fg: 'var(--cb-down)',
    dot: 'var(--cb-down)',
  },
  released: {
    bg: 'var(--cb-up-soft)',
    fg: 'var(--cb-up)',
    dot: 'var(--cb-up)',
  },
};

export function StatusPill({ status }: { status: ReleaseStatus }) {
  const tone = TONE[status];
  return (
    <span
      className="inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[12px] font-semibold"
      style={{ background: tone.bg, color: tone.fg }}
    >
      <span
        className={`h-[7px] w-[7px] flex-none rounded-full ${status === 'in-progress' ? 'cb-ping relative' : ''}`}
        style={{ background: tone.dot }}
        aria-hidden="true"
      />
      <span>{STATUS_META[status].label}</span>
    </span>
  );
}
