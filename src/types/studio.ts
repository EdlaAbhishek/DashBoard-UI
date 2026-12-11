export type CueStatus = 'in-progress' | 'queued' | 'needs-fix' | 'approved';

export type CuePhase = 'active' | 'delivered';

export type StudioTrack = 'Film' | 'Music' | 'Voice' | 'Master';

export type PaletteId = 'pastel' | 'mono' | 'ocean' | 'sage';

export type ThemeMode = 'light' | 'dark';

export type MessageTone = 'warn' | 'down' | 'up' | 'sky';

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface StudioCue {
  id: string;
  code: string; // e.g. "SH-04 · v3"
  project: string; // e.g. "Neon Monsoon"
  title: string;
  summary: string;
  track: StudioTrack;
  phase: CuePhase;
  status: CueStatus;
  engine: string; // e.g. "Veo 3 · 24fps", "Suno v4.5 · 118 BPM"
  duration: string; // e.g. "00:14"
  dueDate: string; // YYYY-MM-DD
  dateLabel: string; // e.g. "Dec 12, 2026"
  relativeLabel: string; // e.g. "Rendering now"
  owner: string;
  prompt: string;
  checklist: ChecklistItem[];
  notes: string[];
}

export interface FilterState {
  phase: 'all' | CuePhase;
  status: 'all' | CueStatus;
  track: 'all' | StudioTrack;
  query: string;
}

export interface PaletteOption {
  id: PaletteId;
  label: string;
  color: string;
  splashBg: string;
  splashAccent: string;
}

export interface StudioMessage {
  id: string;
  cueId?: string;
  title: string;
  description: string;
  time: string;
  tone: MessageTone;
}

export interface CueCounts {
  total: number;
  phase: Record<CuePhase, number>;
  status: Record<CueStatus, number>;
}
