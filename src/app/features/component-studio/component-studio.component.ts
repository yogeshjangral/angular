import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ComponentRegistryService } from '../../core/services/component-registry.service';
import { NotificationService } from '../../core/services/notification.service';
import { ComponentItem } from '../../core/models/models';

@Component({
  selector: 'app-component-studio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Studio Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Angular Component Studio</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {{ compService.components().length }} Components
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Browse, preview, and copy production-ready Angular Standalone components styled exclusively with Tailwind CSS.
          </p>
        </div>

        <!-- Viewport Preview Mode Switcher -->
        <div class="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 self-start md:self-auto">
          <button 
            (click)="viewport.set('desktop')"
            [ngClass]="viewport() === 'desktop' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'"
            class="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
            title="Desktop 100% width">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span class="hidden sm:inline">Desktop</span>
          </button>
          <button 
            (click)="viewport.set('tablet')"
            [ngClass]="viewport() === 'tablet' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'"
            class="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
            title="Tablet 768px">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
            <span class="hidden sm:inline">Tablet</span>
          </button>
          <button 
            (click)="viewport.set('mobile')"
            [ngClass]="viewport() === 'mobile' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'"
            class="px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
            title="Mobile 380px">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
            <span class="hidden sm:inline">Mobile</span>
          </button>
        </div>
      </div>

      <!-- Filters & Category Navigation -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        <!-- Category Pills -->
        <div class="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          @for (cat of compService.categories(); track cat) {
            <button 
              (click)="selectedCategory.set(cat)"
              class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
              [ngClass]="selectedCategory() === cat ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'">
              {{ cat }}
            </button>
          }
        </div>

        <!-- Search input -->
        <div class="relative w-full sm:w-64">
          <input 
            type="text" 
            [value]="searchQuery()" 
            (input)="onSearchInput($event)"
            placeholder="Filter components..." 
            class="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          />
          <svg class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>

      </div>

      <!-- Components Showcase Feed -->
      <div class="space-y-8">
        @if (filteredComponents().length === 0) {
          <div class="p-12 text-center rounded-3xl bg-slate-900/60 border border-slate-800">
            <div class="text-sm font-semibold text-slate-300">No components match your query.</div>
            <p class="text-xs text-slate-500 mt-1">Try clearing filters or changing category.</p>
          </div>
        } @else {
          @for (comp of filteredComponents(); track comp.id) {
            <div 
              [id]="comp.id"
              class="rounded-3xl bg-slate-900/80 border border-slate-800 overflow-hidden shadow-2xl transition-all">
              
              <!-- Card Header -->
              <div class="p-5 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-950/40">
                <div>
                  <div class="flex items-center gap-2">
                    <h2 class="text-base font-bold text-white">{{ comp.name }}</h2>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-800 text-slate-300 border border-slate-700">
                      {{ comp.category }}
                    </span>
                  </div>
                  <p class="text-xs text-slate-400 mt-1">{{ comp.description }}</p>
                </div>

                <div class="flex items-center gap-2 self-end sm:self-auto">
                  <!-- Favorite Toggle -->
                  <button 
                    (click)="toggleFav(comp.id)"
                    class="p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-800 border border-slate-800 transition-colors"
                    [title]="isFavorite(comp.id) ? 'Remove from favorites' : 'Add to favorites'">
                    <svg class="w-4 h-4" [ngClass]="isFavorite(comp.id) ? 'text-amber-400 fill-amber-400' : 'text-slate-400'" viewBox="0 0 24 24" stroke="currentColor" fill="none">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
                    </svg>
                  </button>

                  <!-- Code View Toggle (Preview vs HTML vs TS) -->
                  <div class="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
                    <button 
                      (click)="setActiveTab(comp.id, 'preview')"
                      [ngClass]="getActiveTab(comp.id) === 'preview' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'"
                      class="px-2.5 py-1 rounded-lg text-xs transition-all">
                      Preview
                    </button>
                    <button 
                      (click)="setActiveTab(comp.id, 'html')"
                      [ngClass]="getActiveTab(comp.id) === 'html' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'"
                      class="px-2.5 py-1 rounded-lg text-xs transition-all">
                      HTML
                    </button>
                    <button 
                      (click)="setActiveTab(comp.id, 'ts')"
                      [ngClass]="getActiveTab(comp.id) === 'ts' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'"
                      class="px-2.5 py-1 rounded-lg text-xs transition-all">
                      TypeScript
                    </button>
                  </div>

                  <!-- Quick Copy Button -->
                  <button 
                    (click)="copyComponentCode(comp)"
                    class="px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all flex items-center gap-1.5 shadow-md">
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/>
                    </svg>
                    <span>Copy</span>
                  </button>
                </div>
              </div>

              <!-- Main Card Body: Live Preview or Code -->
              @if (getActiveTab(comp.id) === 'preview') {
                <div class="p-6 md:p-10 flex items-center justify-center bg-slate-950/30 min-h-[180px] overflow-x-auto">
                  <div 
                    class="transition-all duration-300 w-full flex items-center justify-center"
                    [ngClass]="{
                      'max-w-full': viewport() === 'desktop',
                      'max-w-2xl border border-dashed border-slate-700/50 p-6 rounded-2xl bg-slate-900/30': viewport() === 'tablet',
                      'max-w-sm border border-dashed border-slate-700/50 p-4 rounded-2xl bg-slate-900/30': viewport() === 'mobile'
                    }">
                    <div [innerHTML]="sanitize(comp.htmlCode)" class="w-full flex items-center justify-center"></div>
                  </div>
                </div>
              } @else if (getActiveTab(comp.id) === 'html') {
                <div class="relative bg-slate-950 p-5 overflow-x-auto text-xs font-mono text-indigo-300 leading-relaxed border-t border-slate-800">
                  <button 
                    (click)="copyCode(comp.htmlCode, 'HTML code copied!')"
                    class="absolute top-3 right-3 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs">
                    Copy HTML
                  </button>
                  <pre><code>{{ comp.htmlCode }}</code></pre>
                </div>
              } @else {
                <div class="relative bg-slate-950 p-5 overflow-x-auto text-xs font-mono text-purple-300 leading-relaxed border-t border-slate-800">
                  <button 
                    (click)="copyCode(comp.tsCode, 'TypeScript component copied!')"
                    class="absolute top-3 right-3 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs">
                    Copy TypeScript
                  </button>
                  <pre><code>{{ comp.tsCode }}</code></pre>
                </div>
              }

              <!-- Tags Footer -->
              <div class="px-5 py-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-slate-500">Tags:</span>
                  @for (tag of comp.tags; track tag) {
                    <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">#{{ tag }}</span>
                  }
                </div>
                <div class="text-slate-500 font-mono">Angular 20 Standalone</div>
              </div>

            </div>
          }
        }
      </div>

    </div>
  `
})
export class ComponentStudioComponent implements OnInit {
  compService = inject(ComponentRegistryService);
  notificationService = inject(NotificationService);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);

  selectedCategory = signal<string>('All');
  searchQuery = signal<string>('');
  viewport = signal<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Track active tab for each component (preview | html | ts)
  private activeTabs = signal<Record<string, 'preview' | 'html' | 'ts'>>({});

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        const target = this.compService.getComponentById(params['id']);
        if (target) {
          this.selectedCategory.set('All');
          this.searchQuery.set(target.name);
          this.compService.recordRecent(target.id);
        }
      }
    });
  }

  filteredComponents = computed(() => {
    const cat = this.selectedCategory();
    const q = this.searchQuery().toLowerCase().trim();

    return this.compService.components().filter(comp => {
      const matchCat = cat === 'All' || comp.category === cat;
      const matchQ = !q ||
        comp.name.toLowerCase().includes(q) ||
        comp.description.toLowerCase().includes(q) ||
        comp.tags.some(t => t.toLowerCase().includes(q));

      return matchCat && matchQ;
    });
  });

  onSearchInput(e: Event): void {
    this.searchQuery.set((e.target as HTMLInputElement).value);
  }

  isFavorite(id: string): boolean {
    return this.compService.favorites().includes(id);
  }

  toggleFav(id: string): void {
    this.compService.toggleFavorite(id);
    const isNowFav = this.isFavorite(id);
    this.notificationService.show(
      isNowFav ? 'Added to favorites' : 'Removed from favorites',
      'info'
    );
  }

  getActiveTab(id: string): 'preview' | 'html' | 'ts' {
    return this.activeTabs()[id] || 'preview';
  }

  setActiveTab(id: string, tab: 'preview' | 'html' | 'ts'): void {
    this.activeTabs.update(tabs => ({ ...tabs, [id]: tab }));
    this.compService.recordRecent(id);
  }

  copyComponentCode(comp: ComponentItem): void {
    const currentTab = this.getActiveTab(comp.id);
    const code = currentTab === 'ts' ? comp.tsCode : comp.htmlCode;
    this.copyCode(code, `${comp.name} code copied!`);
    this.compService.recordRecent(comp.id);
  }

  copyCode(text: string, message: string): void {
    this.notificationService.copyToClipboard(text, message);
  }

  sanitize(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
