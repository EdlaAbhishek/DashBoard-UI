import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { TRACKS } from '@/data/cues';
import { CueStatus, StudioCue, StudioTrack } from '@/types/studio';
import { BACK } from '@/components/ui/corbel-primitives';

interface NewCueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCue: (cue: StudioCue) => void;
}

const DEFAULT_ENGINE: Record<StudioTrack, string> = {
  Film: 'Veo 3 · 24fps',
  Music: 'Suno v4.5 · 120 BPM',
  Voice: 'ElevenLabs v3 · 48kHz',
  Master: 'DaVinci + Ozone 11',
};

const DEFAULT_CHECKLIST: Record<StudioTrack, string[]> = {
  Film: ['Zero motion or hand flicker across frames', 'Color matches project LUT'],
  Music: ['Tempo locked to cut grid', '24-bit stereo stems exported'],
  Voice: ['Sync aligns cleanly to picture cut', 'Dry vocal & clean SFX stem saved'],
  Master: ['Loudness hits -14.0 LUFS target', 'Clean 4K ProRes + M&E delivered'],
};

export function NewCueModal({ isOpen, onClose, onCreateCue }: NewCueModalProps) {
  const [code, setCode] = useState('SH-09 · v1');
  const [project, setProject] = useState('Neon Monsoon');
  const [title, setTitle] = useState('');
  const [track, setTrack] = useState<StudioTrack>('Film');
  const [engine, setEngine] = useState(DEFAULT_ENGINE.Film);
  const [duration, setDuration] = useState('00:12');
  const [dueDate, setDueDate] = useState('2026-12-19');
  const [owner, setOwner] = useState('Nadia Verma');
  const [status, setStatus] = useState<CueStatus>('queued');
  const [prompt, setPrompt] = useState('');
  const [error, setError] = useState('');
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      const timer = window.setTimeout(() => {
        const input = document.getElementById('cue-title-input');
        input?.focus({ preventScroll: true });
      }, 60);
      return () => {
        window.clearTimeout(timer);
        document.documentElement.style.overflow = prevOverflow;
      };
    }

    previousFocusRef.current?.focus?.({ preventScroll: true });
  }, [isOpen]);

  const handleTrackChange = (nextTrack: StudioTrack) => {
    setTrack(nextTrack);
    setEngine(DEFAULT_ENGINE[nextTrack]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanCode = code.trim();
    const cleanProject = project.trim();

    if (!cleanTitle || !cleanCode) {
      setError('Please enter a cue code and title.');
      return;
    }

    const parsedDate = new Date(`${dueDate}T12:00:00`);
    const dateLabel = Number.isNaN(parsedDate.getTime())
      ? dueDate
      : parsedDate.toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        });

    const phase = status === 'approved' ? 'delivered' : 'active';
    const relativeLabel =
      status === 'approved'
        ? 'Delivered today'
        : status === 'in-progress'
          ? 'Rendering today'
          : status === 'needs-fix'
            ? 'Needs Fix'
            : 'In pipeline';

    const newCue: StudioCue = {
      id: `cue-${Date.now()}`,
      code: cleanCode,
      project: cleanProject || 'Studio Short',
      title: cleanTitle,
      summary: `${track} deliverable (${engine.trim() || DEFAULT_ENGINE[track]}) led by ${owner.trim() || 'Studio Team'}.`,
      track,
      phase,
      status,
      engine: engine.trim() || DEFAULT_ENGINE[track],
      duration: duration.trim() || '00:15',
      dueDate,
      dateLabel,
      relativeLabel,
      owner: owner.trim() || 'Studio Team',
      prompt:
        prompt.trim() ||
        `${track} pass for ${cleanTitle} in ${cleanProject || 'Studio Short'} (${engine.trim() || DEFAULT_ENGINE[track]}).`,
      checklist: DEFAULT_CHECKLIST[track].map((label, i) => ({
        id: `c-${i + 1}`,
        label,
        done: status === 'approved',
      })),
      notes: ['Added via Cadence Studio queue.'],
    };

    onCreateCue(newCue);
    setTitle('');
    setPrompt('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-cue-modal-title"
        >
          <motion.div
            className="fixed inset-0 bg-[rgba(12,20,28,.34)] backdrop-blur-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            className="cb-float relative z-[1] flex max-h-[calc(100dvh-32px)] w-full max-w-[500px] flex-col overflow-hidden rounded-[22px]"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.18 } }}
            transition={{ duration: 0.3, ease: BACK }}
          >
            <div className="flex flex-none items-center justify-between gap-3 border-b border-[var(--cb-line)] px-6 py-4">
              <div>
                <h2 id="new-cue-modal-title" className="text-[17px] font-semibold">
                  New shot or audio cue
                </h2>
                <p className="cb-muted text-[12.5px]">
                  Log an AI render, stem, voiceover, or final master pass.
                </p>
              </div>
              <button
                type="button"
                className="cb-btn cb-btn-ghost cb-btn-sm grid size-9 place-items-center p-0"
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
              <div className="cb-scroll cb-sheet-body flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto overscroll-contain p-6">
                {error && (
                  <p
                    className="rounded-xl bg-[var(--cb-down-soft)] px-3.5 py-2 text-[13px] font-semibold text-[var(--cb-down)]"
                    role="alert"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-code-input" className="cb-muted text-[12.5px] font-semibold">
                      Code / Take
                    </label>
                    <input
                      id="cue-code-input"
                      type="text"
                      className="cb-input mono text-[13.5px]"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="SH-09 · v1"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-project-input" className="cb-muted text-[12.5px] font-semibold">
                      Production
                    </label>
                    <input
                      id="cue-project-input"
                      type="text"
                      className="cb-input text-[13.5px]"
                      value={project}
                      onChange={(e) => setProject(e.target.value)}
                      placeholder="Neon Monsoon"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cue-title-input" className="cb-muted text-[12.5px] font-semibold">
                    Shot or cue title
                  </label>
                  <input
                    id="cue-title-input"
                    type="text"
                    className="cb-input text-[13.5px]"
                    value={title}
                    aria-invalid={Boolean(error && !title.trim())}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. Rooftop Neon Drone Reveal"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-track-select" className="cb-muted text-[12.5px] font-semibold">
                      Track
                    </label>
                    <select
                      id="cue-track-select"
                      className="cb-select w-full"
                      value={track}
                      onChange={(e) => handleTrackChange(e.target.value as StudioTrack)}
                    >
                      {TRACKS.map((tr) => (
                        <option key={tr} value={tr}>
                          {tr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-engine-input" className="cb-muted text-[12.5px] font-semibold">
                      Engine / tool
                    </label>
                    <input
                      id="cue-engine-input"
                      type="text"
                      className="cb-input text-[13.5px]"
                      value={engine}
                      onChange={(e) => setEngine(e.target.value)}
                      placeholder="Veo 3 · 24fps"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-duration-input" className="cb-muted text-[12.5px] font-semibold">
                      Length
                    </label>
                    <input
                      id="cue-duration-input"
                      type="text"
                      className="cb-input mono text-[13.5px]"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="00:12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-date-input" className="cb-muted text-[12.5px] font-semibold">
                      Target date
                    </label>
                    <input
                      id="cue-date-input"
                      type="date"
                      className="cb-input text-[13.5px]"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-owner-input" className="cb-muted text-[12.5px] font-semibold">
                      Owner
                    </label>
                    <input
                      id="cue-owner-input"
                      type="text"
                      className="cb-input text-[13.5px]"
                      value={owner}
                      onChange={(e) => setOwner(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cue-status-select" className="cb-muted text-[12.5px] font-semibold">
                      Status
                    </label>
                    <select
                      id="cue-status-select"
                      className="cb-select w-full"
                      value={status}
                      onChange={(e) => setStatus(e.target.value as CueStatus)}
                    >
                      <option value="queued">Queued</option>
                      <option value="in-progress">In Progress</option>
                      <option value="needs-fix">Needs Fix</option>
                      <option value="approved">Approved</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cue-prompt-input" className="cb-muted text-[12.5px] font-semibold">
                    Prompt / mix recipe
                  </label>
                  <textarea
                    id="cue-prompt-input"
                    rows={3}
                    className="cb-input h-auto py-2.5 text-[13px] leading-relaxed"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Camera lens, lighting, tempo/BPM, or LUFS mix target for quick team reuse..."
                  />
                </div>
              </div>

              <div className="flex flex-none justify-end gap-2 border-t border-[var(--cb-line)] px-6 py-3.5">
                <button type="button" className="cb-btn cb-btn-ghost cb-btn-sm" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="cb-btn cb-btn-ink cb-btn-sm">
                  Add to queue
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
