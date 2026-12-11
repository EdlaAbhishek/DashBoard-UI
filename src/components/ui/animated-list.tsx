'use client';

import React, {
  useEffect,
  useMemo,
  useState,
  type ComponentPropsWithoutRef,
} from 'react';
import { AnimatePresence, motion, type MotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  const animations: MotionProps = {
    initial: { scale: 0.92, opacity: 0, y: -8 },
    animate: { scale: 1, opacity: 1, y: 0, originY: 0 },
    exit: { scale: 0.94, opacity: 0 },
    transition: { type: 'spring', stiffness: 350, damping: 36 },
  };

  return (
    <motion.div {...animations} layout className="mx-auto w-full">
      {children}
    </motion.div>
  );
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<'div'> {
  children: React.ReactNode;
  delay?: number;
}

export const AnimatedList = React.memo(
  ({ children, className, delay = 900, ...props }: AnimatedListProps) => {
    const [index, setIndex] = useState(0);
    const childrenArray = useMemo(
      () => React.Children.toArray(children),
      [children],
    );

    useEffect(() => {
      if (childrenArray.length <= 1) return;
      let timeout: ReturnType<typeof setTimeout> | null = null;

      if (index < childrenArray.length - 1) {
        timeout = setTimeout(() => {
          setIndex((prevIndex) => prevIndex + 1);
        }, delay);
      }

      return () => {
        if (timeout !== null) {
          clearTimeout(timeout);
        }
      };
    }, [index, delay, childrenArray.length]);

    const itemsToShow = useMemo(() => {
      return childrenArray.slice(0, index + 1).reverse();
    }, [index, childrenArray]);

    return (
      <div
        className={cn('flex flex-col items-center gap-2.5', className)}
        {...props}
      >
        <AnimatePresence>
          {itemsToShow.map((item) => (
            <AnimatedListItem key={(item as React.ReactElement).key}>
              {item}
            </AnimatedListItem>
          ))}
        </AnimatePresence>
      </div>
    );
  },
);

AnimatedList.displayName = 'AnimatedList';

export interface MessageCardProps {
  title: string;
  description: string;
  time: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor?: string;
  onClick?: () => void;
  className?: string;
}

export function MessageCard({
  title,
  description,
  time,
  icon,
  iconBg,
  iconColor = '#14202a',
  onClick,
  className,
}: MessageCardProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={cn(
        'w-full rounded-[16px] bg-[var(--cb-glass-3)] p-3 text-left shadow-[inset_0_0_0_1px_var(--cb-line),0_4px_14px_-6px_rgba(20,32,42,.12)] transition-transform duration-150',
        onClick && 'hover:scale-[1.015] active:scale-[0.985]',
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className="grid h-9 w-9 flex-none place-items-center rounded-full"
          style={{ backgroundColor: iconBg, color: iconColor }}
          aria-hidden="true"
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[13.5px] font-semibold text-[var(--cb-text)]">
              {title}
            </span>
            <span className="cb-faint flex-none text-[11px] font-medium">
              {time}
            </span>
          </div>
          <p className="cb-muted mt-0.5 truncate text-[12.5px]">
            {description}
          </p>
        </div>
      </div>
    </Tag>
  );
}
