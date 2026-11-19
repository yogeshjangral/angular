import { Component, inject, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ComponentRegistryService } from '../../core/services/component-registry.service';
import { IconRegistryService } from '../../core/services/icon-registry.service';
import { TemplateService } from '../../core/services/template.service';

export interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  type: 'component' | 'icon' | 'template';
  route: string;
  queryParams?: Record<string, string>;
}

@Component({
  selector: 'app-search-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed inset-0 z-50 bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-fade-in" (click)="close()">
      <div 
        class="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-scale-up" 
        (click)="$event.stopPropagation()">
        
        <!-- Search Input Header -->
        <div class="relative border-b border-slate-200 dark:border-slate-800 flex items-center px-4 py-3">
          <svg class="w-5 h-5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input 
            #searchInput
            type="text" 
            [value]="query()"
            (input)="onInput($event)"
            placeholder="Search all components, icons, or templates..." 
            class="w-full bg-transparent border-0 pl-3 pr-8 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            autofocus
          />
          <button (click)="close()" class="px-2 py-1 text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded border border-slate-200 dark:border-slate-700">ESC</button>
        </div>

        <!-- Results List -->
        <div class="max-h-96 overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-slate-800/40">
          @if (filteredResults().length === 0) {
            <div class="p-8 text-center text-xs text-slate-400">
              No matching items found for "{{ query() }}".
            </div>
          } @else {
            @for (item of filteredResults(); track item.id) {
              <div 
                (click)="navigate(item)"
                class="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer transition-colors group">
                <div class="flex items-center gap-3">
                  <span 
                    class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                    [ngClass]="{
                      'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30': item.type === 'component' || item.type === 'icon',
                      'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30': item.type === 'template'
                    }">
                    {{ item.type }}
                  </span>
                  <div>
                    <div class="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {{ item.title }}
                    </div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400">{{ item.category }}</div>
                  </div>
                </div>
                <div class="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 text-xs">
                  →
                </div>
              </div>
            }
          }
        </div>

        <!-- Footer -->
        <div class="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <div class="flex items-center gap-4">
            <span>Navigate with <kbd class="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300">↑</kbd> <kbd class="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300">↓</kbd></span>
            <span>Select with <kbd class="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300">↵</kbd></span>
          </div>
          <div>NgCraft Studio</div>
        </div>

      </div>
    </div>
  `
})
export class SearchModalComponent {
  private router = inject(Router);
  private compService = inject(ComponentRegistryService);
  private iconService = inject(IconRegistryService);
  private templateService = inject(TemplateService);

  closed = output<void>();

  query = signal('');

  allSearchItems = computed<SearchResultItem[]>(() => {
    const list: SearchResultItem[] = [];

    // Components
    this.compService.components().forEach(c => {
      list.push({
        id: c.id,
        title: c.name,
        category: `Component • ${c.category}`,
        type: 'component',
        route: '/components',
        queryParams: { id: c.id }
      });
    });

    // Icons
    this.iconService.icons().forEach(i => {
      list.push({
        id: i.id,
        title: `${i.name} Icon`,
        category: `Icon • ${i.category}`,
        type: 'icon',
        route: '/icons',
        queryParams: { q: i.name }
      });
    });

    // Templates
    this.templateService.templates().forEach(t => {
      list.push({
        id: t.id,
        title: t.title,
        category: `Template • ${t.category}`,
        type: 'template',
        route: '/templates',
        queryParams: { id: t.id }
      });
    });

    return list;
  });

  filteredResults = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.allSearchItems().slice(0, 10);
    return this.allSearchItems()
      .filter(item => item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q))
      .slice(0, 15);
  });

  onInput(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
  }

  navigate(item: SearchResultItem): void {
    this.router.navigate([item.route], { queryParams: item.queryParams });
    this.close();
  }

  close(): void {
    this.closed.emit();
  }
}
