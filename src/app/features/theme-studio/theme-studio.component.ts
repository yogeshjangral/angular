import { Component, inject, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';
import { NotificationService } from '../../core/services/notification.service';
import { ThemeConfig } from '../../core/models/models';

@Component({
  selector: 'app-theme-studio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Theme Studio Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Theme & Style Studio</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold theme-accent-badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Live CSS Tokens
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Customize primary palettes, surface modes, typography, and border radiuses. Click "Save Changes" to apply permanently.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button 
            (click)="resetToDefaults()"
            class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all">
            Reset to Defaults
          </button>

          <button 
            (click)="saveTheme()"
            class="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 flex items-center gap-1.5 transition-all">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      <!-- Controls & Live Preview Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Left: Configuration Form (5 Cols) -->
        <div class="lg:col-span-5 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 shadow-xl">
          
          <!-- Mode Switch (Dark / Light) -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Display Mode</label>
            <div class="grid grid-cols-2 gap-2">
              <button 
                (click)="setDraftMode('dark')"
                [ngClass]="draftTheme().mode === 'dark' ? 'bg-indigo-600 text-white font-semibold shadow-md' : 'bg-slate-950 dark:bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'"
                class="p-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all">
                <span>🌙 Dark Mode</span>
              </button>
              <button 
                (click)="setDraftMode('light')"
                [ngClass]="draftTheme().mode === 'light' ? 'bg-indigo-600 text-white font-semibold shadow-md' : 'bg-slate-950 dark:bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'"
                class="p-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all">
                <span>☀️ Light Mode</span>
              </button>
            </div>
          </div>

          <!-- Primary Color Palette -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Primary Accent Color</label>
            <div class="grid grid-cols-4 sm:grid-cols-7 gap-2">
              @for (color of colorPalettes; track color.id) {
                <button 
                  (click)="setDraftPrimaryColor(color.id)"
                  [title]="color.name"
                  [class]="color.bgClass"
                  [ngClass]="draftTheme().primaryColor === color.id ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-105' : 'opacity-80 hover:opacity-100'"
                  class="theme-palette-btn h-10 rounded-xl transition-all flex items-center justify-center text-white text-xs font-bold">
                  @if (draftTheme().primaryColor === color.id) { ✓ }
                </button>
              }
            </div>
          </div>

          <!-- Border Radius -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Corner Radius</label>
            <div class="grid grid-cols-3 gap-2">
              @for (r of radiusOptions; track r.id) {
                <button 
                  (click)="setDraftRadius(r.id)"
                  [ngClass]="draftTheme().radius === r.id ? 'bg-indigo-600 text-white font-semibold' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'"
                  class="p-2.5 rounded-xl text-xs transition-all text-center">
                  {{ r.label }}
                </button>
              }
            </div>
          </div>

          <!-- Typography -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Primary Typography</label>
            <div class="grid grid-cols-2 gap-2">
              @for (f of fontOptions; track f.id) {
                <button 
                  (click)="setDraftFontFamily(f.id)"
                  [ngClass]="draftTheme().fontFamily === f.id ? 'bg-indigo-600 text-white font-semibold' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'"
                  class="p-2.5 rounded-xl text-xs transition-all text-center">
                  {{ f.label }}
                </button>
              }
            </div>
          </div>

          <!-- Spacing -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Layout Spacing Scale</label>
            <div class="grid grid-cols-3 gap-2">
              @for (sp of spacingOptions; track sp.id) {
                <button 
                  (click)="setDraftSpacing(sp.id)"
                  [ngClass]="draftTheme().spacing === sp.id ? 'bg-indigo-600 text-white font-semibold' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'"
                  class="p-2.5 rounded-xl text-xs transition-all text-center">
                  {{ sp.label }}
                </button>
              }
            </div>
          </div>

          <!-- Save Theme Action Button -->
          <div class="pt-4 border-t border-slate-800 space-y-2">
            <button 
              (click)="saveTheme()"
              class="w-full py-3 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/>
              </svg>
              <span>Save Theme & Color Changes</span>
            </button>
            <p class="text-[10px] text-center text-slate-400">
              Settings are previewed live. Only clicking "Save" will save the changes permanently.
            </p>
          </div>

        </div>

        <!-- Right: Live Real-time Theme Showcase (7 Cols) -->
        <div class="lg:col-span-7 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">
            Dynamic Theme Preview
          </div>

          <div class="p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6 shadow-2xl">
            
            <!-- Sample Header Card -->
            <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <h3 class="text-base font-bold text-white">Active Theme Configuration</h3>
                <div class="flex items-center gap-2 mt-2 flex-wrap text-xs text-slate-400">
                  <div class="flex items-center gap-1.5">
                    <span>Color:</span>
                    <span class="px-2.5 py-0.5 rounded-lg text-xs font-bold capitalize theme-accent-badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {{ draftTheme().primaryColor }}
                    </span>
                  </div>
                  <span>•</span>
                  <div class="flex items-center gap-1.5">
                    <span>Radius:</span>
                    <span class="px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase bg-slate-800 text-slate-200 border border-slate-700">
                      {{ draftTheme().radius }}
                    </span>
                  </div>
                  <span>•</span>
                  <div class="flex items-center gap-1.5">
                    <span>Font:</span>
                    <span class="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700">
                      {{ draftTheme().fontFamily }}
                    </span>
                  </div>
                </div>
              </div>
              @if (hasUnsavedChanges()) {
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  <span>Preview</span>
                </span>
              } @else {
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Saved</span>
                </span>
              }
            </div>

            <!-- Buttons Showcase -->
            <div class="space-y-2">
              <span class="text-xs font-semibold text-slate-400">Buttons & Actions</span>
              <div class="flex flex-wrap items-center gap-3">
                <button 
                  class="px-5 py-2.5 font-semibold text-white shadow-lg transition-all"
                  [ngClass]="getButtonPrimaryClass()">
                  Primary CTA
                </button>
                <button 
                  class="px-5 py-2.5 font-semibold text-slate-300 bg-slate-900 border border-slate-700 hover:bg-slate-800 transition-all"
                  [ngClass]="getRadiusClass()">
                  Secondary Outline
                </button>
              </div>
            </div>

            <!-- Form Inputs Showcase -->
            <div class="space-y-2">
              <span class="text-xs font-semibold text-slate-400">Input Fields & Badges</span>
              <div class="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  value="Sample input field value" 
                  class="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                  [ngClass]="getRadiusClass()"
                />
                <div class="flex items-center gap-2">
                  <span class="px-3 py-1 text-xs font-semibold theme-accent-badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" [ngClass]="getRadiusClass()">
                    Active Tag
                  </span>
                </div>
              </div>
            </div>

            <!-- Alert Card -->
            <div class="p-4 bg-slate-900 border border-slate-800 flex items-center gap-3 text-xs text-slate-300" [ngClass]="getRadiusClass()">
              <span class="w-2 h-2 rounded-full bg-indigo-400"></span>
              <span>All theme settings are previewed live. Click "Save Changes" to save permanently.</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  `
})
export class ThemeStudioComponent implements OnInit, OnDestroy {
  themeService = inject(ThemeService);
  notificationService = inject(NotificationService);

  // Local draft theme initialized from saved theme
  draftTheme = signal<ThemeConfig>({ ...this.themeService.savedTheme() });

  // Computed indicator of whether user has unsaved edits
  hasUnsavedChanges = computed(() => {
    const draft = this.draftTheme();
    const saved = this.themeService.savedTheme();
    return (
      draft.mode !== saved.mode ||
      draft.primaryColor !== saved.primaryColor ||
      draft.radius !== saved.radius ||
      draft.fontFamily !== saved.fontFamily ||
      draft.spacing !== saved.spacing
    );
  });

  colorPalettes: { id: ThemeConfig['primaryColor']; name: string; bgClass: string }[] = [
    { id: 'indigo', name: 'Indigo', bgClass: 'bg-indigo-600' },
    { id: 'blue', name: 'Blue', bgClass: 'bg-blue-600' },
    { id: 'emerald', name: 'Emerald', bgClass: 'bg-emerald-600' },
    { id: 'violet', name: 'Violet', bgClass: 'bg-violet-600' },
    { id: 'rose', name: 'Rose', bgClass: 'bg-rose-600' },
    { id: 'amber', name: 'Amber', bgClass: 'bg-amber-600' },
    { id: 'cyan', name: 'Cyan', bgClass: 'bg-cyan-600' }
  ];

  radiusOptions: { id: ThemeConfig['radius']; label: string }[] = [
    { id: 'none', label: 'Square (None)' },
    { id: 'sm', label: 'Small (SM)' },
    { id: 'md', label: 'Medium (MD)' },
    { id: 'lg', label: 'Large (LG)' },
    { id: 'xl', label: 'Extra Large (XL)' },
    { id: 'full', label: 'Pill (Full)' }
  ];

  fontOptions: { id: ThemeConfig['fontFamily']; label: string }[] = [
    { id: 'Inter', label: 'Inter (Default)' },
    { id: 'JetBrains Mono', label: 'JetBrains Mono' },
    { id: 'Roboto', label: 'Roboto' },
    { id: 'Poppins', label: 'Poppins' }
  ];

  spacingOptions: { id: ThemeConfig['spacing']; label: string }[] = [
    { id: 'compact', label: 'Compact' },
    { id: 'normal', label: 'Normal' },
    { id: 'spacious', label: 'Spacious' }
  ];

  ngOnInit(): void {
    this.draftTheme.set({ ...this.themeService.savedTheme() });
  }

  ngOnDestroy(): void {
    // If user leaves the page without clicking Save, revert any preview back to saved theme
    if (this.hasUnsavedChanges()) {
      this.themeService.revertToSaved();
    }
  }

  setDraftMode(mode: 'dark' | 'light'): void {
    this.draftTheme.update(t => ({ ...t, mode }));
    this.themeService.previewTheme(this.draftTheme());
  }

  setDraftPrimaryColor(color: ThemeConfig['primaryColor']): void {
    this.draftTheme.update(t => ({ ...t, primaryColor: color }));
    this.themeService.previewTheme(this.draftTheme());
  }

  setDraftRadius(radius: ThemeConfig['radius']): void {
    this.draftTheme.update(t => ({ ...t, radius }));
    this.themeService.previewTheme(this.draftTheme());
  }

  setDraftFontFamily(font: ThemeConfig['fontFamily']): void {
    this.draftTheme.update(t => ({ ...t, fontFamily: font }));
    this.themeService.previewTheme(this.draftTheme());
  }

  setDraftSpacing(spacing: ThemeConfig['spacing']): void {
    this.draftTheme.update(t => ({ ...t, spacing }));
    this.themeService.previewTheme(this.draftTheme());
  }

  getRadiusClass(): string {
    const r = this.draftTheme().radius;
    switch (r) {
      case 'none': return 'rounded-none';
      case 'sm': return 'rounded-sm';
      case 'md': return 'rounded-md';
      case 'lg': return 'rounded-lg';
      case 'xl': return 'rounded-2xl';
      case 'full': return 'rounded-full';
      default: return 'rounded-xl';
    }
  }

  getButtonPrimaryClass(): string {
    const col = this.draftTheme().primaryColor;
    const radius = this.getRadiusClass();
    const colorMap: Record<string, string> = {
      indigo: 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30',
      blue: 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30',
      emerald: 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30',
      violet: 'bg-violet-600 hover:bg-violet-500 shadow-violet-600/30',
      rose: 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30',
      amber: 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/30',
      cyan: 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-600/30'
    };
    return `${radius} ${colorMap[col] || colorMap['indigo']}`;
  }

  saveTheme(): void {
    this.themeService.saveTheme(this.draftTheme());
    this.notificationService.show('Theme and color changes saved successfully!', 'success');
  }

  resetToDefaults(): void {
    this.draftTheme.set({ ...this.themeService.getDefaultTheme() });
    this.themeService.previewTheme(this.draftTheme());
    this.notificationService.show('Preview reset to defaults. Click "Save Changes" to save permanently.', 'info');
  }
}
