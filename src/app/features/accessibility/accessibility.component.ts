import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessibilityService } from '../../core/services/accessibility.service';
import { NotificationService } from '../../core/services/notification.service';
import { A11yReport } from '../../core/models/models';

@Component({
  selector: 'app-accessibility',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- A11y Checker Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Accessibility (A11y) Scanner</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/20">
              WCAG 2.1 AA
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Automated compliance auditor for screen readers, missing labels, image alt text, and color contrast.
          </p>
        </div>

        <button 
          (click)="runAudit()"
          class="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-teal-600 hover:bg-teal-500 transition-all flex items-center gap-2 shadow-lg shadow-teal-600/30">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
          </svg>
          <span>Run A11y Audit</span>
        </button>
      </div>

      <!-- Presets & Input Split View -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Left: HTML Input Area (6 Cols) -->
        <div class="lg:col-span-6 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
          <div class="flex items-center justify-between">
            <label class="text-xs font-bold uppercase tracking-wider text-slate-400">Target HTML / Template</label>
            
            <!-- Quick preset buttons -->
            <div class="flex items-center gap-2">
              <button 
                (click)="loadCleanExample()"
                class="px-2.5 py-1 rounded-lg text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300">
                Load Clean Example
              </button>
              <button 
                (click)="loadBuggyExample()"
                class="px-2.5 py-1 rounded-lg text-[11px] bg-rose-950/40 border border-rose-500/30 text-rose-300 hover:bg-rose-900/40">
                Load Flawed Example
              </button>
            </div>
          </div>

          <textarea 
            [value]="codeToScan()"
            (input)="onCodeInput($event)"
            rows="12"
            class="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-300 focus:outline-none focus:border-teal-500 leading-relaxed resize-none"
            placeholder="Paste your Angular template HTML here...">
          </textarea>

          <p class="text-[11px] text-slate-500">
            Audit checks for WCAG non-text content (alt attributes), form input association (labels / aria-label), positive tabindex penalties, and empty buttons.
          </p>
        </div>

        <!-- Right: Audit Results & Score (6 Cols) -->
        <div class="lg:col-span-6 space-y-6">
          
          <!-- Score Metric Card -->
          <div class="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 flex items-center justify-between shadow-xl">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Accessibility Health Score</span>
              <div class="text-4xl font-black mt-2 tracking-tight" [ngClass]="getScoreColorClass()">
                {{ report().score }} / 100
              </div>
              <div class="text-xs text-slate-400 mt-1">
                {{ report().issues.length === 0 ? '✓ All accessibility checks passed!' : report().issues.length + ' issue(s) detected' }}
              </div>
            </div>

            <div 
              class="w-20 h-20 rounded-full flex items-center justify-center font-black text-xl border-4"
              [ngClass]="getScoreBadgeClass()">
              {{ report().score }}%
            </div>
          </div>

          <!-- Issues Feed -->
          <div class="space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
              Audit Findings ({{ report().issues.length }})
            </div>

            @if (report().issues.length === 0) {
              <div class="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-3">
                <svg class="w-6 h-6 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                <div>
                  <div class="font-bold text-white">Exceptional Accessibility!</div>
                  <div>No WCAG 2.1 AA violations discovered in this markup snippet.</div>
                </div>
              </div>
            } @else {
              @for (issue of report().issues; track issue.id) {
                <div 
                  class="p-5 rounded-2xl border bg-slate-900/90 shadow-lg space-y-2 transition-all"
                  [ngClass]="{
                    'border-rose-500/40 bg-rose-950/10': issue.level === 'error',
                    'border-amber-500/40 bg-amber-950/10': issue.level === 'warning',
                    'border-indigo-500/40 bg-indigo-950/10': issue.level === 'info'
                  }">
                  
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span 
                        class="px-2 py-0.5 rounded text-[10px] font-bold uppercase"
                        [ngClass]="{
                          'bg-rose-500/20 text-rose-400 border border-rose-500/30': issue.level === 'error',
                          'bg-amber-500/20 text-amber-400 border border-amber-500/30': issue.level === 'warning',
                          'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30': issue.level === 'info'
                        }">
                        {{ issue.level }}
                      </span>
                      <h4 class="text-xs font-bold text-white">{{ issue.title }}</h4>
                    </div>
                    <span class="text-[10px] text-slate-400 font-mono">{{ issue.rule }}</span>
                  </div>

                  <p class="text-xs text-slate-300 leading-relaxed">{{ issue.description }}</p>

                  @if (issue.selector) {
                    <div class="p-2 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-rose-300 overflow-x-auto">
                      {{ issue.selector }}
                    </div>
                  }

                  <div class="pt-2 border-t border-slate-800/80 flex items-start gap-2 text-xs text-emerald-400 font-medium">
                    <span class="font-bold">Recommended Fix:</span>
                    <span class="text-slate-300">{{ issue.fix }}</span>
                  </div>

                </div>
              }
            }
          </div>

        </div>

      </div>

    </div>
  `
})
export class AccessibilityComponent {
  private a11yService = inject(AccessibilityService);
  private notificationService = inject(NotificationService);

  cleanSample = `<!-- High-Quality Accessible Card -->
