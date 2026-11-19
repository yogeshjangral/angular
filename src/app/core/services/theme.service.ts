import { Injectable, signal } from '@angular/core';
import { ThemeConfig } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'ngcraft_theme';

  readonly defaultTheme: ThemeConfig = {
    mode: 'dark',
    primaryColor: 'indigo',
    radius: 'lg',
    fontFamily: 'Inter',
    spacing: 'normal'
  };

  // The permanent theme saved in LocalStorage
  savedTheme = signal<ThemeConfig>(this.loadTheme());

  // The currently applied theme (can be in preview state)
  theme = signal<ThemeConfig>(this.loadTheme());

  constructor() {
    const initial = this.loadTheme();
    this.savedTheme.set(initial);
    this.theme.set(initial);
    this.applyThemeToDOM(initial);
  }

  getDefaultTheme(): ThemeConfig {
    return { ...this.defaultTheme };
  }

  loadTheme(): ThemeConfig {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return { ...this.defaultTheme, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback if localStorage unavailable
    }
    return { ...this.defaultTheme };
  }

  // Persist permanently to LocalStorage and commit to active theme
  saveTheme(config: ThemeConfig = this.theme()): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors
    }
    this.savedTheme.set({ ...config });
    this.theme.set({ ...config });
    this.applyThemeToDOM(config);
  }

  // Temporary preview in DOM without saving to LocalStorage
  previewTheme(config: ThemeConfig): void {
    this.theme.set({ ...config });
    this.applyThemeToDOM(config);
  }

  // Revert preview back to saved LocalStorage theme
  revertToSaved(): void {
    const saved = this.savedTheme();
    this.theme.set({ ...saved });
    this.applyThemeToDOM(saved);
  }

  applyThemeToDOM(config: ThemeConfig): void {
    const root = document.documentElement;
    if (config.mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    root.setAttribute('data-theme-mode', config.mode);
    root.setAttribute('data-theme-color', config.primaryColor);
    root.setAttribute('data-theme-radius', config.radius);
    root.style.colorScheme = config.mode;
    if (config.fontFamily) {
      root.style.fontFamily = `"${config.fontFamily}", system-ui, -apple-system, sans-serif`;
      document.body.style.fontFamily = `"${config.fontFamily}", system-ui, -apple-system, sans-serif`;
    }
  }

  // Quick toggle in Header
  toggleDarkMode(): void {
    const current = this.savedTheme();
    const newMode: 'dark' | 'light' = current.mode === 'dark' ? 'light' : 'dark';
    const updated: ThemeConfig = { ...current, mode: newMode };
    this.saveTheme(updated);
  }

  setMode(mode: 'dark' | 'light'): void {
    const updated: ThemeConfig = { ...this.savedTheme(), mode };
    this.saveTheme(updated);
  }

  setPrimaryColor(color: ThemeConfig['primaryColor']): void {
    const updated: ThemeConfig = { ...this.savedTheme(), primaryColor: color };
    this.saveTheme(updated);
  }

  setRadius(radius: ThemeConfig['radius']): void {
    const updated: ThemeConfig = { ...this.savedTheme(), radius };
    this.saveTheme(updated);
  }

  setFontFamily(font: ThemeConfig['fontFamily']): void {
    const updated: ThemeConfig = { ...this.savedTheme(), fontFamily: font };
    this.saveTheme(updated);
  }

  setSpacing(spacing: ThemeConfig['spacing']): void {
    const updated: ThemeConfig = { ...this.savedTheme(), spacing };
    this.saveTheme(updated);
  }

  resetTheme(): void {
    this.saveTheme(this.defaultTheme);
  }
}
