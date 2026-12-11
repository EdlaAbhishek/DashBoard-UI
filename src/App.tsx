import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { DEFAULT_FILTERS, INITIAL_MESSAGES, PALETTES } from '@/data/dashboard';
import { INITIAL_RELEASES, STATUS_META } from '@/data/releases';
import {
  FilterState,
  MessageTone,
  PaletteId,
  Release,
  ReleaseCounts,
  ReleaseMessage,
  ReleaseStatus,
  ThemeMode,
} from '@/types/release';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { FloatingDock } from '@/components/dashboard/FloatingDock';
import { StatusSummaryGrid } from '@/components/dashboard/StatusSummaryGrid';
import { FilterToolbar } from '@/components/releases/FilterToolbar';
import { ReleaseInspector } from '@/components/releases/ReleaseInspector';
import { ReleaseTable } from '@/components/releases/ReleaseTable';
import { ScheduleModal } from '@/components/releases/ScheduleModal';
import { BACK, EXPO, Land } from '@/components/ui/corbel-primitives';
import { MaskedHeading } from '@/components/ui/dashboard-opening-splash';
import { DashboardOpeningSplash } from '@/components/ui/dashboard-opening-splash';
import { Toast, ToastMessage } from '@/components/ui/Toast';

export function App() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const [theme, setTheme] = useState<ThemeMode>('light');
  const [palette, setPalette] = useState<PaletteId>('pastel');
  const [releases, setReleases] = useState<Release[]>(INITIAL_RELEASES);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [bellOpen, setBellOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(INITIAL_MESSAGES.length);
  const [messages, setMessages] = useState<ReleaseMessage[]>(INITIAL_MESSAGES);
  const [introStarted, setIntroStarted] = useState(false);
  const [splashKey, setSplashKey] = useState(0);

  const releasesRef = useRef(releases);
  releasesRef.current = releases;

  const effectiveStarted = introStarted || Boolean(reduce);
  const activePaletteMeta = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];

  const handleCloseInspector = useCallback(() => setSelectedId(null), []);
  const handleCloseSchedule = useCallback(() => setIsScheduleOpen(false), []);
  const handleOpenSchedule = useCallback(() => setIsScheduleOpen(true), []);
  const handleSplashOpen = useCallback(() => setIntroStarted(true), []);
  const handleResetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const handleReplaySplash = useCallback(() => {
    setBellOpen(false);
    setIntroStarted(false);
    setSplashKey((k) => k + 1);
  }, []);

  const pushToast = useCallback(
    (title: string, description: string, releaseId?: string, tone: MessageTone = 'up') => {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description }]);
      setMessages((prev) => [
        ...prev.slice(-5),
        { id: `msg-${id}`, releaseId, title, description, time: 'Just now', tone },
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

  const releaseCounts = useMemo<ReleaseCounts>(() => {
    const counts: ReleaseCounts = {
      total: releases.length,
      horizon: { upcoming: 0, past: 0 },
      status: { upcoming: 0, 'in-progress': 0, delayed: 0, released: 0 },
    };

    for (const item of releases) {
      counts.horizon[item.horizon] += 1;
      counts.status[item.status] += 1;
    }

    return counts;
  }, [releases]);

  const filteredReleases = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = releases.filter((item) => {
      if (filters.horizon !== 'all' && item.horizon !== filters.horizon) return false;
      if (filters.status !== 'all' && item.status !== filters.status) return false;
      if (filters.platform !== 'all' && item.platform !== filters.platform) return false;
      if (q) {
        const haystack = `${item.version} ${item.title} ${item.summary} ${item.platform} ${item.lead}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (a.horizon !== b.horizon) return a.horizon === 'upcoming' ? -1 : 1;
      if (a.horizon === 'upcoming') return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });
  }, [releases, filters]);

  const selectedRelease = useMemo(
    () => releases.find((r) => r.id === selectedId) ?? null,
    [releases, selectedId],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (event.key === '/' && !inEditable && !isScheduleOpen && !bellOpen) {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }

      if (event.key === 'Escape') {
        if (isScheduleOpen) setIsScheduleOpen(false);
        else if (bellOpen) setBellOpen(false);
        else if (selectedId) setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId, isScheduleOpen, bellOpen]);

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

  const handleToggleChecklist = useCallback((releaseId: string, itemId: string) => {
    setReleases((prev) =>
      prev.map((item) =>
        item.id !== releaseId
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
    (releaseId: string, nextStatus: ReleaseStatus) => {
      const target = releasesRef.current.find((r) => r.id === releaseId);
      setReleases((prev) =>
        prev.map((item) => {
          if (item.id !== releaseId) return item;
          const nextHorizon = nextStatus === 'released' ? 'past' : 'upcoming';
          return {
            ...item,
            status: nextStatus,
            horizon: nextHorizon,
            relativeLabel:
              nextStatus === 'released'
                ? 'Released today'
                : nextStatus === 'in-progress'
                  ? 'Rolling out today'
                  : nextStatus === 'delayed'
                    ? 'Delayed'
                    : 'Scheduled',
          };
        }),
      );

      if (target) {
        const tone: MessageTone =
          nextStatus === 'released'
            ? 'up'
            : nextStatus === 'delayed'
              ? 'down'
              : nextStatus === 'in-progress'
                ? 'warn'
                : 'sky';
        pushToast(
          `${target.version} · ${STATUS_META[nextStatus].label}`,
          `${target.title} moved to ${STATUS_META[nextStatus].label.toLowerCase()}.`,
          target.id,
          tone,
        );
      }
    },
    [pushToast],
  );

  const handleCreateRelease = useCallback(
    (newRelease: Release) => {
      setReleases((prev) => [newRelease, ...prev]);
      setSelectedId(newRelease.id);
      pushToast(
        `Added ${newRelease.version}`,
        `${newRelease.title} scheduled for ${newRelease.dateLabel}.`,
        newRelease.id,
        'sky',
      );
    },
    [pushToast],
  );

  const toggleTileStatus = useCallback((status: ReleaseStatus) => {
    setFilters((prev) => ({
      ...prev,
      horizon: 'all',
      status: prev.status === status ? 'all' : status,
    }));
  }, []);

  const toggleUpcomingHorizon = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      horizon: prev.horizon === 'upcoming' ? 'all' : 'upcoming',
      status: 'all',
    }));
  }, []);

  const handleToggleBell = useCallback(() => {
    setBellOpen((open) => !open);
    setUnreadCount(0);
  }, []);

  const handleSelectMessageRelease = useCallback((releaseId: string) => {
    setSelectedId(releaseId);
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
            tags={['RELEASE TRACKER', 'UPCOMING & PAST']}
            primaryWord="CADENCE"
            secondaryWord="RELEASES"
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
              horizon={filters.horizon}
              theme={theme}
              bellOpen={bellOpen}
              unreadCount={unreadCount}
              messages={messages}
              started={effectiveStarted}
              onShowAll={handleResetFilters}
              onToggleUpcoming={toggleUpcomingHorizon}
              onOpenSchedule={handleOpenSchedule}
              onToggleBell={handleToggleBell}
              onReplaySplash={handleReplaySplash}
              onToggleTheme={toggleTheme}
              onSelectMessageRelease={handleSelectMessageRelease}
            />

            <DashboardHeader
              palette={palette}
              started={effectiveStarted}
              onSelectPalette={setPalette}
              onOpenSchedule={handleOpenSchedule}
            />

            <main className="flex min-w-0 flex-1 flex-col gap-5 px-4 pb-28 sm:px-6 lg:pb-12 lg:pl-[100px] lg:pr-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] lg:text-[32px]">
                    <MaskedHeading
                      key={`title-${splashKey}`}
                      text="Releases"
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
                    Click any summary tile to filter, or click a release row to view its checklist.
                  </motion.p>
                </div>

                <motion.div
                  className="inline-flex h-[34px] items-center gap-2 rounded-full bg-[var(--cb-mint)] px-3.5 text-[13px] font-semibold text-[#14202a]"
                  title="Active rollout status"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={effectiveStarted ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: BACK, delay: 0.18 }}
                >
                  <span
                    className="cb-ping relative size-[7px] rounded-full bg-current"
                    aria-hidden="true"
                  />
                  <span>{releaseCounts.status['in-progress']} rolling out now</span>
                </motion.div>
              </div>

              <StatusSummaryGrid
                counts={releaseCounts.status}
                activeStatus={filters.status}
                started={effectiveStarted}
                onToggleStatus={toggleTileStatus}
              />

              <Land i={2} started={effectiveStarted} className="cb-pane overflow-hidden" label="Release list">
                <FilterToolbar
                  counts={{
                    all: releaseCounts.total,
                    upcoming: releaseCounts.horizon.upcoming,
                    past: releaseCounts.horizon.past,
                  }}
                  filters={filters}
                  searchRef={searchRef}
                  onChangeHorizon={(horizon) => setFilters((prev) => ({ ...prev, horizon }))}
                  onChangeStatus={(status) => setFilters((prev) => ({ ...prev, status }))}
                  onChangePlatform={(platform) => setFilters((prev) => ({ ...prev, platform }))}
                  onChangeQuery={(query) => setFilters((prev) => ({ ...prev, query }))}
                  onResetFilters={handleResetFilters}
                />

                <ReleaseTable
                  releases={filteredReleases}
                  filters={filters}
                  selectedId={selectedId}
                  onSelectRelease={setSelectedId}
                  onResetFilters={handleResetFilters}
                />
              </Land>
            </main>
          </div>

          <ReleaseInspector
            release={selectedRelease}
            onClose={handleCloseInspector}
            onToggleChecklist={handleToggleChecklist}
            onUpdateStatus={handleUpdateStatus}
          />

          <ScheduleModal
            isOpen={isScheduleOpen}
            onClose={handleCloseSchedule}
            onCreateRelease={handleCreateRelease}
          />

          <Toast toasts={toasts} onDismiss={handleDismissToast} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