<div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
  <img src="avatar.jpg" alt="Jane Doe profile avatar" class="w-12 h-12 rounded-full" />
  <label for="search-input" class="text-xs text-slate-400 block mt-4 mb-1">Search Database</label>
  <input id="search-input" type="search" aria-label="Search Database" placeholder="Type query..." class="px-3 py-2 bg-slate-950 text-white rounded-lg" />
  <button type="button" aria-label="Confirm submission" class="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl">
    Submit
  </button>
</div>`;

  buggySample = `<!-- Markup with Common A11y Traps -->
<div class="p-6 bg-slate-900">
  <!-- Missing alt attribute -->
  <img src="banner.png" />

  <!-- Input without label or aria-label -->
  <input type="text" placeholder="Your email here" />

  <!-- Button with empty icon and no text or aria-label -->
  <button class="p-2">
    <svg class="w-4 h-4"></svg>
  </button>

  <!-- Dummy link -->
  <a href="#">Click me</a>

  <!-- Disorienting positive tabindex -->
  <input type="text" tabindex="5" />
</div>`;

  codeToScan = signal<string>(this.buggySample);
  report = signal<A11yReport>(this.a11yService.auditHtml(this.buggySample));

  onCodeInput(e: Event): void {
    const val = (e.target as HTMLTextAreaElement).value;
    this.codeToScan.set(val);
    this.report.set(this.a11yService.auditHtml(val));
  }

  runAudit(): void {
    this.report.set(this.a11yService.auditHtml(this.codeToScan()));
    this.notificationService.show('Accessibility scan completed!', 'success');
  }

  loadCleanExample(): void {
    this.codeToScan.set(this.cleanSample);
    this.report.set(this.a11yService.auditHtml(this.cleanSample));
    this.notificationService.show('Loaded accessible template sample', 'info');
  }

  loadBuggyExample(): void {
    this.codeToScan.set(this.buggySample);
    this.report.set(this.a11yService.auditHtml(this.buggySample));
    this.notificationService.show('Loaded flawed template sample', 'info');
  }

  getScoreColorClass(): string {
    const s = this.report().score;
    if (s >= 90) return 'text-emerald-400';
    if (s >= 60) return 'text-amber-400';
    return 'text-rose-400';
  }

  getScoreBadgeClass(): string {
    const s = this.report().score;
    if (s >= 90) return 'border-emerald-500 text-emerald-400 bg-emerald-500/10';
    if (s >= 60) return 'border-amber-500 text-amber-400 bg-amber-500/10';
    return 'border-rose-500 text-rose-400 bg-rose-500/10';
  }
}
