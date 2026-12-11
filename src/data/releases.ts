import { Release, ReleasePlatform, ReleaseStatus } from '../types/release';

export const STATUS_META: Record<
  ReleaseStatus,
  { label: string; description: string }
> = {
  'in-progress': {
    label: 'In Progress',
    description: 'Currently rolling out to users',
  },
  upcoming: {
    label: 'Upcoming',
    description: 'Scheduled for a future release date',
  },
  delayed: {
    label: 'Delayed',
    description: 'Paused while an issue is being resolved',
  },
  released: {
    label: 'Released',
    description: 'Live and available to all users',
  },
};

export const PLATFORMS: ReleasePlatform[] = ['Web', 'iOS', 'Android', 'API'];

export const INITIAL_RELEASES: Release[] = [
  {
    id: 'rel-1',
    version: 'v2.8.0',
    title: 'Instant Search & Saved Filters',
    summary: 'Faster workspace search with filter presets you can save and share.',
    platform: 'Web',
    horizon: 'upcoming',
    status: 'in-progress',
    date: '2026-12-11',
    dateLabel: 'Dec 11, 2026',
    relativeLabel: 'Rolling out today',
    lead: 'Nadia Verma',
    checklist: [
      { id: 'c1', label: 'QA testing passed across browsers', done: true },
      { id: 'c2', label: 'Help docs and changelog ready', done: true },
      { id: 'c3', label: 'Full rollout to 100% of users', done: false },
    ],
    notes: [
      'Cuts search response time in half for large workspaces.',
      'Users can pin their favorite filter combinations.',
    ],
  },
  {
    id: 'rel-2',
    version: 'v1.9.4',
    title: 'Single Sign-On Session Refresh',
    summary: 'Keeps team members signed in smoothly without unexpected logouts.',
    platform: 'API',
    horizon: 'upcoming',
    status: 'delayed',
    date: '2026-12-13',
    dateLabel: 'Dec 13, 2026',
    relativeLabel: 'In 2 days · Delayed',
    lead: 'Marcus Vance',
    checklist: [
      { id: 'c1', label: 'Security review approved', done: true },
      { id: 'c2', label: 'Fix expired token edge case', done: false },
      { id: 'c3', label: 'Final staging verification', done: false },
    ],
    notes: [
      'Paused to fix an edge case with expired refresh tokens.',
      'Target date updated while QA verifies the patch.',
    ],
  },
  {
    id: 'rel-3',
    version: 'v3.4.0',
    title: 'Offline Mode & Auto-Sync',
    summary: 'Keep editing tasks offline and sync changes automatically when reconnected.',
    platform: 'iOS',
    horizon: 'upcoming',
    status: 'upcoming',
    date: '2026-12-16',
    dateLabel: 'Dec 16, 2026',
    relativeLabel: 'In 5 days',
    lead: 'Tessa Lindqvist',
    checklist: [
      { id: 'c1', label: 'Beta testing with TestFlight users', done: true },
      { id: 'c2', label: 'App Store review approval', done: false },
    ],
    notes: [
      'Saves unsent updates safely on-device when traveling.',
      'Shows a clear sync indicator when back online.',
    ],
  },
  {
    id: 'rel-4',
    version: 'v3.3.2',
    title: 'Biometric Passkey Sign-In',
    summary: 'Sign in with fingerprint or face unlock on Android 14+ devices.',
    platform: 'Android',
    horizon: 'upcoming',
    status: 'upcoming',
    date: '2026-12-21',
    dateLabel: 'Dec 21, 2026',
    relativeLabel: 'In 10 days',
    lead: 'Rohan Kulkarni',
    checklist: [
      { id: 'c1', label: 'Internal device testing complete', done: true },
      { id: 'c2', label: 'Play Store staged rollout ready', done: false },
    ],
    notes: [
      'Replaces legacy password prompts with native passkeys.',
    ],
  },
  {
    id: 'rel-5',
    version: 'v2.7.0',
    title: 'Activity Drawer & Quick Preview',
    summary: 'View release details in a side panel without leaving the main list.',
    platform: 'Web',
    horizon: 'past',
    status: 'released',
    date: '2026-12-08',
    dateLabel: 'Dec 08, 2026',
    relativeLabel: '3 days ago',
    lead: 'Clara Lin',
    checklist: [
      { id: 'c1', label: 'QA testing passed', done: true },
      { id: 'c2', label: 'Released to 100% of users', done: true },
    ],
    notes: [
      'Added keyboard support (Escape to close, arrows to browse).',
      'Zero reported issues since launch.',
    ],
  },
  {
    id: 'rel-6',
    version: 'v1.9.2',
    title: 'Webhook Reliability Update',
    summary: 'Automatic retry scheduling so webhook notifications never get lost.',
    platform: 'API',
    horizon: 'past',
    status: 'released',
    date: '2026-12-03',
    dateLabel: 'Dec 03, 2026',
    relativeLabel: '8 days ago',
    lead: 'Marcus Vance',
    checklist: [
      { id: 'c1', label: 'Load testing passed', done: true },
      { id: 'c2', label: 'Released to production', done: true },
    ],
    notes: [
      'Reduced missed webhook alerts by 63% across busy accounts.',
    ],
  },
  {
    id: 'rel-7',
    version: 'v3.3.0',
    title: 'Grouped Push Notifications',
    summary: 'Bundles related project alerts together on the lock screen.',
    platform: 'iOS',
    horizon: 'past',
    status: 'released',
    date: '2026-11-26',
    dateLabel: 'Nov 26, 2026',
    relativeLabel: '2 weeks ago',
    lead: 'Tessa Lindqvist',
    checklist: [
      { id: 'c1', label: 'Notification badge count verified', done: true },
      { id: 'c2', label: 'App Store release live', done: true },
    ],
    notes: [
      'Includes per-channel mute shortcuts directly from notifications.',
    ],
  },
  {
    id: 'rel-8',
    version: 'v3.2.4',
    title: 'Smooth Sheet Gestures',
    summary: 'Cleaner bottom-sheet animations and improved screen-reader labels.',
    platform: 'Android',
    horizon: 'past',
    status: 'released',
    date: '2026-11-19',
    dateLabel: 'Nov 19, 2026',
    relativeLabel: '3 weeks ago',
    lead: 'Rohan Kulkarni',
    checklist: [
      { id: 'c1', label: 'Accessibility audit passed', done: true },
      { id: 'c2', label: 'Play Store rollout complete', done: true },
    ],
    notes: [
      'Improved TalkBack focus order across detail sheets.',
    ],
  },
  {
    id: 'rel-9',
    version: 'v2.6.0',
    title: 'CSV & PDF Report Export',
    summary: 'Download clean release summaries for team updates and stakeholders.',
    platform: 'Web',
    horizon: 'past',
    status: 'released',
    date: '2026-11-12',
    dateLabel: 'Nov 12, 2026',
    relativeLabel: '4 weeks ago',
    lead: 'Nadia Verma',
    checklist: [
      { id: 'c1', label: 'Large export testing passed', done: true },
      { id: 'c2', label: 'Released to production', done: true },
    ],
    notes: [
      'Supports exporting filtered views directly from the toolbar.',
    ],
  },
];
