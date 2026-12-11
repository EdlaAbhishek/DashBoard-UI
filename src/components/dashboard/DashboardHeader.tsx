import { motion } from 'motion/react';
import { Clapperboard, Plus } from 'lucide-react';
import { PALETTES } from '@/data/dashboard';
import { PaletteId } from '@/types/studio';
import { EXPO } from '@/components/ui/corbel-primitives';

interface DashboardHeaderProps {
  palette: PaletteId;
  started: boolean;
  onSelectPalette: (palette: PaletteId) => void;
  onOpenModal: () => void;
}

export function DashboardHeader({
  palette,
  started,
  onSelectPalette,
  onOpenModal,
}: DashboardHeaderProps) {
  return (
    <motion.header
      className="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 pt-5 sm:px-6 lg:pl-[100px] lg:pr-8 lg:pt-6"
      initial={{ opacity: 0, y: -8 }}
      animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.55, ease: EXPO, delay: 0.05 }}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 flex-none place-items-center rounded-[13px] bg-[var(--cb-pill)] text-[var(--cb-on-pill)]">
          <Clapperboard size={18} strokeWidth={1.9} aria-hidden="true" />
        </span>
        <div className="grid leading-tight">
          <b className="text-[17px] font-bold tracking-[-0.02em]">Cadence</b>
          <small className="cb-muted text-[12px]">Film &amp; Music Studio</small>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <div
          className="flex items-center gap-1 rounded-full bg-[var(--cb-glass)] p-1 shadow-[inset_0_0_0_1px_var(--cb-rim)]"
          role="group"
          aria-label="Color palette"
        >
          {PALETTES.map((p) => {
            const active = palette === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPalette(p.id)}
                aria-label={`${p.label} palette`}
                aria-pressed={active}
                title={`${p.label} palette`}
                className={`grid size-7 place-items-center rounded-full transition-transform ${
                  active
                    ? 'scale-105 bg-[var(--cb-glass-3)] shadow-[0_1px_4px_rgba(0,0,0,.15)]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <span
                  className="size-3.5 rounded-full border border-black/15"
                  style={{ background: p.color }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <button type="button" className="cb-btn cb-btn-ink" onClick={onOpenModal}>
          <Plus size={16} aria-hidden="true" />
          <span>New cue</span>
        </button>
      </div>
    </motion.header>
  );
}
