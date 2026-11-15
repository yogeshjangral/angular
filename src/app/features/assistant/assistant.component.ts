import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AssistantService } from '../../core/services/assistant.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-assistant',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-6 animate-fade-in max-w-5xl mx-auto">
      
      <!-- Assistant Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Frontend Smart Assistant</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Local Rule Engine
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Offline knowledge assistant for Angular Signals, component selection, Tailwind patterns, and best practices.
          </p>
        </div>

        <button 
          (click)="assistantService.clearChat()"
          class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors">
          Clear History
        </button>
      </div>

      <!-- Quick Suggestion Prompt Chips -->
      <div class="space-y-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Suggested Questions</span>
        <div class="flex items-center gap-2 flex-wrap">
          @for (prompt of assistantService.suggestedPrompts(); track prompt) {
            <button 
              (click)="sendQuestion(prompt)"
              class="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900 border border-slate-800 hover:border-purple-500/40 text-slate-300 hover:text-white transition-all">
              {{ prompt }}
            </button>
          }
        </div>
      </div>

      <!-- Chat History Container -->
      <div class="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 min-h-[460px] flex flex-col justify-between shadow-2xl">
        
        <!-- Messages Feed -->
        <div class="space-y-6 overflow-y-auto max-h-[500px] pr-2">
          @for (msg of assistantService.messages(); track msg.id) {
            <div 
              class="flex gap-4 animate-fade-in"
              [ngClass]="msg.sender === 'user' ? 'justify-end' : 'justify-start'">
              
              @if (msg.sender === 'assistant') {
                <div class="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400 flex items-center justify-center shrink-0 text-xs font-bold">
                  AI
                </div>
              }

              <div 
                class="max-w-2xl rounded-2xl p-4 text-xs space-y-3 leading-relaxed"
                [ngClass]="msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'">
                
                <div class="whitespace-pre-line">{{ msg.text }}</div>

                @if (msg.codeSnippet) {
                  <div class="relative p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] text-indigo-300 overflow-x-auto">
                    <button 
                      (click)="copySnippet(msg.codeSnippet)"
                      class="absolute top-2 right-2 px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-[10px]">
                      Copy
                    </button>
                    <pre><code>{{ msg.codeSnippet }}</code></pre>
                  </div>
                }

                @if (msg.suggestedComponents && msg.suggestedComponents.length > 0) {
                  <div class="pt-2 border-t border-slate-800/80 space-y-2">
                    <div class="text-[10px] uppercase font-bold text-slate-400">Recommended Components</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      @for (comp of msg.suggestedComponents; track comp.id) {
                        <a 
                          [routerLink]="['/components']" 
                          [queryParams]="{ id: comp.id }"
                          class="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 flex items-center justify-between group transition-colors">
                          <div>
                            <div class="font-semibold text-white group-hover:text-indigo-400">{{ comp.name }}</div>
                            <div class="text-[10px] text-slate-500">{{ comp.category }}</div>
                          </div>
                          <span class="text-slate-500 group-hover:text-indigo-400">→</span>
                        </a>
                      }
                    </div>
                  </div>
                }

              </div>

              @if (msg.sender === 'user') {
                <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 text-xs font-bold">
                  You
                </div>
              }

            </div>
          }
        </div>

        <!-- Chat Input Bar -->
        <div class="mt-6 pt-4 border-t border-slate-800">
          <form (submit)="onSubmit($event)" class="flex items-center gap-3">
            <input 
              type="text" 
              [value]="inputQuery()" 
              (input)="onInputChange($event)"
              placeholder="Ask anything about Angular signals, Tailwind styling, or components..." 
              class="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button 
              type="submit" 
              class="px-5 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs rounded-2xl transition-all shadow-lg shadow-purple-600/30 flex items-center gap-1.5">
              <span>Send</span>
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <line x1="22" y1="2" x2="11" y2="13" stroke-width="2" stroke-linecap="round"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </form>
        </div>

      </div>

    </div>
  `
})
export class AssistantComponent {
  assistantService = inject(AssistantService);
  notificationService = inject(NotificationService);

  inputQuery = signal('');

  onInputChange(e: Event): void {
    this.inputQuery.set((e.target as HTMLInputElement).value);
  }

  onSubmit(e: Event): void {
    e.preventDefault();
    const query = this.inputQuery().trim();
    if (query) {
      this.sendQuestion(query);
      this.inputQuery.set('');
    }
  }

  sendQuestion(q: string): void {
    this.assistantService.ask(q);
  }

  copySnippet(code: string): void {
    this.notificationService.copyToClipboard(code, 'Code snippet copied!');
  }
}
