import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ComponentRegistryService } from '../../core/services/component-registry.service';
import { IconRegistryService } from '../../core/services/icon-registry.service';
import { TemplateService } from '../../core/services/template.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-8 animate-fade-in">
      
      <!-- Welcome Hero Banner -->
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 p-8 shadow-2xl">
        <div class="relative z-10 max-w-2xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
            NgCraft Studio v20.3 Production Suite
          </div>
          <h1 class="text-3xl md:text-4xl font-black text-white tracking-tight">
            Design & Compose <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Angular Apps</span> with Tailwind Power
          </h1>
          <p class="mt-3 text-sm text-slate-400 leading-relaxed">
            The developer workspace for building modern Angular standalone components, prototyping visually, and exporting clean TypeScript code with zero backend overhead.
          </p>
          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a 
              routerLink="/builder" 
              class="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
              <span>Launch Visual Builder</span>
            </a>
            <a 
              routerLink="/components" 
              class="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-700 hover:bg-slate-800 transition-all flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
              </svg>
              <span>Browse Components</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Key Metrics Row -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <!-- Total Components -->
        <a routerLink="/components" class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-indigo-500/50 hover:bg-slate-900 transition-all group block shadow-lg">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Components</span>
            <div class="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
            </div>
          </div>
          <div class="mt-4 flex items-baseline gap-2">
            <span class="text-3xl font-extrabold text-white">{{ compService.components().length }}</span>
            <span class="text-xs font-semibold text-emerald-400">100% Standalone</span>
          </div>
          <p class="mt-1 text-[11px] text-slate-400">Buttons, Inputs, Cards, Tables, Nav</p>
        </a>

        <!-- Total Icons -->
        <a routerLink="/icons" class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-indigo-500/50 hover:bg-slate-900 transition-all group block shadow-lg">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Icons Collection</span>
            <div class="w-9 h-9 rounded-xl theme-accent-badge bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="7" cy="7" r="4" stroke-width="2"/>
                <rect x="13" y="3" width="8" height="8" rx="1.5" stroke-width="2"/>
                <polygon points="7 14 12 22 2 22" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
          <div class="mt-4 flex items-baseline gap-2">
            <span class="text-3xl font-extrabold text-white">{{ iconService.icons().length }}</span>
            <span class="text-xs font-semibold theme-accent-text text-indigo-400">Curated SVG Icons</span>
          </div>
          <p class="mt-1 text-[11px] text-slate-400">Downloadable & copyable SVG code</p>
        </a>

        <!-- Full Templates -->
        <a routerLink="/templates" class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-emerald-500/50 hover:bg-slate-900 transition-all group block shadow-lg">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Page Templates</span>
            <div class="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/>
              </svg>
            </div>
          </div>
          <div class="mt-4 flex items-baseline gap-2">
            <span class="text-3xl font-extrabold text-white">{{ templateService.templates().length }}</span>
            <span class="text-xs font-semibold text-emerald-400">Ready to Ship</span>
          </div>
          <p class="mt-1 text-[11px] text-slate-400">Landing, Dashboards, Auth, Admin</p>
        </a>

        <!-- Theme Engine Metric Card -->
        <a routerLink="/theme" class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-amber-500/50 hover:bg-slate-900 transition-all group block shadow-lg">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Theme Engine</span>
            <div class="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4 11.002 11.002 0 0113.882-10.518M17 17a4 4 0 01-4 4 11.002 11.002 0 01-3.18-8.82M18 10a2 2 0 11-4 0 2 2 0 014 0zm-4-4a2 2 0 11-4 0 2 2 0 014 0zm-4 4a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
          </div>
          <div class="mt-4 flex items-baseline gap-2">
            <span class="text-3xl font-extrabold text-white">Day & Night</span>
            <span class="text-xs font-semibold text-amber-400">Reactive</span>
          </div>
          <p class="mt-1 text-[11px] text-slate-400">Color palettes, radius & typography</p>
        </a>

      </div>

      <!-- Quick Navigation Grid -->
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-bold text-white flex items-center gap-2">
            <span>Studio Tools & Workflows</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Visual Builder Card -->
          <a routerLink="/builder" class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/90 transition-all flex flex-col justify-between group">
            <div>
              <div class="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </div>
              <h3 class="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">Visual Drag-and-Drop Builder</h3>
              <p class="text-xs text-slate-400 mt-1 leading-relaxed">
                Add, reorder, and configure components on a live interactive canvas. Exports clean Angular TypeScript and HTML templates.
              </p>
            </div>
            <div class="mt-4 flex items-center text-xs font-semibold text-indigo-400">
              Open Canvas Builder →
            </div>
          </a>

          <!-- Code Studio Card -->
          <a routerLink="/code-studio" class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/90 transition-all flex flex-col justify-between group">
            <div>
              <div class="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                </svg>
              </div>
              <h3 class="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">Interactive Code Studio</h3>
              <p class="text-xs text-slate-400 mt-1 leading-relaxed">
                Live side-by-side HTML & TypeScript code editor with instant real-time component preview and download features.
              </p>
            </div>
            <div class="mt-4 flex items-center text-xs font-semibold text-amber-400">
              Launch Code Studio →
            </div>
          </a>

          <!-- Theme Studio Card -->
          <a routerLink="/theme" class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/90 transition-all flex flex-col justify-between group">
            <div>
              <div class="w-10 h-10 rounded-xl theme-accent-badge bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4 11.002 11.002 0 0113.882-10.518M17 17a4 4 0 01-4 4 11.002 11.002 0 01-3.18-8.82M18 10a2 2 0 11-4 0 2 2 0 014 0zm-4-4a2 2 0 11-4 0 2 2 0 014 0zm-4 4a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <h3 class="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">Theme & Style Studio</h3>
              <p class="text-xs text-slate-400 mt-1 leading-relaxed">
                Customize colors, fonts, border radiuses, and toggle dark/light themes with real-time UI preview and LocalStorage sync.
              </p>
            </div>
            <div class="mt-4 flex items-center text-xs font-semibold theme-accent-text text-indigo-400">
              Customize Theme →
            </div>
          </a>
        </div>
      </div>

      <!-- Favorites & Recents Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Favorites List -->
        <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-white flex items-center gap-2">
              <svg class="w-4 h-4 text-amber-400" fill="currentColor" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Favorite Components</span>
            </h3>
            <a routerLink="/components" class="text-xs font-semibold text-indigo-400 hover:text-indigo-300">View All</a>
          </div>

          <div class="space-y-3">
            @for (comp of compService.favoriteComponents(); track comp.id) {
              <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-colors">
                <div>
                  <div class="text-xs font-semibold text-white">{{ comp.name }}</div>
                  <div class="text-[11px] text-slate-400">{{ comp.category }}</div>
                </div>
                <div class="flex items-center gap-2">
                  <button 
                    (click)="copyCode(comp.htmlCode)"
                    class="px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                    Copy Code
                  </button>
                  <a 
                    [routerLink]="['/components']" 
                    [queryParams]="{ id: comp.id }"
                    class="p-1.5 text-slate-400 hover:text-indigo-400 transition-colors">
                    →
                  </a>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Recently Used List -->
        <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-white flex items-center gap-2">
              <svg class="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span>Recently Viewed</span>
            </h3>
            <a routerLink="/components" class="text-xs font-semibold text-indigo-400 hover:text-indigo-300">Browse</a>
          </div>

          <div class="space-y-3">
            @for (comp of compService.recentComponents(); track comp.id) {
              <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-colors">
                <div>
                  <div class="text-xs font-semibold text-white">{{ comp.name }}</div>
                  <div class="text-[11px] text-slate-400">{{ comp.category }}</div>
                </div>
                <div class="flex items-center gap-2">
                  <button 
                    (click)="copyCode(comp.htmlCode)"
                    class="px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                    Copy Code
                  </button>
                  <a 
                    [routerLink]="['/components']" 
                    [queryParams]="{ id: comp.id }"
                    class="p-1.5 text-slate-400 hover:text-indigo-400 transition-colors">
                    →
                  </a>
                </div>
              </div>
            }
          </div>
        </div>

      </div>

    </div>
  `
})
export class DashboardComponent {
  compService = inject(ComponentRegistryService);
  iconService = inject(IconRegistryService);
  templateService = inject(TemplateService);
  notificationService = inject(NotificationService);

  copyCode(code: string): void {
    this.notificationService.copyToClipboard(code, 'Component code copied!');
  }
}
