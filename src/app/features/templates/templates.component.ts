import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TemplateService } from '../../core/services/template.service';
import { NotificationService } from '../../core/services/notification.service';
import { TemplateItem } from '../../core/models/models';

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Templates Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Template Gallery</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {{ templateService.templates().length }} Production Blueprints
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Production-grade page templates crafted for Angular 20 with Tailwind CSS. Ready to preview and export.
          </p>
        </div>
      </div>

      <!-- Category Filter Tabs -->
      <div class="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        @for (cat of templateService.categories(); track cat) {
          <button 
            (click)="selectedCategory.set(cat)"
            class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
            [ngClass]="selectedCategory() === cat ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'">
            {{ cat }}
          </button>
        }
      </div>

      <!-- Templates Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (tpl of filteredTemplates(); track tpl.id) {
          <div class="rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all flex flex-col justify-between overflow-hidden group shadow-xl">
            
            <!-- Template Header -->
            <div class="p-6 space-y-3">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {{ tpl.category }}
                </span>
                <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300">
                  {{ tpl.badge }}
                </span>
              </div>

              <h2 class="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                {{ tpl.title }}
              </h2>
              <p class="text-xs text-slate-400 leading-relaxed">
                {{ tpl.description }}
              </p>

              <!-- Feature bullet points -->
              <div class="pt-2 space-y-1.5">
                @for (feat of tpl.features; track feat) {
                  <div class="flex items-center gap-2 text-xs text-slate-300">
                    <span class="text-emerald-400">✓</span>
                    <span>{{ feat }}</span>
                  </div>
                }
              </div>
            </div>

            <!-- Footer Actions -->
            <div class="p-4 bg-slate-950/60 border-t border-slate-800/80 grid grid-cols-2 gap-2">
              <button 
                (click)="openPreview(tpl)"
                class="w-full py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <span>Live Preview</span>
              </button>

              <button 
                (click)="copyTemplate(tpl)"
                class="w-full py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors flex items-center justify-center gap-1.5 shadow-md">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/>
                </svg>
                <span>Copy Code</span>
              </button>
            </div>

          </div>
        }
      </div>

      <!-- Full-Screen Interactive Preview Modal -->
      @if (activePreviewTemplate()) {
        <div class="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col p-4 sm:p-6 animate-fade-in" (click)="closePreview()">
          <div 
            class="flex-1 flex flex-col bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl"
            (click)="$event.stopPropagation()">
            
            <!-- Modal Header -->
            <div class="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
              <div>
                <h3 class="text-base font-bold text-white">{{ activePreviewTemplate()?.title }}</h3>
                <span class="text-xs text-slate-400">{{ activePreviewTemplate()?.category }}</span>
              </div>

              <div class="flex items-center gap-3">
                <button 
                  (click)="copyTemplate(activePreviewTemplate()!)"
                  class="px-4 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-xl shadow-md">
                  Copy HTML
                </button>
                <button 
                  (click)="downloadTemplate(activePreviewTemplate()!)"
                  class="px-4 py-2 text-xs font-semibold bg-slate-800 text-slate-200 rounded-xl hover:bg-slate-700">
                  Download .html
                </button>
                <button 
                  (click)="closePreview()"
                  class="p-2 text-slate-400 hover:text-white rounded-lg">
                  ✕
                </button>
              </div>
            </div>

            <!-- Modal Content Frame -->
            <div class="flex-1 p-6 overflow-y-auto bg-slate-950/40">
              <div [innerHTML]="sanitizedModalHtml()"></div>
            </div>

          </div>
        </div>
      }

    </div>
  `
})
export class TemplatesComponent implements OnInit {
  templateService = inject(TemplateService);
  notificationService = inject(NotificationService);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);

  selectedCategory = signal<string>('All');
  activePreviewTemplate = signal<TemplateItem | null>(null);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        const tpl = this.templateService.getTemplateById(params['id']);
        if (tpl) {
          this.activePreviewTemplate.set(tpl);
        }
      }
    });
  }

  filteredTemplates = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.templateService.templates();
    return this.templateService.templates().filter(t => t.category === cat);
  });

  openPreview(tpl: TemplateItem): void {
    this.activePreviewTemplate.set(tpl);
  }

  closePreview(): void {
    this.activePreviewTemplate.set(null);
  }

  sanitizedModalHtml(): SafeHtml {
    const tpl = this.activePreviewTemplate();
    return tpl ? this.sanitizer.bypassSecurityTrustHtml(tpl.htmlCode) : '';
  }

  copyTemplate(tpl: TemplateItem): void {
    this.notificationService.copyToClipboard(tpl.htmlCode, `${tpl.title} copied!`);
  }

  downloadTemplate(tpl: TemplateItem): void {
    this.notificationService.downloadFile(`${tpl.id}.html`, tpl.htmlCode, 'text/html');
  }
}
