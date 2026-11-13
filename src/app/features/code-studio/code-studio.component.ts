import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NotificationService } from '../../core/services/notification.service';

interface CodeSnippetExample {
  id: string;
  name: string;
  html: string;
  ts: string;
}

@Component({
  selector: 'app-code-studio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Code Studio Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Interactive Code Studio</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Live Sandbox
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Edit HTML and TypeScript with real-time reactive rendering, copy code, and download Angular modules.
          </p>
        </div>

        <!-- Controls: Presets & Actions -->
        <div class="flex items-center gap-3 flex-wrap">
          
          <!-- Preset selector -->
          <div class="flex items-center gap-2">
            <span class="text-xs text-slate-400">Example:</span>
            <select 
              (change)="onSelectExample($event)"
              class="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-indigo-500">
              @for (ex of examples; track ex.id) {
                <option [value]="ex.id">{{ ex.name }}</option>
              }
            </select>
          </div>

          <!-- Copy Button -->
          <button 
            (click)="copyActiveCode()"
            class="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all flex items-center gap-1.5 shadow-md">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/>
            </svg>
            <span>Copy Code</span>
          </button>

          <!-- Download Button -->
          <button 
            (click)="downloadCode()"
            class="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
            </svg>
            <span>Download .ts</span>
          </button>

        </div>
      </div>

      <!-- Main Editor & Live Preview Split Screen -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        <!-- Left: Code Editor Pane -->
        <div class="flex flex-col rounded-3xl bg-slate-900/90 border border-slate-800 overflow-hidden shadow-2xl">
          
          <!-- Editor Tabs -->
          <div class="px-5 py-3 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
            <div class="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button 
                (click)="activeTab.set('html')"
                [ngClass]="activeTab() === 'html' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'"
                class="px-3 py-1 rounded-lg text-xs transition-all flex items-center gap-1.5">
                <span>HTML Template</span>
              </button>
              <button 
                (click)="activeTab.set('ts')"
                [ngClass]="activeTab() === 'ts' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'"
                class="px-3 py-1 rounded-lg text-xs transition-all flex items-center gap-1.5">
                <span>TypeScript</span>
              </button>
            </div>

            <span class="text-[11px] font-mono text-slate-500">Live Sync</span>
          </div>

          <!-- Code Textarea -->
          <div class="p-4 flex-1 flex flex-col bg-slate-950 min-h-[420px]">
            @if (activeTab() === 'html') {
              <textarea 
                [value]="htmlCode()"
                (input)="onHtmlInput($event)"
                class="w-full h-full flex-1 bg-transparent text-xs font-mono text-indigo-300 resize-none focus:outline-none leading-relaxed select-text p-2"
                spellcheck="false"
                placeholder="Type Angular HTML template with Tailwind CSS classes...">
              </textarea>
            } @else {
              <textarea 
                [value]="tsCode()"
                (input)="onTsInput($event)"
                class="w-full h-full flex-1 bg-transparent text-xs font-mono text-purple-300 resize-none focus:outline-none leading-relaxed select-text p-2"
                spellcheck="false"
                placeholder="Type Standalone Component TypeScript code...">
              </textarea>
            }
          </div>

          <div class="px-5 py-2.5 bg-slate-950/90 border-t border-slate-800/80 text-[11px] text-slate-500 flex justify-between">
            <span>Type above to see instant preview on the right</span>
            <span class="font-mono">UTF-8</span>
          </div>
        </div>

        <!-- Right: Real-time Live Preview Pane -->
        <div class="flex flex-col rounded-3xl bg-slate-900/90 border border-slate-800 overflow-hidden shadow-2xl">
          
          <!-- Preview Header -->
          <div class="px-5 py-3 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="text-xs font-bold text-white">Live Render Preview</span>
            </div>
            <span class="text-[10px] uppercase font-bold text-slate-500 tracking-wider">DOM Result</span>
          </div>

          <!-- Preview Content Container -->
          <div class="p-8 flex-1 flex items-center justify-center bg-slate-950/40 min-h-[420px] overflow-auto">
            <div [innerHTML]="sanitizedPreview()" class="w-full flex items-center justify-center"></div>
          </div>

          <div class="px-5 py-2.5 bg-slate-950/90 border-t border-slate-800/80 text-[11px] text-slate-500">
            Rendered with dynamic Tailwind CSS utility classes
          </div>
        </div>

      </div>

    </div>
  `
})
export class CodeStudioComponent {
  private sanitizer = inject(DomSanitizer);
  private notificationService = inject(NotificationService);

  activeTab = signal<'html' | 'ts'>('html');

  examples: CodeSnippetExample[] = [
    {
      id: 'interactive-counter',
      name: 'Interactive Counter with Signals',
      html: `<div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl max-w-sm w-full text-center">
  <div class="text-xs font-semibold uppercase text-slate-400">Signal State Counter</div>
  <div class="text-4xl font-extrabold text-white my-4">42</div>
  <div class="flex items-center justify-center gap-3">
    <button class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition">-1</button>
    <button class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition shadow-lg shadow-indigo-600/30">+1</button>
  </div>
</div>`,
      ts: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter-studio',
  standalone: true,
  templateUrl: './counter-studio.component.html'
})
export class CounterStudioComponent {
  count = signal(42);

  increment() { this.count.update(n => n + 1); }
  decrement() { this.count.update(n => n - 1); }
}`
    },
    {
      id: 'metric-card',
      name: 'Analytics Metric Card',
      html: `<div class="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 max-w-md w-full">
  <div class="flex items-center justify-between">
    <span class="text-xs font-bold text-slate-400 uppercase">Quarterly Growth</span>
    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">+28.4%</span>
  </div>
  <div class="text-3xl font-black text-white mt-3">$89,450.00</div>
  <p class="text-xs text-slate-400 mt-2">Verified revenue via automated Stripe webhook telemetry.</p>
</div>`,
      ts: `import { Component } from '@angular/core';

@Component({
  selector: 'app-metric-studio',
  standalone: true,
  templateUrl: './metric-studio.component.html'
})
export class MetricStudioComponent {}`
    },
    {
      id: 'auth-card',
      name: 'Newsletter Subscription Card',
      html: `<div class="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950/60 border border-indigo-500/30 max-w-md w-full space-y-4">
  <h3 class="text-lg font-bold text-white">Join NgCraft Insider</h3>
  <p class="text-xs text-slate-300">Get weekly curated Angular signals patterns and Tailwind CSS blueprints.</p>
  <div class="flex gap-2">
    <input type="email" placeholder="you@company.com" class="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500" />
    <button class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition shadow-md">Subscribe</button>
  </div>
</div>`,
      ts: `import { Component } from '@angular/core';

@Component({
  selector: 'app-newsletter-studio',
  standalone: true,
  templateUrl: './newsletter-studio.component.html'
})
export class NewsletterStudioComponent {}`
    }
  ];

  htmlCode = signal<string>(this.examples[0].html);
  tsCode = signal<string>(this.examples[0].ts);

  sanitizedPreview = signal<SafeHtml>(this.sanitizer.bypassSecurityTrustHtml(this.examples[0].html));

  onSelectExample(e: Event): void {
    const id = (e.target as HTMLSelectElement).value;
    const selected = this.examples.find(ex => ex.id === id);
    if (selected) {
      this.htmlCode.set(selected.html);
      this.tsCode.set(selected.ts);
      this.sanitizedPreview.set(this.sanitizer.bypassSecurityTrustHtml(selected.html));
    }
  }

  onHtmlInput(e: Event): void {
    const val = (e.target as HTMLTextAreaElement).value;
    this.htmlCode.set(val);
    this.sanitizedPreview.set(this.sanitizer.bypassSecurityTrustHtml(val));
  }

  onTsInput(e: Event): void {
    this.tsCode.set((e.target as HTMLTextAreaElement).value);
  }

  copyActiveCode(): void {
    const code = this.activeTab() === 'html' ? this.htmlCode() : this.tsCode();
    this.notificationService.copyToClipboard(code, 'Code copied to clipboard!');
  }

  downloadCode(): void {
    const filename = this.activeTab() === 'html' ? 'custom-component.html' : 'custom-component.ts';
    const content = this.activeTab() === 'html' ? this.htmlCode() : this.tsCode();
    this.notificationService.downloadFile(filename, content);
  }
}
