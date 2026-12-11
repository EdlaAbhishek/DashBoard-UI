import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { STATUS_META } from '@/data/releases';
import { Release, ReleaseStatus } from '@/types/release';
import { BACK, EXPO, Sheet } from '@/components/ui/corbel-primitives';
import { StatusPill } from './StatusPill';
import { PlatformIcon } from './ReleaseTable';

interface ReleaseInspectorProps {
  release: Release | null;
  onClose: () => void;
  onToggleChecklist: (releaseId: string, itemId: string) => void;
  onUpdateStatus: (releaseId: string, nextStatus: ReleaseStatus) => void;
}

const STEP_FLOW: ReleaseStatus[] = ['upcoming', 'in-progress', 'released'];
const ALL_STATUSES: ReleaseStatus[] = ['upcoming', 'in-progress', 'delayed', 'released'];

export function ReleaseInspector({
  release,
  onClose,
  onToggleChecklist,
  onUpdateStatus,
}: ReleaseInspectorProps) {
  const [held, setHeld] = useState<Release | null>(release);
  useEffect(() => {
    if (release) setHeld(release);
  }, [release]);

  const item = release ?? held;
  const doneCount = item ? item.checklist.filter((c) => c.done).length : 0;
  const stepIndex = item
    ? item.status === 'delayed'
      ? 1
      : Math.max(0, STEP_FLOW.indexOf(item.status))
    : 0;

  return (
    <Sheet
      open={!!release}
      onClose={onClose}
      subtitle={
        item && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mono rounded-lg bg-[var(--cb-well)] px-2 py-0.5 text-[12px] font-semibold">
              {item.version}
            </span>
            <StatusPill status={item.status} />
          </div>
        )
      }
      title={item ? item.title : 'Release details'}
      footer={
        <button type="button" className="cb-btn cb-btn-ink cb-btn-sm" onClick={onClose}>
          Done
        </button>
      }
    >
      {item && (
        <>
          <p className="cb-muted text-[14px] leading-relaxed">{item.summary}</p>

          {/* Animated progress stepper inspired by Corbel's OrderSheet */}
          <ol
            className="relative m-0 grid list-none grid-cols-3 p-0"
            aria-label={`Progress: ${STATUS_META[item.status].label}`}
          >
            <span
              className="cb-well absolute left-[16%] right-[16%] top-[13px] h-[3px] rounded-full"
              aria-hidden="true"
            >
              <motion.span
                className="block h-full origin-left rounded-full bg-[var(--cb-primary)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: stepIndex / 2 }}
                transition={{ duration: 0.65, ease: EXPO, delay: 0.12 }}
              />
            </span>
            {STEP_FLOW.map((step, i) => {
              const done = i <= stepIndex && !(item.status === 'delayed' && i === 1);
              const delayedHere = item.status === 'delayed' && i === 1;
              return (
                <li key={step} className="relative grid justify-items-center gap-1.5 text-center">
                  <motion.span
                    className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold ${
                      delayedHere
                        ? 'bg-[var(--cb-down-soft)] text-[var(--cb-down)] ring-2 ring-[var(--cb-down)]'
                        : done
                          ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
                          : 'cb-faint bg-[var(--cb-surface)] shadow-[inset_0_0_0_1.5px_var(--cb-line-2)]'
                    }`}
                    initial={false}
                    animate={{ scale: i === stepIndex ? [0.85, 1.08, 1] : 1 }}
                    transition={{ duration: 0.45, ease: BACK }}
                  >
                    {done ? <Check size={14} strokeWidth={2.5} aria-hidden="true" /> : i + 1}
                  </motion.span>
                  <span
                    className={`text-[11.5px] ${
                      i === stepIndex ? 'font-semibold' : 'cb-faint'
                    }`}
                  >
                    {delayedHere ? 'Delayed' : STATUS_META[step].label}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="cb-well grid gap-2.5 rounded-[16px] p-4">
            <div className="flex items-center justify-between gap-3 text-[13px]">
              <span className="cb-faint">Platform</span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <PlatformIcon platform={item.platform} />
                {item.platform}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 text-[13px]">
              <span className="cb-faint">Release date</span>
              <span className="font-semibold">
                {item.dateLabel} · {item.relativeLabel}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 text-[13px]">
              <span className="cb-faint">Owner</span>
              <span className="font-semibold">{item.lead}</span>
            </div>
          </div>

          <section className="grid gap-2.5 border-t border-[var(--cb-line)] pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-semibold">Checklist</h3>
              <span className="cb-faint text-[12px]">
                {doneCount} of {item.checklist.length} done
              </span>
            </div>
            <div className="grid gap-1.5">
              {item.checklist.map((checkItem) => (
                <button
                  key={checkItem.id}
                  type="button"
                  onClick={() => onToggleChecklist(item.id, checkItem.id)}
                  aria-pressed={checkItem.done}
                  className="flex w-full items-center gap-2.5 rounded-[14px] bg-[var(--cb-glass-2)] px-3.5 py-2.5 text-left text-[13px] shadow-[inset_0_0_0_1px_var(--cb-line)] transition-colors hover:bg-[var(--cb-glass-3)]"
                >
                  <span
                    className={`grid h-[18px] w-[18px] flex-none place-items-center rounded-[5px] transition-colors ${
                      checkItem.done
                        ? 'bg-[var(--cb-up)] text-white'
                        : 'bg-[var(--cb-surface)] shadow-[inset_0_0_0_1.5px_var(--cb-line-2)]'
                    }`}
                    aria-hidden="true"
                  >
                    {checkItem.done && <Check size={12} strokeWidth={2.6} />}
                  </span>
                  <span className={checkItem.done ? 'cb-muted' : 'font-medium'}>
                    {checkItem.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="grid gap-2 border-t border-[var(--cb-line)] pt-4">
            <h3 className="text-[14px] font-semibold">What’s included</h3>
            <ul className="cb-muted m-0 grid list-disc gap-1.5 pl-4 text-[13px]">
              {item.notes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </section>

          <section className="grid gap-2.5 border-t border-[var(--cb-line)] pt-4">
            <h3 className="text-[14px] font-semibold">Change status</h3>
            <div className="grid grid-cols-2 gap-2">
              {ALL_STATUSES.map((st) => {
                const active = item.status === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onUpdateStatus(item.id, st)}
                    aria-pressed={active}
                    className={`flex h-9 items-center justify-center rounded-full px-3 text-[12.5px] font-semibold transition-colors ${
                      active
                        ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
                        : 'cb-muted bg-[var(--cb-glass-2)] shadow-[inset_0_0_0_1px_var(--cb-line-2)] hover:text-[var(--cb-text)]'
                    }`}
                  >
                    {STATUS_META[st].label}
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}
    </Sheet>
  );
}
