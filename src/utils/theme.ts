export type UiThemeId = 'midnight' | 'forest' | 'sepia';

export interface UiThemeOption {
  id: UiThemeId;
  label: string;
  swatch: string;
}

const THEME_STORAGE_KEY = 'tokokarsa_ui_theme_v4';

export const UI_THEMES: UiThemeOption[] = [
  { id: 'midnight', label: 'Malam', swatch: '#38BDF8' },
  { id: 'forest', label: 'Zamrud', swatch: '#34D399' },
  { id: 'sepia', label: 'Sepia', swatch: '#D97706' },
];

export function loadUiTheme(): UiThemeId {
  if (typeof window === 'undefined') return 'midnight';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'midnight' || saved === 'forest' || saved === 'sepia') {
      return saved;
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
