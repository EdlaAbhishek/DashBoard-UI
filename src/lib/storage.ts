import { PaletteId, StudioCue, ThemeMode } from '@/types/studio';

const CUES_KEY = 'cadenceStudio:cues:v1';
const PREFS_KEY = 'cadenceStudio:prefs:v1';

export interface StudioPrefs {
  theme: ThemeMode;
  palette: PaletteId;
}

export function loadStoredCues(fallback: StudioCue[]): StudioCue[] {
  try {
    const raw = window.localStorage.getItem(CUES_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as StudioCue[]) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStoredCues(cues: StudioCue[]): void {
  try {
    window.localStorage.setItem(CUES_KEY, JSON.stringify(cues));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function clearStoredCues(): void {
  try {
    window.localStorage.removeItem(CUES_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadStudioPrefs(): StudioPrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return { theme: 'light', palette: 'pastel' };
    const parsed = JSON.parse(raw) as Partial<StudioPrefs>;
    const theme: ThemeMode = parsed.theme === 'dark' ? 'dark' : 'light';
    const validPalettes: PaletteId[] = ['pastel', 'mono', 'ocean', 'sage'];
    const palette: PaletteId = validPalettes.includes(parsed.palette as PaletteId)
      ? (parsed.palette as PaletteId)
      : 'pastel';
    return { theme, palette };
  } catch {
    return { theme: 'light', palette: 'pastel' };
  }
}

export function saveStudioPrefs(prefs: StudioPrefs): void {
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors
  }
}
