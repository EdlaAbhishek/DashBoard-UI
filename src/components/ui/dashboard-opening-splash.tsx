'use client';

import { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  animate,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;
const SWEEP_EASE = [0.76, 0, 0.24, 1] as const;

const FLOOD = { fromRadius: 70, toRadius: 920 };

export interface SplashTiming {
  drawAt: number;
  drawDuration: number;
  floodAt: number;
  floodDuration: number;
  openAt: number;
  openDuration: number;
  fontTimeout: number;
}

export const DEFAULT_DASHBOARD_SPLASH: SplashTiming = {
  drawAt: 0.08,
  drawDuration: 0.65,
  floodAt: 0.58,
  floodDuration: 0.58,
  openAt: 1.25,
  openDuration: 0.78,
  fontTimeout: 1.0,
};

interface DashboardOpeningSplashProps {
  /** Top-left tag items separated by slashes */
  tags?: string[];
  /** Giant top word (accent color) */
  primaryWord?: string;
  /** Giant bottom word (light ink) */
  secondaryWord?: string;
  /** Accent hex/CSS color for the primary word & divider slashes */
  accentColor?: string;
  /** Dark ink background color */
  inkBg?: string;
  /** Light ink color for secondary word & labels */
  pageColor?: string;
  /** Optional timing overrides */
  timing?: Partial<SplashTiming>;
  /** Fires the moment the radial reveal begins opening onto the dashboard */
  onOpen: () => void;
  /** Fires once the radial reveal finishes completely */
  onComplete?: () => void;
}

/**
 * SVG silhouette outline filter (Elias technique): erodes SourceAlpha by 2px
 * and composites out so overlapping glyph strokes never produce inner lines.
 */
export function SplashOutlineFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <filter id="cb-ink-outline">
        <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
        <feComposite in="SourceGraphic" in2="inside" operator="out" />
      </filter>
    </svg>
  );
}

/**
 * Customized Elias-style opening scene for the Release Tracker dashboard:
 * 1. Traces the giant title in crisp 2px outline from left to right.
 * 2. Sweeps a circle of light across to flood the letters solid.
 * 3. Expands a radial mask from center outward to reveal the live dashboard.
 */
