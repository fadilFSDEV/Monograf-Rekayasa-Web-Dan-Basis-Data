export type UiThemeId = 'midnight' | 'ice-light';

export interface UiThemeOption {
  id: UiThemeId;
  label: string;
  swatch: string;
}

const THEME_STORAGE_KEY = 'tokokarsa_ui_theme_v5';
const LEGACY_THEME_STORAGE_KEY = 'tokokarsa_ui_theme_v4';

export const UI_THEMES: UiThemeOption[] = [
  { id: 'midnight', label: 'Midnight', swatch: '#070B12' },
  { id: 'ice-light', label: 'Ice Light', swatch: '#F8FAFC' },
];

export function loadUiTheme(): UiThemeId {
  if (typeof window === 'undefined') return 'midnight';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'midnight' || saved === 'ice-light') {
      return saved;
    }
    const legacy = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
    if (legacy === 'sepia') {
      return 'ice-light';
    }
  } catch {
    // Default to midnight
  }
  return 'midnight';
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
