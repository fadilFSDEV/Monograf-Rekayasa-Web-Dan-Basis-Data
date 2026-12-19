export type UiThemeId = 'dusk' | 'cream' | 'sage';

export interface UiThemeOption {
  id: UiThemeId;
  label: string;
  swatch: string;
}

const THEME_STORAGE_KEY = 'tokokarsa_ui_theme_v3';

export const UI_THEMES: UiThemeOption[] = [
  { id: 'dusk', label: 'Senja', swatch: '#DF9B6D' },
  { id: 'cream', label: 'Kertas', swatch: '#E8DFCF' },
  { id: 'sage', label: 'Daun', swatch: '#7FA893' },
];

export function loadUiTheme(): UiThemeId {
  if (typeof window === 'undefined') return 'dusk';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dusk' || saved === 'cream' || saved === 'sage') {
      return saved;
    }
  } catch {
    // Default to dusk
  }
  return 'dusk';
}

export function applyUiTheme(theme: UiThemeId): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }
}
