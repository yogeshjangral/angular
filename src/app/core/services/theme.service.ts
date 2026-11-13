import { Injectable, signal, effect } from '@angular/core';
import { ThemeConfig } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'ngcraft_theme';

  private defaultTheme: ThemeConfig = {
    mode: 'dark',
    primaryColor: 'indigo',
    radius: 'lg',
    fontFamily: 'Inter',
    spacing: 'normal'
  };

  theme = signal<ThemeConfig>(this.loadTheme());

  constructor() {
    // Effect to apply changes to DOM whenever theme signal changes
    effect(() => {
      const current = this.theme();
      this.saveTheme(current);
      this.applyThemeToDOM(current);
    });
  }

  private loadTheme(): ThemeConfig {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return { ...this.defaultTheme, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback if localStorage unavailable
    }
    return this.defaultTheme;
  }

  private saveTheme(config: ThemeConfig): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors
    }
  }

  private applyThemeToDOM(config: ThemeConfig): void {
    const root = document.documentElement;
    if (config.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }

  toggleDarkMode(): void {
    this.theme.update(t => ({
      ...t,
      mode: t.mode === 'dark' ? 'light' : 'dark'
    }));
  }

  setPrimaryColor(color: ThemeConfig['primaryColor']): void {
    this.theme.update(t => ({ ...t, primaryColor: color }));
  }

  setRadius(radius: ThemeConfig['radius']): void {
    this.theme.update(t => ({ ...t, radius }));
  }

  setFontFamily(font: ThemeConfig['fontFamily']): void {
    this.theme.update(t => ({ ...t, fontFamily: font }));
  }

  setSpacing(spacing: ThemeConfig['spacing']): void {
    this.theme.update(t => ({ ...t, spacing }));
  }

  resetTheme(): void {
    this.theme.set(this.defaultTheme);
  }
}
