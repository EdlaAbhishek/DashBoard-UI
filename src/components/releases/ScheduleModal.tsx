import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { PLATFORMS } from '@/data/releases';
import { Release, ReleasePlatform, ReleaseStatus } from '@/types/release';
import { BACK } from '@/components/ui/corbel-primitives';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateRelease: (release: Release) => void;
}

export function ScheduleModal({ isOpen, onClose, onCreateRelease }: ScheduleModalProps) {
  const [version, setVersion] = useState('v2.9.0');
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<ReleasePlatform>('Web');
  const [date, setDate] = useState('2026-12-23');
  const [lead, setLead] = useState('Nadia Verma');
  const [status, setStatus] = useState<ReleaseStatus>('upcoming');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => {
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!version.trim() || !title.trim()) {
      setError('Please enter both a version and a release title.');
      return;
    }

    const parsed = new Date(`${date}T12:00:00Z`);
    const dateLabel = Number.isNaN(parsed.getTime())
      ? date
      : parsed.toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
          timeZone: 'UTC',
        });

    const isPast = status === 'released';

    const newRelease: Release = {
      id: `rel-${Date.now()}`,
      version: version.trim().startsWith('v') ? version.trim() : `v${version.trim()}`,
      title: title.trim(),
      summary: summary.trim() || 'Planned release added to the schedule.',
      platform,
      horizon: isPast ? 'past' : 'upcoming',
      status,
      date,
      dateLabel,
      relativeLabel: isPast ? 'Released' : 'Scheduled',
      lead: lead.trim() || 'Team Lead',
      checklist: [
        { id: 'c1', label: 'QA testing complete', done: isPast },
        { id: 'c2', label: 'Release notes ready', done: isPast },
      ],
      notes: [summary.trim() || 'Added via Release Tracker.'],
    };

    onCreateRelease(newRelease);
    setTitle('');
    setSummary('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            className="absolute inset-0 bg-[rgba(14,24,32,.3)] backdrop-blur-[6px] [.cb[data-theme=dark]_&]:bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="cb-float relative z-10 flex max-h-[calc(100dvh-32px)] w-full max-w-[460px] flex-col overflow-hidden rounded-[26px]"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6, transition: { duration: 0.16 } }}
            transition={{ duration: 0.35, ease: BACK }}
          >
            <div className="flex flex-none items-center justify-between border-b border-[var(--cb-line)] px-6 py-4">
              <h2 id="modal-title" className="text-[18px] font-bold tracking-[-0.02em]">
                New release
              </h2>
              <button
                type="button"
                className="cb-muted grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--cb-well)] hover:text-[var(--cb-text)]"
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
              <div className="cb-scroll cb-sheet-body grid min-h-0 flex-1 gap-3.5 overflow-y-auto overscroll-contain px-6 py-5">
                <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                  <label className="grid gap-1.5">
                    <span className="cb-muted text-[12px] font-semibold">Version</span>
                    <input
                      type="text"
                      className="cb-input cb-input-rect mono"
                      value={version}
                      onChange={(e) => setVersion(e.target.value)}
                      placeholder="v2.9.0"
                      aria-invalid={!!error && !version.trim()}
                    />
                  </label>

                  <label className="grid gap-1.5">
                    <span className="cb-muted text-[12px] font-semibold">Platform</span>
                    <select
                      className="cb-input cb-input-rect"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value as ReleasePlatform)}
                    >
                      {PLATFORMS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="grid gap-1.5">
                  <span className="cb-muted text-[12px] font-semibold">Title</span>
                  <input
                    type="text"
                    className="cb-input cb-input-rect"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g., Dark Mode & Accessibility Refresh"
                    aria-invalid={!!error && !title.trim()}
                    autoFocus
                  />
                </label>

                <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                  <label className="grid gap-1.5">
                    <span className="cb-muted text-[12px] font-semibold">Release date</span>
                    <input
                      type="date"
                      className="cb-input cb-input-rect"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </label>

                  <label className="grid gap-1.5">
                    <span className="cb-muted text-[12px] font-semibold">Status</span>
                    <select
                      className="cb-input cb-input-rect"
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ReleaseStatus)}
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="in-progress">In Progress</option>
                      <option value="delayed">Delayed</option>
                      <option value="released">Released</option>
                    </select>
                  </label>
                </div>

                <label className="grid gap-1.5">
                  <span className="cb-muted text-[12px] font-semibold">Owner</span>
                  <input
                    type="text"
                    className="cb-input cb-input-rect"
                    value={lead}
                    onChange={(e) => setLead(e.target.value)}
                    placeholder="Release owner name"
                  />
                </label>

                <label className="grid gap-1.5">
                  <span className="cb-muted text-[12px] font-semibold">Short summary</span>
                  <textarea
                    className="cb-input cb-input-rect h-auto min-h-[78px] py-2.5"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="What is changing in this release?"
                  />
                </label>

                {error && (
                  <div className="text-[12.5px] font-semibold text-[var(--cb-down)]" role="alert">
                    {error}
                  </div>
                )}
              </div>

              <div className="flex flex-none justify-end gap-2 border-t border-[var(--cb-line)] px-6 py-3.5">
                <button type="button" className="cb-btn cb-btn-ghost cb-btn-sm" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="cb-btn cb-btn-ink cb-btn-sm">
                  Add release
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
