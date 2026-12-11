import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { INITIAL_CUES, STATUS_META } from '@/data/cues';
import { DEFAULT_FILTERS, INITIAL_MESSAGES, PALETTES } from '@/data/dashboard';
import {
  loadStoredCues,
  loadStudioPrefs,
  saveStoredCues,
  saveStudioPrefs,
} from '@/lib/storage';
import {
  CueCounts,
  CueStatus,
  FilterState,
  MessageTone,
  PaletteId,
  StudioCue,
  StudioMessage,
  ThemeMode,
} from '@/types/studio';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { FloatingDock } from '@/components/dashboard/FloatingDock';
import { StatusSummaryGrid } from '@/components/dashboard/StatusSummaryGrid';
import { CueInspector } from '@/components/studio/CueInspector';
import { CueTable } from '@/components/studio/CueTable';
import { FilterToolbar } from '@/components/studio/FilterToolbar';
import { NewCueModal } from '@/components/studio/NewCueModal';
import { BACK, EXPO, Land } from '@/components/ui/corbel-primitives';
import {
  DashboardOpeningSplash,
  MaskedHeading,
} from '@/components/ui/dashboard-opening-splash';
import { Toast, ToastMessage } from '@/components/ui/Toast';

export function App() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const initialPrefs = useMemo(() => loadStudioPrefs(), []);
  const [theme, setTheme] = useState<ThemeMode>(initialPrefs.theme);
  const [palette, setPalette] = useState<PaletteId>(initialPrefs.palette);
  const [cues, setCues] = useState<StudioCue[]>(() => loadStoredCues(INITIAL_CUES));
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [bellOpen, setBellOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(INITIAL_MESSAGES.length);
  const [messages, setMessages] = useState<StudioMessage[]>(INITIAL_MESSAGES);
  const [introStarted, setIntroStarted] = useState(false);
  const [splashKey, setSplashKey] = useState(0);

  const cuesRef = useRef(cues);
  cuesRef.current = cues;

  useEffect(() => {
    saveStoredCues(cues);
  }, [cues]);

  useEffect(() => {
    saveStudioPrefs({ theme, palette });
  }, [theme, palette]);

  const effectiveStarted = introStarted || Boolean(reduce);
  const activePaletteMeta = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];

  const handleCloseInspector = useCallback(() => setSelectedId(null), []);
  const handleCloseModal = useCallback(() => setIsModalOpen(false), []);
  const handleOpenModal = useCallback(() => setIsModalOpen(true), []);
  const handleSplashOpen = useCallback(() => setIntroStarted(true), []);
  const handleResetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const handleReplaySplash = useCallback(() => {
    setBellOpen(false);
    setIntroStarted(false);
    setSplashKey((k) => k + 1);
  }, []);

  const pushToast = useCallback(
    (title: string, description: string, cueId?: string, tone: MessageTone = 'up') => {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description }]);
      setMessages((prev) => [
        ...prev.slice(-5),
        { id: `msg-${id}`, cueId, title, description, time: 'Just now', tone },
      ]);
      setUnreadCount((c) => c + 1);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3400);
    },
    [],
  );

  const toggleTheme = useCallback(
    (btn: HTMLElement | null) => {
      const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      const flip = () => {
        if (rootRef.current) rootRef.current.dataset.theme = next;
        setTheme(next);
      };
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };
      if (!doc.startViewTransition || reduce || !btn) {
        flip();
        return;
      }
      const r = btn.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const end = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      doc
        .startViewTransition(flip)
        .ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`],
            },
            {
              duration: 560,
              easing: 'cubic-bezier(.65,0,.35,1)',
              pseudoElement: '::view-transition-new(root)',
            },
          );
        })
        .catch(() => {});
    },
    [theme, reduce],
  );

  const cueCounts = useMemo<CueCounts>(() => {
    const counts: CueCounts = {
      total: cues.length,
      phase: { active: 0, delivered: 0 },
      status: { queued: 0, 'in-progress': 0, 'needs-fix': 0, approved: 0 },
    };

    for (const item of cues) {
      counts.phase[item.phase] += 1;
      counts.status[item.status] += 1;
    }

    return counts;
  }, [cues]);

  const filteredCues = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = cues.filter((item) => {
      if (filters.phase !== 'all' && item.phase !== filters.phase) return false;
      if (filters.status !== 'all' && item.status !== filters.status) return false;
      if (filters.track !== 'all' && item.track !== filters.track) return false;
      if (q) {
        const haystack = `${item.code} ${item.project} ${item.title} ${item.summary} ${item.track} ${item.engine} ${item.owner} ${item.prompt}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (a.phase !== b.phase) return a.phase === 'active' ? -1 : 1;
      if (a.phase === 'active') return a.dueDate.localeCompare(b.dueDate);
      return b.dueDate.localeCompare(a.dueDate);
    });
  }, [cues, filters]);

  const selectedCue = useMemo(
    () => cues.find((c) => c.id === selectedId) ?? null,
    [cues, selectedId],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (event.key === '/' && !inEditable && !isModalOpen && !bellOpen) {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }

      if (event.key === 'Escape') {
        if (isModalOpen) setIsModalOpen(false);
        else if (bellOpen) setBellOpen(false);
        else if (selectedId) setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId, isModalOpen, bellOpen]);

  useEffect(() => {
    if (!bellOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('[data-bell-region]')) {
        setBellOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [bellOpen]);

  const handleToggleChecklist = useCallback((cueId: string, itemId: string) => {
    setCues((prev) =>
      prev.map((item) =>
        item.id !== cueId
          ? item
          : {
              ...item,
              checklist: item.checklist.map((c) =>
                c.id === itemId ? { ...c, done: !c.done } : c,
              ),
            },
      ),
    );
  }, []);

  const handleUpdateStatus = useCallback(
    (cueId: string, nextStatus: CueStatus) => {
      const target = cuesRef.current.find((c) => c.id === cueId);
      setCues((prev) =>
        prev.map((item) => {
          if (item.id !== cueId) return item;
          const nextPhase = nextStatus === 'approved' ? 'delivered' : 'active';
          return {
            ...item,
            status: nextStatus,
            phase: nextPhase,
            relativeLabel:
              nextStatus === 'approved'
                ? 'Approved today'
                : nextStatus === 'in-progress'
                  ? 'Rendering today'
                  : nextStatus === 'needs-fix'
                    ? 'Needs Fix'
                    : 'Queued',
          };
        }),
      );

      if (target) {
        const tone: MessageTone =
          nextStatus === 'approved'
            ? 'up'
            : nextStatus === 'needs-fix'
              ? 'down'
              : nextStatus === 'in-progress'
                ? 'warn'
                : 'sky';
        pushToast(
          `${target.code} · ${STATUS_META[nextStatus].label}`,
          `${target.title} moved to ${STATUS_META[nextStatus].label.toLowerCase()}.`,
          target.id,
          tone,
        );
      }
    },
    [pushToast],
  );

  const handleCreateCue = useCallback(
    (newCue: StudioCue) => {
      setCues((prev) => [newCue, ...prev]);
      setSelectedId(newCue.id);
      pushToast(
        `Added ${newCue.code}`,
        `${newCue.title} queued for ${newCue.dateLabel}.`,
        newCue.id,
        'sky',
      );
    },
    [pushToast],
  );

  const handleCopyPrompt = useCallback(
    (cue: StudioCue) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(cue.prompt).catch(() => {});
      }
      pushToast(
        `Copied prompt · ${cue.code}`,
        `Ready to paste into ${cue.engine}.`,
        cue.id,
        'sky',
      );
    },
    [pushToast],
  );

  const toggleTileStatus = useCallback((status: CueStatus) => {
    setFilters((prev) => ({
      ...prev,
      phase: 'all',
      status: prev.status === status ? 'all' : status,
    }));
  }, []);

  const toggleActivePhase = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      phase: prev.phase === 'active' ? 'all' : 'active',
      status: 'all',
    }));
  }, []);

  const handleToggleBell = useCallback(() => {
    setBellOpen((open) => !open);
    setUnreadCount(0);
  }, []);

  const handleSelectMessageCue = useCallback((cueId: string) => {
    setSelectedId(cueId);
    setBellOpen(false);
  }, []);

  const handleDismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div
          ref={rootRef}
          data-theme={theme}
          data-palette={palette}
          className="cb relative isolate min-h-screen w-full min-w-0 overflow-x-clip"
        >
          <DashboardOpeningSplash
            key={splashKey}
            tags={['AI FILM & MUSIC STUDIO', 'SHOT & CUE QUEUE']}
            primaryWord="CADENCE"
            secondaryWord="STUDIO"
            inkBg={activePaletteMeta.splashBg}
            accentColor={activePaletteMeta.splashAccent}
            pageColor="#f4f2ed"
            onOpen={handleSplashOpen}
          />

          <div
            className="cb-mesh pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            aria-hidden="true"
          >
            <i />
            <i />
            <i />
          </div>

          <div className="relative mx-auto flex w-full max-w-[1360px] flex-col">
            <FloatingDock
              phase={filters.phase}
              theme={theme}
              bellOpen={bellOpen}
              unreadCount={unreadCount}
              messages={messages}
              started={effectiveStarted}
              onShowAll={handleResetFilters}
              onToggleActivePhase={toggleActivePhase}
              onOpenModal={handleOpenModal}
              onToggleBell={handleToggleBell}
              onReplaySplash={handleReplaySplash}
              onToggleTheme={toggleTheme}
              onSelectMessageCue={handleSelectMessageCue}
            />

            <DashboardHeader
              palette={palette}
              started={effectiveStarted}
              onSelectPalette={setPalette}
              onOpenModal={handleOpenModal}
            />

            <main className="flex min-w-0 flex-1 flex-col gap-5 px-4 pb-28 sm:px-6 lg:pb-12 lg:pl-[100px] lg:pr-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] lg:text-[32px]">
                    <MaskedHeading
                      key={`title-${splashKey}`}
                      text="Studio Queue"
                      started={effectiveStarted}
                      delay={0.08}
                    />
                  </h1>
                  <motion.p
                    className="cb-muted mt-1 text-[14px]"
                    initial={{ opacity: 0, y: 6 }}
                    animate={effectiveStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.55, ease: EXPO, delay: 0.16 }}
                  >
                    Click a status tile to filter, or open any shot or audio cue to copy its prompt and check QC.
                  </motion.p>
                </div>

                <motion.div
                  className="inline-flex h-[34px] items-center gap-2 rounded-full bg-[var(--cb-mint)] px-3.5 text-[13px] font-semibold text-[#14202a]"
                  title="Active rendering and mix queue"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={effectiveStarted ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: BACK, delay: 0.18 }}
                >
                  <span
                    className="cb-ping relative size-[7px] rounded-full bg-current"
                    aria-hidden="true"
                  />
                  <span>{cueCounts.status['in-progress']} rendering now</span>
                </motion.div>
              </div>

              <StatusSummaryGrid
                counts={cueCounts.status}
                activeStatus={filters.status}
                started={effectiveStarted}
                onToggleStatus={toggleTileStatus}
              />

              <Land
                i={2}
                started={effectiveStarted}
                className="cb-pane overflow-hidden"
                label="Shot and cue queue"
              >
                <FilterToolbar
                  counts={{
                    all: cueCounts.total,
                    active: cueCounts.phase.active,
                    delivered: cueCounts.phase.delivered,
                  }}
                  filters={filters}
                  searchRef={searchRef}
                  onChangePhase={(phase) => setFilters((prev) => ({ ...prev, phase }))}
                  onChangeStatus={(status) => setFilters((prev) => ({ ...prev, status }))}
                  onChangeTrack={(track) => setFilters((prev) => ({ ...prev, track }))}
                  onChangeQuery={(query) => setFilters((prev) => ({ ...prev, query }))}
                  onResetFilters={handleResetFilters}
                />

                <CueTable
                  cues={filteredCues}
                  filters={filters}
                  selectedId={selectedId}
                  onSelectCue={setSelectedId}
                  onResetFilters={handleResetFilters}
                />
              </Land>
            </main>
          </div>

          <CueInspector
            cue={selectedCue}
            onClose={handleCloseInspector}
            onToggleChecklist={handleToggleChecklist}
            onUpdateStatus={handleUpdateStatus}
            onCopyPrompt={handleCopyPrompt}
          />

          <NewCueModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onCreateCue={handleCreateCue}
          />

          <Toast toasts={toasts} onDismiss={handleDismissToast} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
