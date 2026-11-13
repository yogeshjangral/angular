import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DocService } from '../../core/services/doc.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-documentation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Docs Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>NgCraft Documentation</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Angular 20 & Tailwind
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Implementation standards, signal patterns, accessibility rules, and deployment instructions.
          </p>
        </div>
      </div>

      <!-- Docs Layout: Article Sidebar | Main Article Content -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Articles List (4 Cols) -->
        <div class="lg:col-span-4 p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-400">
            Guide Articles
          </div>

          <div class="space-y-2">
            @for (art of docService.articles(); track art.id) {
              <button 
                (click)="docService.selectArticle(art.id)"
                class="w-full text-left p-3.5 rounded-2xl border transition-all"
                [ngClass]="docService.selectedArticleId() === art.id ? 'bg-indigo-600/10 border-indigo-500/50 text-white' : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-900'">
                <div class="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                  <span>{{ art.category }}</span>
                  <span>{{ art.readTime }}</span>
                </div>
                <div class="text-xs font-bold text-slate-200">
                  {{ art.title }}
                </div>
              </button>
            }
          </div>
        </div>

        <!-- Article Reader (8 Cols) -->
        <div class="lg:col-span-8 p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-8 shadow-xl">
          
          <!-- Article Title Block -->
          <div class="border-b border-slate-800 pb-6 space-y-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {{ docService.selectedArticle().category }}
              </span>
              <span class="text-xs text-slate-500 font-medium">{{ docService.selectedArticle().readTime }}</span>
            </div>
            <h2 class="text-2xl font-black text-white tracking-tight">
              {{ docService.selectedArticle().title }}
            </h2>
            <p class="text-xs text-slate-400 leading-relaxed">
              {{ docService.selectedArticle().summary }}
            </p>
          </div>

          <!-- Article Sections -->
          <div class="space-y-8">
            @for (sec of docService.selectedArticle().sections; track sec.heading) {
              <div class="space-y-3">
                <h3 class="text-base font-bold text-white tracking-tight">
                  {{ sec.heading }}
                </h3>
                <p class="text-xs text-slate-300 leading-relaxed">
                  {{ sec.content }}
                </p>

                @if (sec.codeSnippet) {
                  <div class="relative rounded-2xl bg-slate-950 border border-slate-800 p-4 text-xs font-mono text-indigo-300 overflow-x-auto">
                    <button 
                      (click)="copyCode(sec.codeSnippet.code)"
                      class="absolute top-3 right-3 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-[11px] transition-colors">
                      Copy
                    </button>
                    <pre><code>{{ sec.codeSnippet.code }}</code></pre>
                  </div>
                }
              </div>
            }
          </div>

        </div>

      </div>

    </div>
  `
})
export class DocumentationComponent implements OnInit {
  docService = inject(DocService);
  notificationService = inject(NotificationService);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        this.docService.selectArticle(params['id']);
      }
    });
  }

  copyCode(code: string): void {
    this.notificationService.copyToClipboard(code, 'Code snippet copied!');
  }
}
