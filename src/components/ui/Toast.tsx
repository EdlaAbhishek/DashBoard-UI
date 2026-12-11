import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { BACK } from '@/components/ui/corbel-primitives';
import { MessageCard } from '@/components/ui/animated-list';

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function Toast({ toasts, onDismiss }: ToastProps) {
  return (
    <div
      className="pointer-events-none fixed bottom-[84px] right-4 z-[90] flex w-[min(360px,calc(100vw-32px))] flex-col gap-2.5 lg:bottom-5 lg:right-5"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.18 } }}
            transition={{ duration: 0.38, ease: BACK }}
            className="pointer-events-auto relative"
          >
            <MessageCard
              title={toast.title}
              description={toast.description}
              time="Just now"
              icon={<Check size={16} strokeWidth={2.4} />}
              iconBg="var(--cb-mint)"
              className="pr-9 shadow-[var(--cb-shadow-pop)]"
            />
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss message"
              className="cb-faint absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full hover:bg-[var(--cb-well)] hover:text-[var(--cb-text)]"
            >
              <X size={13} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
