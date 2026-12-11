import { STATUS_META } from '@/data/cues';
import { CueStatus } from '@/types/studio';

const TONE: Record<CueStatus, { bg: string; fg: string; dot: string }> = {
  'in-progress': {
    bg: 'var(--cb-warn-soft)',
    fg: 'var(--cb-warn)',
    dot: 'var(--cb-warn)',
  },
  queued: {
    bg: 'var(--cb-primary-soft)',
    fg: 'var(--cb-primary-ink)',
    dot: 'var(--cb-primary)',
  },
  'needs-fix': {
    bg: 'var(--cb-down-soft)',
    fg: 'var(--cb-down)',
    dot: 'var(--cb-down)',
  },
  approved: {
    bg: 'var(--cb-up-soft)',
    fg: 'var(--cb-up)',
    dot: 'var(--cb-up)',
  },
};

export function StatusPill({ status }: { status: CueStatus }) {
  const tone = TONE[status];
  return (
    <span
      className="inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[12px] font-semibold"
      style={{ background: tone.bg, color: tone.fg }}
    >
      <span
        className={`size-[7px] flex-none rounded-full ${status === 'in-progress' ? 'cb-ping relative' : ''}`}
        style={{ background: tone.dot }}
        aria-hidden="true"
      />
      <span>{STATUS_META[status].label}</span>
    </span>
  );
}
