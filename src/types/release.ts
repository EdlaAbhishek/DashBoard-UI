export type ReleaseStatus = 'in-progress' | 'upcoming' | 'delayed' | 'released';

export type ReleaseHorizon = 'upcoming' | 'past';

export type ReleasePlatform = 'Web' | 'iOS' | 'Android' | 'API';

export type PaletteId = 'pastel' | 'mono' | 'ocean' | 'sage';

export type ThemeMode = 'light' | 'dark';

export type MessageTone = 'warn' | 'down' | 'up' | 'sky';

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface Release {
  id: string;
  version: string;
  title: string;
  summary: string;
  platform: ReleasePlatform;
  horizon: ReleaseHorizon;
  status: ReleaseStatus;
  date: string; // YYYY-MM-DD
  dateLabel: string; // e.g. "Dec 15, 2026"
  relativeLabel: string; // e.g. "In 4 days"
  lead: string;
  checklist: ChecklistItem[];
  notes: string[];
}

export interface FilterState {
  horizon: 'all' | ReleaseHorizon;
  status: 'all' | ReleaseStatus;
  platform: 'all' | ReleasePlatform;
  query: string;
}

export interface PaletteOption {
  id: PaletteId;
  label: string;
  color: string;
  splashBg: string;
  splashAccent: string;
}

export interface ReleaseMessage {
  id: string;
  releaseId?: string;
  title: string;
  description: string;
  time: string;
  tone: MessageTone;
}

export interface ReleaseCounts {
  total: number;
  horizon: Record<ReleaseHorizon, number>;
  status: Record<ReleaseStatus, number>;
}
