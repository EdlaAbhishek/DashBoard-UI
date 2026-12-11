import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Bell,
  CalendarClock,
  CheckCircle2,
  CirclePlay,
  Clock,
  Layers,
  Moon,
  Plus,
  Sun,
  TriangleAlert,
} from 'lucide-react';
import { FilterState, MessageTone, ReleaseMessage, ThemeMode } from '@/types/release';
import { AnimatedList, MessageCard } from '@/components/ui/animated-list';
import { BACK, EXPO } from '@/components/ui/corbel-primitives';

interface FloatingDockProps {
  horizon: FilterState['horizon'];
  theme: ThemeMode;
  bellOpen: boolean;
  unreadCount: number;
  messages: ReleaseMessage[];
  started: boolean;
  onShowAll: () => void;
  onToggleUpcoming: () => void;
  onOpenSchedule: () => void;
  onToggleBell: () => void;
  onReplaySplash: () => void;
  onToggleTheme: (trigger: HTMLElement | null) => void;
  onSelectMessageRelease: (releaseId: string) => void;
}

const MESSAGE_TONE_META: Record<MessageTone, { bg: string; renderIcon: () => ReactNode }> = {
  up: { bg: 'var(--cb-mint)', renderIcon: () => <CheckCircle2 size={16} /> },
  down: { bg: 'var(--cb-coral)', renderIcon: () => <TriangleAlert size={16} /> },
  warn: { bg: 'var(--cb-lemon)', renderIcon: () => <Activity size={16} /> },
  sky: { bg: 'var(--cb-sky)', renderIcon: () => <Clock size={16} /> },
};

export function FloatingDock({
  horizon,
  theme,
  bellOpen,
  unreadCount,
  messages,
  started,
  onShowAll,
  onToggleUpcoming,
  onOpenSchedule,
  onToggleBell,
  onReplaySplash,
  onToggleTheme,
  onSelectMessageRelease,
}: FloatingDockProps) {
  return (
    <div className="fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex justify-center lg:inset-x-auto lg:bottom-0 lg:left-5 lg:top-0 lg:items-center">
      <motion.nav
        data-bell-region=""
        aria-label="Quick controls"
        className="relative flex gap-1 rounded-full bg-[var(--cb-dock)] p-1.5 text-[var(--cb-on-dock)] shadow-[0_20px_40px_-18px_rgba(10,20,30,.5)] lg:flex-col lg:p-2 [.cb[data-theme=dark]_&]:shadow-[inset_0_0_0_1px_var(--cb-line),0_20px_40px_-18px_rgba(0,0,0,.6)] [.cb[data-theme=dark]_&]:backdrop-blur-[18px]"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={started ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.6, ease: EXPO, delay: 0.08 }}
      >
        <button
          type="button"
          aria-current={horizon === 'all' ? 'page' : undefined}
          aria-label="All releases"
          onClick={onShowAll}
          className="cb-dock-btn"
        >
          <Layers size={18} strokeWidth={1.8} aria-hidden="true" />
          <span className="cb-tipr">All releases</span>
        </button>

        <button
          type="button"
          aria-current={horizon === 'upcoming' ? 'page' : undefined}
          aria-label="Upcoming releases"
          onClick={onToggleUpcoming}
          className="cb-dock-btn"
        >
          <CalendarClock size={18} strokeWidth={1.8} aria-hidden="true" />
          <span className="cb-tipr">Upcoming</span>
        </button>

        <span
          className="mx-1 my-2 w-px bg-white/15 lg:mx-2.5 lg:my-1 lg:h-px lg:w-auto"
          aria-hidden="true"
        />

        <button
          type="button"
          aria-label="Add new release"
          onClick={onOpenSchedule}
          className="cb-dock-btn"
        >
          <Plus size={18} strokeWidth={1.9} aria-hidden="true" />
          <span className="cb-tipr">New release</span>
        </button>

        <button
          type="button"
          aria-label="Release updates and messages"
          aria-expanded={bellOpen}
          aria-haspopup="dialog"
          onClick={onToggleBell}
          className="cb-dock-btn"
        >
          <Bell size={18} strokeWidth={1.8} aria-hidden="true" />
          {unreadCount > 0 && (
            <span
              className="absolute right-[9px] top-[9px] size-2 rounded-full bg-[var(--cb-coral)] shadow-[0_0_0_2px_var(--cb-dock)]"
              aria-hidden="true"
            />
          )}
          <span className="cb-tipr">Updates</span>
        </button>

        <button
          type="button"
          aria-label="Replay opening animation"
          onClick={onReplaySplash}
          className="cb-dock-btn"
        >
          <CirclePlay size={18} strokeWidth={1.8} aria-hidden="true" />
          <span className="cb-tipr">Replay intro</span>
        </button>

        <button
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={(e) => onToggleTheme(e.currentTarget)}
          className="cb-dock-btn"
        >
          <motion.span
            key={theme}
            className="inline-flex"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: BACK }}
          >
            {theme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </motion.span>
          <span className="cb-tipr">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>

        <AnimatePresence>
          {bellOpen && (
            <div className="absolute bottom-[calc(100%+12px)] left-1/2 w-[min(360px,calc(100vw-24px))] -translate-x-1/2 lg:bottom-auto lg:left-[calc(100%+14px)] lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2">
              <motion.div
                role="dialog"
                aria-label="Release updates"
                className="cb-float overflow-hidden rounded-[22px] p-3.5 text-[var(--cb-text)]"
                initial={{ opacity: 0, scale: 0.95, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 4, transition: { duration: 0.15 } }}
                transition={{ duration: 0.3, ease: BACK }}
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <b className="text-[14px] font-bold">Release updates</b>
                  <span className="cb-faint text-[11.5px] font-medium">
                    {messages.length} messages
                  </span>
                </div>
                <AnimatedList delay={550}>
                  {messages.map((msg) => {
                    const toneMeta = MESSAGE_TONE_META[msg.tone];
                    return (
                      <MessageCard
                        key={msg.id}
                        title={msg.title}
                        description={msg.description}
                        time={msg.time}
                        icon={toneMeta.renderIcon()}
                        iconBg={toneMeta.bg}
                        onClick={
                          msg.releaseId
                            ? () => onSelectMessageRelease(msg.releaseId!)
                            : undefined
                        }
                      />
                    );
                  })}
                </AnimatedList>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
