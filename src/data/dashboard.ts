import { FilterState, PaletteOption, ReleaseMessage } from '@/types/release';

export const PALETTES: PaletteOption[] = [
  { id: 'pastel', label: 'Pastel', color: '#a9d2f1', splashBg: '#14202a', splashAccent: '#a9d2f1' },
  { id: 'mono', label: 'Mono', color: '#141413', splashBg: '#121212', splashAccent: '#f6b4a3' },
  { id: 'ocean', label: 'Ocean', color: '#2a6f9a', splashBg: '#112536', splashAccent: '#9fcbef' },
  { id: 'sage', label: 'Sage', color: '#2f6b4f', splashBg: '#14261e', splashAccent: '#bfe0c4' },
];

export const DEFAULT_FILTERS: FilterState = {
  horizon: 'all',
  status: 'all',
  platform: 'all',
  query: '',
};

export const INITIAL_MESSAGES: ReleaseMessage[] = [
  {
    id: 'm1',
    releaseId: 'rel-5',
    title: 'v2.7.0 released to Web',
    description: 'Activity Drawer & Quick Preview is live for all users.',
    time: '3d ago',
    tone: 'up',
  },
  {
    id: 'm2',
    releaseId: 'rel-2',
    title: 'v1.9.4 marked delayed',
    description: 'Waiting on expired token fix before final verification.',
    time: '2h ago',
    tone: 'down',
  },
  {
    id: 'm3',
    releaseId: 'rel-1',
    title: 'v2.8.0 rollout in progress',
    description: 'Instant Search & Saved Filters is rolling out on Web.',
    time: '12m ago',
    tone: 'warn',
  },
];
