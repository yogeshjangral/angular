import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { IconRegistryService } from '../../core/services/icon-registry.service';
import { NotificationService } from '../../core/services/notification.service';
import { IconItem } from '../../core/models/models';

@Component({
  selector: 'app-icons-studio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Icons Studio Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Icons Studio</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
              {{ iconService.icons().length }} Icons
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Downloadable & copyable SVG icons formatted cleanly for Angular templates and Lucide compatibility.
          </p>
        </div>

        <!-- Customizer Toolbar: Size & Color -->
        <div class="flex items-center gap-3 flex-wrap">
          
          <!-- Size Selector -->
          <div class="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <span class="text-[11px] text-slate-500 px-2">Size:</span>
            @for (sz of [16, 20, 24, 32, 40]; track sz) {
              <button 
                (click)="selectedSize.set(sz)"
                [ngClass]="selectedSize() === sz ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'"
                class="px-2 py-1 rounded-lg transition-all text-xs">
                {{ sz }}
              </button>
            }
          </div>

          <!-- Color Selector -->
          <div class="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <span class="text-[11px] text-slate-500 px-2">Color:</span>
            @for (col of colorOptions; track col.name) {
              <button 
                (click)="selectedColor.set(col.cssClass)"
                [title]="col.name"
                [class]="col.dotClass"
                [ngClass]="selectedColor() === col.cssClass ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-110' : 'opacity-80 hover:opacity-100'"
                class="w-5 h-5 rounded-full transition-all">
              </button>
            }
          </div>

        </div>
      </div>

      <!-- Filters & Search -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        <!-- Category Buttons -->
        <div class="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          @for (cat of iconService.categories(); track cat) {
            <button 
              (click)="selectedCategory.set(cat)"
              class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
              [ngClass]="selectedCategory() === cat ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'">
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
            placeholder="Search icons by name..." 
            class="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-purple-500"
          />
          <svg class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>

      </div>

      <!-- Icons Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        @for (icon of filteredIcons(); track icon.id) {
          <div class="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all flex flex-col items-center justify-between group shadow-lg">
            
            <!-- Category Chip -->
            <div class="w-full flex justify-between items-center text-[10px] text-slate-500 mb-3">
              <span>{{ icon.category }}</span>
              <button 
                (click)="downloadSvg(icon)"
                title="Download SVG file"
                class="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-white transition-opacity">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
              </button>
            </div>

            <!-- Icon Preview Area -->
            <div class="my-4 flex items-center justify-center h-14">
              <svg 
                [ngClass]="selectedColor()"
                [style.width.px]="selectedSize()"
                [style.height.px]="selectedSize()"
                class="transition-all duration-200"
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                stroke-width="2" 
                stroke-linecap="round" 
                stroke-linejoin="round"
                [innerHTML]="sanitize(icon.svgPath)">
              </svg>
            </div>

            <!-- Icon Name -->
            <div class="text-xs font-semibold text-white group-hover:text-purple-400 transition-colors text-center truncate w-full mb-3">
              {{ icon.name }}
            </div>

            <!-- Quick Action Buttons -->
            <div class="w-full grid grid-cols-2 gap-1.5 pt-2 border-t border-slate-800/80">
              <button 
                (click)="copySvg(icon)"
                class="px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-center"
                title="Copy SVG markup">
                SVG
              </button>
              <button 
                (click)="copyAngularTag(icon)"
                class="px-2 py-1 text-[11px] font-medium text-purple-300 hover:text-white bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/30 rounded-lg transition-colors text-center"
                title="Copy Angular snippet">
                Angular
              </button>
            </div>

          </div>
        }
      </div>

      <!-- Usage Example Guide Box -->
      <div class="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h3 class="text-sm font-bold text-white flex items-center gap-2">
          <span>How to use icons in your Angular components</span>
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-indigo-300">
            <div class="text-[11px] text-slate-500 font-sans mb-2 font-semibold">Option A: Pure SVG Template Snippet</div>
            <pre><code>&lt;svg class="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"&gt;
  &lt;!-- Copied SVG inner paths --&gt;
&lt;/svg&gt;</code></pre>
          </div>
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-purple-300">
            <div class="text-[11px] text-slate-500 font-sans mb-2 font-semibold">Option B: Download SVG Asset</div>
            <pre><code>&lt;!-- Downloaded directly to public/assets/icons/ --&gt;
&lt;img src="assets/icons/home.svg" class="w-5 h-5" alt="Home" /&gt;</code></pre>
          </div>
        </div>
      </div>

    </div>
  `
})
export class IconsStudioComponent implements OnInit {
  iconService = inject(IconRegistryService);
  notificationService = inject(NotificationService);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);

  selectedCategory = signal<string>('All');
  searchQuery = signal<string>('');
  selectedSize = signal<number>(24);
  selectedColor = signal<string>('text-white');

  colorOptions = [
    { name: 'White', cssClass: 'text-white', dotClass: 'bg-white' },
    { name: 'Indigo', cssClass: 'text-indigo-400', dotClass: 'bg-indigo-500' },
    { name: 'Purple', cssClass: 'text-purple-400', dotClass: 'bg-purple-500' },
    { name: 'Emerald', cssClass: 'text-emerald-400', dotClass: 'bg-emerald-500' },
    { name: 'Rose', cssClass: 'text-rose-400', dotClass: 'bg-rose-500' },
    { name: 'Amber', cssClass: 'text-amber-400', dotClass: 'bg-amber-500' },
    { name: 'Cyan', cssClass: 'text-cyan-400', dotClass: 'bg-cyan-500' }
  ];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery.set(params['q']);
      }
    });
  }

  filteredIcons = computed(() => {
    const cat = this.selectedCategory();
    const q = this.searchQuery().toLowerCase().trim();

    return this.iconService.icons().filter(icon => {
      const matchCat = cat === 'All' || icon.category === cat;
      const matchQ = !q ||
        icon.name.toLowerCase().includes(q) ||
        icon.tags.some(t => t.toLowerCase().includes(q));

      return matchCat && matchQ;
    });
  });

  onSearchInput(e: Event): void {
    this.searchQuery.set((e.target as HTMLInputElement).value);
  }

  copySvg(icon: IconItem): void {
    const svg = this.iconService.generateSvgString(icon, this.selectedSize());
    this.notificationService.copyToClipboard(svg, `${icon.name} SVG copied!`);
  }

  copyAngularTag(icon: IconItem): void {
    const snippet = `<svg class="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">\n  ${icon.svgPath}\n</svg>`;
    this.notificationService.copyToClipboard(snippet, `${icon.name} Angular snippet copied!`);
  }

  downloadSvg(icon: IconItem): void {
    const svg = this.iconService.generateSvgString(icon, this.selectedSize());
    this.notificationService.downloadFile(`${icon.id}.svg`, svg, 'image/svg+xml');
  }

  sanitize(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }
}
