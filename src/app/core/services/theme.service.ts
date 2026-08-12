import { Injectable, signal, effect, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Signal to hold the current theme state
  theme = signal<Theme>('dark');
  private readonly THEME_KEY = 'portfolio-theme';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.initTheme();

      // Whenever the signal changes, update the DOM and localStorage
      effect(() => {
        const currentTheme = this.theme();
        this.applyTheme(currentTheme);
        localStorage.setItem(this.THEME_KEY, currentTheme);
      });
    }
  }

  private initTheme() {
    // 1. Check local storage
    const storedTheme = localStorage.getItem(this.THEME_KEY) as Theme;
    if (storedTheme) {
      this.theme.set(storedTheme);
      return;
    }

    // 2. Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (!prefersDark) {
      this.theme.set('light');
    } else {
      // Default is dark anyway
      this.theme.set('dark');
    }
  }

  private applyTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  toggleTheme() {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
  }
}
