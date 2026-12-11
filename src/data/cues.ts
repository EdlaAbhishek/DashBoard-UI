import { CueStatus, StudioCue, StudioTrack } from '@/types/studio';

export const STATUS_META: Record<
  CueStatus,
  { label: string; description: string }
> = {
  'in-progress': {
    label: 'In Progress',
    description: 'Currently rendering, mixing, or under active review',
  },
  queued: {
    label: 'Queued',
    description: 'Prompt and assets locked, ready for next pass',
  },
  'needs-fix': {
    label: 'Needs Fix',
    description: 'Flagged for temporal flicker, sync drift, or mix clipping',
  },
  approved: {
    label: 'Approved',
    description: 'Passed studio QC and locked for the final cut',
  },
};

export const TRACKS: StudioTrack[] = ['Film', 'Music', 'Voice', 'Master'];

export const INITIAL_CUES: StudioCue[] = [
  {
    id: 'cue-1',
    code: 'SH-04 · v3',
    project: 'Neon Monsoon',
    title: 'Rain-Soaked Alley Tracking Shot',
    summary: 'Wide anamorphic push toward the courier under flickering neon signage.',
    track: 'Film',
    phase: 'active',
    status: 'in-progress',
    engine: 'Veo 3 · 24fps',
    duration: '00:12',
    dueDate: '2026-12-12',
    dateLabel: 'Dec 12, 2026',
    relativeLabel: 'Rendering today',
    owner: 'Nadia Verma',
    prompt:
      'Anamorphic 35mm dolly push through wet Tokyo back-alley at midnight, cyan & amber neon puddles, subtle 16mm grain, heavy monsoon mist, zero camera shake --ar 21:9 --24fps',
    checklist: [
      { id: 'c1', label: 'Motion continuity clean across 288 frames', done: true },
      { id: 'c2', label: 'Rain reflections match reference keyframe', done: true },
      { id: 'c3', label: 'Upscale approved ProRes 422 clip to 4K', done: false },
    ],
    notes: [
      'Matched teal shadows to Shot 03 LUT so the cut holds together cleanly.',
      'Export 4K prores clip to shared edit bin once pass 3 completes.',
    ],
  },
  {
    id: 'cue-2',
    code: 'VO-02 · v4',
    project: 'Neon Monsoon',
    title: 'Opening Monologue & Sub-Bass Foley',
    summary: 'Calm narrator read layered over wet footsteps and distant thunder.',
    track: 'Voice',
    phase: 'active',
    status: 'needs-fix',
    engine: 'ElevenLabs v3 · 48kHz',
    duration: '00:26',
    dueDate: '2026-12-13',
    dateLabel: 'Dec 13, 2026',
    relativeLabel: 'Due tomorrow · Needs Fix',
    owner: 'Marcus Vance',
    prompt:
      'Close-mic intimate narrator voice, unhurried dry studio tone, slight breath pause before final line, layered with distant sub-bass thunder and soft rain ambience',
    checklist: [
      { id: 'c1', label: 'Vocal clarity separated from rain bed', done: true },
      { id: 'c2', label: 'Fix 180ms lip-sync drift at line three', done: false },
      { id: 'c3', label: 'Re-export dry dialogue stem (-18 LKFS)', done: false },
    ],
    notes: [
      'Take 4 slowed down slightly at 00:14, pushing the breath cues behind the cut.',
      'Regenerate lines 3–4 at 1.04x pacing and slip back into Resolve timeline.',
    ],
  },
  {
    id: 'cue-3',
    code: 'OST-03 · v2',
    project: 'Velvet Static',
    title: 'Chorus Analog Synth & Taiko Lift',
    summary: 'Warm Juno pad swell building into saturated percussion for the title drop.',
    track: 'Music',
    phase: 'active',
    status: 'queued',
    engine: 'Suno v4.5 · 118 BPM',
    duration: '01:36',
    dueDate: '2026-12-15',
    dateLabel: 'Dec 15, 2026',
    relativeLabel: 'In 3 days',
    owner: 'Tessa Lindqvist',
    prompt:
      'Cinematic electronic score in D minor, 118 BPM, warm detuned Juno-60 pads, deep sub pulse, restrained acoustic taiko hits building on bar 17, wide stereo headroom, no harsh hi-hats',
    checklist: [
      { id: 'c1', label: 'Tempo locked cleanly to 118 BPM grid', done: true },
      { id: 'c2', label: 'Split drums, bass, and pad into 24-bit stems', done: false },
    ],
    notes: [
      'Hold reverb tail short at 01:32 so VO enters without mud.',
      'Deliver both full mix and instrumental-minus-drums stem.',
    ],
  },
  {
    id: 'cue-4',
    code: 'SH-08 · v1',
    project: 'Velvet Static',
    title: 'Orbital Sunrise Silhouette Reveal',
    summary: 'Slow crane pull away from glass cockpit as sun clears the horizon.',
    track: 'Film',
    phase: 'active',
    status: 'queued',
    engine: 'Kling 2.1 · 24fps',
    duration: '00:10',
    dueDate: '2026-12-17',
    dateLabel: 'Dec 17, 2026',
    relativeLabel: 'In 5 days',
    owner: 'Rohan Kulkarni',
    prompt:
      'Ultra-wide silhouette shot inside curved glass observatory, warm golden rim light cresting horizon flare, slow steady crane pullback, photoreal volumetric haze --ar 2.39:1',
    checklist: [
      { id: 'c1', label: 'Style reference frame approved by director', done: true },
      { id: 'c2', label: 'Generate 3 candidate seeds & pick cleanest flare', done: false },
    ],
    notes: [
      'Keep highlight roll-off soft so title typography stays legible at top-left.',
    ],
  },
  {
    id: 'cue-5',
    code: 'MST-01 · v2',
    project: 'Glass Horizon',
    title: '30s Commercial Cut & -14 LUFS Master',
    summary: 'Final conformed 4K picture lock paired with broadcast-safe stereo mix.',
    track: 'Master',
    phase: 'delivered',
    status: 'approved',
    engine: 'DaVinci + Ozone 11',
    duration: '00:30',
    dueDate: '2026-12-09',
    dateLabel: 'Dec 09, 2026',
    relativeLabel: 'Delivered 3d ago',
    owner: 'Clara Lin',
    prompt:
      'Rec.709-A theatrical color trim, subtle 35mm halation on practical lamps, true-peak ceiling -1.0 dBTP, integrated loudness -14.0 LUFS for web & festival DCP',
    checklist: [
      { id: 'c1', label: 'Zero frame drops or flash cuts verified', done: true },
      { id: 'c2', label: 'Delivered 4K ProRes & clean M&E audio stems', done: true },
    ],
    notes: [
      'Client approved cut v2 with zero revisions.',
      'Uploaded clean, texted, and social 9:16 variants to delivery vault.',
    ],
  },
  {
    id: 'cue-6',
    code: 'OST-01 · v5',
    project: 'Neon Monsoon',
    title: 'Opening Titles Drone & Rhodes Motif',
    summary: 'Sparse electric piano motif drifting over tape-saturated bowed cello.',
    track: 'Music',
    phase: 'delivered',
    status: 'approved',
    engine: 'Udio + Logic Pro',
    duration: '01:12',
    dueDate: '2026-12-06',
    dateLabel: 'Dec 06, 2026',
    relativeLabel: 'Delivered 6d ago',
    owner: 'Tessa Lindqvist',
    prompt:
      'Minimalist Rhodes MkI chords in F# minor, 74 BPM, intimate felt piano accents, subtle vinyl crackle and warm bowed cello drone, lots of air for dialogue',
    checklist: [
      { id: 'c1', label: 'Low-end cleared below 90 Hz for cinema subs', done: true },
      { id: 'c2', label: 'Stem bounce archived in project folder', done: true },
    ],
    notes: [
      'Final stems dropped cleanly under Shots 01 through 03.',
    ],
  },
  {
    id: 'cue-7',
    code: 'SH-01 · v2',
    project: 'Neon Monsoon',
    title: 'Distant Harbor Fog Establishing Shot',
    summary: 'Slow aerial drift through sodium harbor mist toward cargo cranes.',
    track: 'Film',
    phase: 'delivered',
    status: 'approved',
    engine: 'Runway Gen-4 · 24fps',
    duration: '00:08',
    dueDate: '2026-12-03',
    dateLabel: 'Dec 03, 2026',
    relativeLabel: 'Delivered 9d ago',
    owner: 'Nadia Verma',
    prompt:
      'Aerial 50mm slow drift across foggy industrial harbor before dawn, warm sodium vapor lights piercing blue mist, crisp water ripples, photoreal cinematography',
    checklist: [
      { id: 'c1', label: 'Crane geometry stable across full clip', done: true },
      { id: 'c2', label: 'Color matched to Neon Monsoon show LUT', done: true },
    ],
    notes: [
      'Locked as the cold-open frame of the short film.',
    ],
  },
  {
    id: 'cue-8',
    code: 'VO-01 · v3',
    project: 'Glass Horizon',
    title: 'Spatial Room Tone & Glass Resonance',
    summary: 'Foley layer of hollow glass hum, wind chimes, and gentle room air.',
    track: 'Voice',
    phase: 'delivered',
    status: 'approved',
    engine: 'Foley + 48kHz Bus',
    duration: '00:30',
    dueDate: '2026-11-29',
    dateLabel: 'Nov 29, 2026',
    relativeLabel: 'Delivered 2w ago',
    owner: 'Marcus Vance',
    prompt:
      'Subtle tuned crystal glass harmonic drone pitched to C4, faint canyon breeze tail, stereo spatial width clean in mono fold-down',
    checklist: [
      { id: 'c1', label: 'Mono phase correlation stays above +0.7', done: true },
      { id: 'c2', label: 'Synced to product macro cut points', done: true },
    ],
    notes: [
      'Included inside final M&E delivery package.',
    ],
  },
];
