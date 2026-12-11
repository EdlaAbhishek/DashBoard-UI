import { motion } from 'motion/react';
import { Activity, CheckCircle2, Clock, TriangleAlert, type LucideIcon } from 'lucide-react';
import { CueStatus, FilterState } from '@/types/studio';
import { BACK, Count } from '@/components/ui/corbel-primitives';

interface StatusSummaryGridProps {
  counts: Record<CueStatus, number>;
  activeStatus: FilterState['status'];
  started: boolean;
  onToggleStatus: (status: CueStatus) => void;
}

const SUMMARY_TILES: {
  status: CueStatus;
  tone: 'sky' | 'lemon' | 'coral' | 'mint';
  label: string;
  subtitle: string;
  icon: LucideIcon;
}[] = [
  {
    status: 'queued',
    tone: 'sky',
    label: 'Queued',
    subtitle: 'Ready to generate',
    icon: Clock,
  },
  {
    status: 'in-progress',
    tone: 'lemon',
    label: 'In Progress',
    subtitle: 'Rendering & mixing',
    icon: Activity,
  },
  {
    status: 'needs-fix',
    tone: 'coral',
    label: 'Needs Fix',
    subtitle: 'Artifact or sync issue',
    icon: TriangleAlert,
  },
  {
    status: 'approved',
    tone: 'mint',
    label: 'Approved',
    subtitle: 'Locked for final cut',
    icon: CheckCircle2,
  },
];

export function StatusSummaryGrid({
  counts,
  activeStatus,
  started,
  onToggleStatus,
}: StatusSummaryGridProps) {
  return (
    <section
      aria-label="Shot and cue counts by status"
      className="grid grid-cols-2 gap-4 max-sm:gap-2.5 lg:grid-cols-4"
    >
      {SUMMARY_TILES.map((tile, i) => {
        const Icon = tile.icon;
        const active = activeStatus === tile.status;
        return (
          <motion.button
            key={tile.status}
            type="button"
            onClick={() => onToggleStatus(tile.status)}
            aria-pressed={active}
            initial={{ opacity: 0, y: 16 }}
            animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, ease: BACK, delay: 0.18 + i * 0.06 }}
            className={`cb-tile cb-${tile.tone} ${active ? 'is-selected-tile' : ''} grid gap-2 px-5 py-4 max-sm:p-3.5`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="cb-muted text-[13px] font-semibold">{tile.label}</span>
              <Icon size={16} className="cb-muted" aria-hidden="true" />
            </div>
            <p className="text-[28px] font-semibold leading-none tracking-[-0.03em] max-sm:text-[24px]">
              <Count value={counts[tile.status]} started={started} delay={0.22 + i * 0.06} />
            </p>
            <span className="cb-faint truncate text-[12px]">
              {active ? 'Showing filtered · click to clear' : tile.subtitle}
            </span>
          </motion.button>
        );
      })}
    </section>
  );
}
