import type { Palette, PaletteId } from '@/types';

export const PALETTES: readonly Palette[] = [
  // Monochromatic
  {
    id: 'indigo',
    name: 'Indigo',
    kind: 'monochromatic',
    main: '#3f3fb0',
    accent: '#4e4ec4',
    tint: '#f0f0fb',
  },
  {
    id: 'lagoon',
    name: 'Lagoon',
    kind: 'monochromatic',
    main: '#0f6b6b',
    accent: '#0f7676',
    tint: '#e9f5f5',
  },
  {
    id: 'graphite',
    name: 'Graphite',
    kind: 'monochromatic',
    main: '#334155',
    accent: '#475569',
    tint: '#f1f4f8',
  },
  {
    id: 'claret',
    name: 'Claret',
    kind: 'monochromatic',
    main: '#8a1c3c',
    accent: '#a02649',
    tint: '#fbeff3',
  },
  // Analogous
  {
    id: 'ocean',
    name: 'Ocean',
    kind: 'analogous',
    main: '#1d4ed8',
    accent: '#0e7490',
    tint: '#edf3fc',
  },
  {
    id: 'forest',
    name: 'Forest',
    kind: 'analogous',
    main: '#2f6b3a',
    accent: '#566f0c',
    tint: '#eff6ec',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    kind: 'analogous',
    main: '#b4232a',
    accent: '#b45309',
    tint: '#fdf0ea',
  },
  // Complementary
  {
    id: 'plum-gold',
    name: 'Plum & Gold',
    kind: 'complementary',
    main: '#6b2d8f',
    accent: '#8a5a00',
    tint: '#f6f0fa',
  },
  {
    id: 'navy-coral',
    name: 'Navy & Coral',
    kind: 'complementary',
    main: '#1e3a8a',
    accent: '#c2410c',
    tint: '#eff3fb',
  },
  {
    id: 'teal-rose',
    name: 'Teal & Rose',
    kind: 'complementary',
    main: '#0f766e',
    accent: '#be185d',
    tint: '#eaf6f4',
  },
];

export const DEFAULT_PALETTE_ID: PaletteId = 'indigo';

const DEFAULT_PALETTE = PALETTES.find((p) => p.id === DEFAULT_PALETTE_ID) as Palette;

export function getPalette(id: PaletteId): Palette {
  return PALETTES.find((p) => p.id === id) ?? DEFAULT_PALETTE;
}
