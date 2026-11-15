import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="w-64 h-full bg-slate-950 border-r border-slate-800 flex flex-col justify-between select-none">
      
      <!-- Top Section -->
      <div class="p-4 space-y-6 overflow-y-auto">
        
        <!-- Navigation Groups -->
        <div class="space-y-1">
          <div class="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Studio Core
          </div>

          <a 
            routerLink="/dashboard" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400 group-hover:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
              </svg>
              <span>Dashboard</span>
            </div>
          </a>

          <a 
            routerLink="/components" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
              <span>Components</span>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300">12+</span>
          </a>

          <a 
            routerLink="/icons" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="7" cy="7" r="4" stroke-width="2"/>
                <rect x="13" y="3" width="8" height="8" rx="1.5" stroke-width="2"/>
                <polygon points="7 14 12 22 2 22" stroke-width="2" stroke-linejoin="round"/>
              </svg>
              <span>Icons Studio</span>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300">1700+</span>
          </a>

          <a 
            routerLink="/builder" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
              <span>Visual Builder</span>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">Drag/Drop</span>
          </a>

          <a 
            routerLink="/code-studio" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
              </svg>
              <span>Code Studio</span>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">Live</span>
          </a>
        </div>

        <!-- Design & Templates -->
        <div class="space-y-1">
          <div class="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Design & Ready-Made
          </div>

          <a 
            routerLink="/theme" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4 11.002 11.002 0 0113.882-10.518M17 17a4 4 0 01-4 4 11.002 11.002 0 01-3.18-8.82M18 10a2 2 0 11-4 0 2 2 0 014 0zm-4-4a2 2 0 11-4 0 2 2 0 014 0zm-4 4a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span>Theme Studio</span>
            </div>
          </a>

          <a 
            routerLink="/templates" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/>
              </svg>
              <span>Template Gallery</span>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">6</span>
          </a>
        </div>

        <!-- Quality & Intelligence -->
        <div class="space-y-1">
          <div class="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Intelligence & QA
          </div>

          <a 
            routerLink="/a11y" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <span>A11y Checker</span>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300">WCAG</span>
          </a>

          <a 
            routerLink="/assistant" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
              <span>Smart Assistant</span>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300">Offline</span>
          </a>

          <a 
            routerLink="/docs" 
            routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
            (click)="navigateItem.emit()"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent transition-all">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              <span>Documentation</span>
            </div>
          </a>
        </div>

      </div>

      <!-- Footer Info -->
      <div class="p-4 border-t border-slate-900 bg-slate-950/50">
        <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-semibold text-white">Engine Mode</span>
            <span class="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Standalone
            </span>
          </div>
          <div class="text-[10px] text-slate-400 mt-1">
            Angular 20 • Signals • Tailwind
          </div>
        </div>
      </div>

    </aside>
  `
})
export class SidebarComponent {
  navigateItem = output<void>();
}
