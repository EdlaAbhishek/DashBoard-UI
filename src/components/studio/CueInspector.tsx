import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { STATUS_META } from '@/data/cues';
import { CueStatus, StudioCue } from '@/types/studio';
import { BACK, EXPO, Sheet } from '@/components/ui/corbel-primitives';
import { TrackIcon } from './CueTable';
import { StatusPill } from './StatusPill';

interface CueInspectorProps {
  cue: StudioCue | null;
  onClose: () => void;
  onToggleChecklist: (cueId: string, itemId: string) => void;
  onUpdateStatus: (cueId: string, nextStatus: CueStatus) => void;
  onCopyPrompt: (cue: StudioCue) => void;
}

const STEP_FLOW: CueStatus[] = ['queued', 'in-progress', 'approved'];
const ALL_STATUSES: CueStatus[] = ['queued', 'in-progress', 'needs-fix', 'approved'];

export function CueInspector({
  cue,
  onClose,
  onToggleChecklist,
  onUpdateStatus,
  onCopyPrompt,
}: CueInspectorProps) {
  const [displayedCue, setDisplayedCue] = useState<StudioCue | null>(cue);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (cue) setDisplayedCue(cue);
  }, [cue]);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  const current = cue ?? displayedCue;
  const completedCount = current ? current.checklist.filter((c) => c.done).length : 0;
  const activeStepIndex = current
    ? current.status === 'needs-fix'
      ? 1
      : Math.max(0, STEP_FLOW.indexOf(current.status))
    : 0;
  const pct = (activeStepIndex / (STEP_FLOW.length - 1)) * 100;

  const handleCopy = () => {
    if (!current) return;
    setCopiedId(current.id);
    onCopyPrompt(current);
  };

  return (
    <Sheet
      open={Boolean(cue)}
      onClose={onClose}
      title={current ? current.title : 'Cue details'}
      subtitle={
        current && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mono rounded-lg bg-[var(--cb-well)] px-2 py-0.5 text-[12px] font-semibold">
              {current.code}
            </span>
            <StatusPill status={current.status} />
            <span className="cb-faint text-[12px] font-medium">{current.project}</span>
          </div>
        )
      }
      footer={
        <button type="button" className="cb-btn cb-btn-ink cb-btn-sm" onClick={onClose}>
          Done
        </button>
      }
    >
      {current && (
        <>
          <p className="cb-muted text-[13.5px]">{current.summary}</p>

          {/* 3-step studio production stage tracker */}
          <div className="relative pt-1">
            <div className="relative mx-auto flex max-w-[360px] justify-between">
              <span
                className="cb-well absolute left-4 right-4 top-3.5 h-[2px] rounded-full"
                aria-hidden="true"
              >
                <motion.span
                  className="block h-full rounded-full bg-[var(--cb-primary)]"
                  initial={false}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.45, ease: EXPO }}
                />
              </span>
              {STEP_FLOW.map((step, i) => {
                const done = i <= activeStepIndex;
                return (
                  <div
                    key={step}
                    className="relative z-[1] flex flex-col items-center gap-1.5 text-center"
                  >
                    <span
                      className={`grid size-7 place-items-center rounded-full text-[11.5px] font-bold transition-colors ${
                        done
                          ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
                          : 'bg-[var(--cb-float)] text-[var(--cb-faint)] shadow-[inset_0_0_0_1px_var(--cb-line-2)]'
                      }`}
                    >
                      {done ? <Check size={12} strokeWidth={3} /> : i + 1}
                    </span>
                    <span
                      className={`text-[11.5px] ${done ? 'font-semibold' : 'cb-faint font-medium'}`}
                    >
                      {STATUS_META[step].label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Metadata Summary */}
          <div className="cb-well grid gap-2.5 rounded-2xl p-3.5 text-[13.5px]">
            <div className="flex items-center justify-between gap-2">
              <span className="cb-muted">Track &amp; length</span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <TrackIcon track={current.track} />
                <span>{current.track}</span>
                <span className="mono cb-faint text-[12px]">· {current.duration}</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="cb-muted">Engine / tool</span>
              <span className="mono text-[12.5px] font-semibold">{current.engine}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="cb-muted">Target date</span>
              <span className="font-semibold">
                {current.dateLabel} · {current.relativeLabel}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="cb-muted">Owner</span>
              <span className="font-semibold">{current.owner}</span>
            </div>
          </div>

          {/* Prompt / Mix Recipe with 1-click Copy */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="text-[13.5px] font-semibold">Prompt &amp; mix recipe</h3>
              <button
                type="button"
                onClick={handleCopy}
                className="cb-btn cb-btn-sm"
                aria-label="Copy prompt recipe to clipboard"
              >
                {copiedId === current.id ? (
                  <>
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy prompt</span>
                  </>
                )}
              </button>
            </div>
            <p className="mono rounded-xl border border-[var(--cb-line)] bg-[var(--cb-well)] px-3.5 py-3 text-[12.5px] leading-relaxed text-[var(--cb-text)]">
              {current.prompt}
            </p>
          </div>

          {/* Interactive QC Checklist */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="text-[13.5px] font-semibold">Studio QC checklist</h3>
              <span className="cb-faint text-[12px] font-medium">
                {completedCount} of {current.checklist.length} done
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {current.checklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleChecklist(current.id, item.id)}
                  aria-pressed={item.done}
                  className="flex items-center gap-3 rounded-xl border border-[var(--cb-line)] bg-[var(--cb-surface)] px-3.5 py-2.5 text-left text-[13.5px] transition-colors hover:border-[var(--cb-line-2)]"
                >
                  <motion.span
                    className={`grid size-5 flex-none place-items-center rounded-md border transition-colors ${
                      item.done
                        ? 'border-[var(--cb-up)] bg-[var(--cb-up)] text-white'
                        : 'border-[var(--cb-line-2)] bg-transparent'
                    }`}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.15, ease: BACK }}
                  >
                    {item.done && <Check size={12} strokeWidth={3} />}
                  </motion.span>
                  <span className={item.done ? 'cb-faint line-through' : ''}>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Director & Mix Notes */}
          {current.notes.length > 0 && (
            <div>
              <h3 className="mb-2 text-[13.5px] font-semibold">Director &amp; mix notes</h3>
              <ul className="cb-muted flex list-disc flex-col gap-1.5 pl-4 text-[13.5px]">
                {current.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Update Status */}
          <div>
            <h3 className="mb-2.5 text-[13.5px] font-semibold">Change status</h3>
            <div className="grid grid-cols-2 gap-2">
              {ALL_STATUSES.map((st) => {
                const active = current.status === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onUpdateStatus(current.id, st)}
                    aria-pressed={active}
                    className={`rounded-full border px-3 py-2 text-[12.5px] font-semibold transition-colors ${
                      active
                        ? 'border-transparent bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
                        : 'border-[var(--cb-line-2)] bg-[var(--cb-surface)] text-[var(--cb-text)] hover:bg-[var(--cb-well)]'
                    }`}
                  >
                    {STATUS_META[st].label}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </Sheet>
  );
}
