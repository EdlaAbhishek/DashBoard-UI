import { FilterState, PaletteOption, StudioMessage } from '@/types/studio';

export const PALETTES: PaletteOption[] = [
  { id: 'pastel', label: 'Pastel', color: '#a9d2f1', splashBg: '#14202a', splashAccent: '#a9d2f1' },
  { id: 'mono', label: 'Mono', color: '#141413', splashBg: '#121212', splashAccent: '#f6b4a3' },
  { id: 'ocean', label: 'Ocean', color: '#2a6f9a', splashBg: '#112536', splashAccent: '#9fcbef' },
  { id: 'sage', label: 'Sage', color: '#2f6b4f', splashBg: '#14261e', splashAccent: '#bfe0c4' },
];

export const DEFAULT_FILTERS: FilterState = {
  phase: 'all',
  status: 'all',
  track: 'all',
  query: '',
};

export const INITIAL_MESSAGES: StudioMessage[] = [
  {
    id: 'm1',
    cueId: 'cue-5',
    title: 'MST-01 · v2 approved for delivery',
    description: 'Glass Horizon 30s cut locked at 4K + -14 LUFS.',
    time: '3d ago',
    tone: 'up',
  },
  {
    id: 'm2',
    cueId: 'cue-2',
    title: 'VO-02 · v4 flagged Needs Fix',
    description: '180ms lip-sync drift spotted at line three in Neon Monsoon.',
    time: '2h ago',
    tone: 'down',
  },
  {
    id: 'm3',
    cueId: 'cue-1',
    title: 'SH-04 · v3 rendering in 4K',
    description: 'Rain-Soaked Alley pass 3 is converting cleanly on Veo 3.',
    time: '12m ago',
    tone: 'warn',
  },
];
