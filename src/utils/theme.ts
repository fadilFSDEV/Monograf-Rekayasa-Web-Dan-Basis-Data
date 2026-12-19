export type UiThemeId = 'charcoal' | 'forest' | 'sepia';

export interface UiThemeOption {
  id: UiThemeId;
  label: string;
  swatch: string;
}

const THEME_STORAGE_KEY = 'tokokarsa_ui_theme_v2';

export const UI_THEMES: UiThemeOption[] = [
  { id: 'charcoal', label: 'Arang', swatch: '#52525B' },
  { id: 'forest', label: 'Hutan', swatch: '#4B6E66' },
  { id: 'sepia', label: 'Kertas', swatch: '#B89B72' },
];

export function loadUiTheme(): UiThemeId {
  if (typeof window === 'undefined') return 'charcoal';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'charcoal' || saved === 'forest' || saved === 'sepia') {
      return saved;
    }
  } catch {
    // Default to charcoal
  }
  return 'charcoal';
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