export function DashboardOpeningSplash({
  tags = ['RELEASE TRACKER', 'UPCOMING & PAST'],
  primaryWord = 'CADENCE',
  secondaryWord = 'RELEASES',
  accentColor = 'var(--cb-sky, #a9d2f1)',
  inkBg = '#14202a',
  pageColor = '#f4f2ed',
  timing,
  onOpen,
  onComplete,
}: DashboardOpeningSplashProps) {
  const cfg = { ...DEFAULT_DASHBOARD_SPLASH, ...timing };
  const reduceMotion = useReducedMotion();

  const [tracing, setTracing] = useState(false);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);
  const openedRef = useRef(false);

  const clipId = useId();
  const wipeId = useId();
  const hole = useMotionValue(0);
  const holeEdge = useTransform(hole, (value) => value - 1);
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`;

  const open = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    setOpening(true);
    onOpen();

    if (reduceMotion) {
      setDone(true);
      onComplete?.();
      return;
    }

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 28;
    animate(hole, radius, { duration: cfg.openDuration, ease: SWEEP_EASE }).then(() => {
      setDone(true);
      onComplete?.();
    });
  }, [hole, onOpen, onComplete, cfg.openDuration, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      open();
      return;
    }

    let active = true;
    const timeout = new Promise((resolve) =>
      window.setTimeout(resolve, cfg.fontTimeout * 1000),
    );
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true);
    });

    return () => {
      active = false;
    };
  }, [cfg.fontTimeout, open, reduceMotion]);

  useEffect(() => {
    if (!tracing || reduceMotion) return;
    const timer = window.setTimeout(open, cfg.openAt * 1000);
    return () => window.clearTimeout(timer);
  }, [tracing, open, cfg.openAt, reduceMotion]);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    const onKey = () => open();
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [done, open]);

  if (done || reduceMotion) return null;

  return (
    <m.div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex h-svh w-full select-none flex-col ${
        opening ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      style={{
        backgroundColor: inkBg,
        color: pageColor,
        maskImage,
        WebkitMaskImage: maskImage,
      }}
      onPointerDown={open}
    >
      <SplashOutlineFilter />

      {/* Top row: subtle status tags + skip hint */}
      <div className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-10">
        <m.p
          className="flex items-center gap-[0.55em] whitespace-nowrap text-[10px] font-semibold tracking-[0.16em] uppercase sm:text-[11px] sm:tracking-[0.2em]"
          style={{ color: `color-mix(in srgb, ${pageColor} 78%, transparent)` }}
          initial={{ opacity: 0 }}
          animate={opening ? { opacity: 0 } : tracing ? { opacity: 1 } : undefined}
          transition={opening ? { duration: 0.16 } : { delay: 0.14, duration: 0.65 }}
        >
          {tags.map((tag, index) => (
            <Fragment key={tag}>
              {index > 0 && <span style={{ color: accentColor }}>/</span>}
              <span>{tag}</span>
            </Fragment>
          ))}
        </m.p>

        <m.span
          className="hidden whitespace-nowrap text-[11px] font-medium tracking-[0.14em] uppercase sm:inline"
          style={{ color: `color-mix(in srgb, ${pageColor} 70%, transparent)` }}
          initial={{ opacity: 0 }}
          animate={opening ? { opacity: 0 } : tracing ? { opacity: 1 } : undefined}
          transition={opening ? { duration: 0.16 } : { delay: 0.3, duration: 0.6 }}
        >
          Click to skip
        </m.span>
      </div>

      {/* Centered giant SVG typography */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
        <svg
          viewBox="-100 15 1200 420"
          className="h-auto max-h-[68%] w-[min(88vw,1180px)] overflow-visible"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 900 }}
        >
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={-120}
                y={0}
                width={1240}
                height={450}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{
                  delay: cfg.drawAt,
                  duration: cfg.drawDuration,
                  ease: EASE,
                }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0}
                cy={225}
                r={FLOOD.fromRadius}
                initial={{ x: -320, scale: 1 }}
                animate={
                  tracing
                    ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius }
                    : undefined
                }
                transition={{
                  delay: cfg.floodAt,
                  duration: cfg.floodDuration,
                  ease: SWEEP_EASE,
                }}
              />
            </clipPath>
          </defs>

          {/* Outlined proof pass */}
          <g clipPath={`url(#${wipeId})`} filter="url(#cb-ink-outline)" textAnchor="middle">
            <text
              x={500}
              y={215}
              fontSize={178}
              letterSpacing="-0.02em"
              fill={accentColor}
            >
              {primaryWord.toUpperCase()}
            </text>
            <text
              x={500}
              y={390}
              fontSize={152}
              letterSpacing="-0.02em"
              fill={pageColor}
            >
              {secondaryWord.toUpperCase()}
            </text>
          </g>

          {/* Solid light-sweep flood pass */}
          <g clipPath={`url(#${clipId})`} textAnchor="middle">
            <text
              x={500}
              y={215}
              fontSize={178}
              letterSpacing="-0.02em"
              fill={accentColor}
            >
              {primaryWord.toUpperCase()}
            </text>
            <text
              x={500}
              y={390}
              fontSize={152}
              letterSpacing="-0.02em"
              fill={pageColor}
            >
              {secondaryWord.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  );
}

/**
 * Masked letter-by-letter title reveal (adapted from Elias MaskedWord).
 * Waits for `started` (set when the opening splash opens onto the dashboard).
 */
export function MaskedHeading({
  text,
  started,
  delay = 0.08,
  className = '',
}: {
  text: string;
  started: boolean;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const letters = [...text];

  return (
    <span className={className} aria-label={text}>
      {letters.map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-top"
          style={{ paddingBottom: '0.08em', marginBottom: '-0.08em' }}
        >
          <m.span
            className="inline-block"
            initial={reduceMotion ? false : { y: '110%' }}
            animate={started ? { y: '0%' } : { y: '110%' }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.78, ease: EASE, delay: delay + idx * 0.032 }
            }
          >
            {ch === ' ' ? '\u00A0' : ch}
          </m.span>
        </span>
      ))}
    </span>
  );
}
