import { Injectable, signal, inject } from '@angular/core';
import { AssistantMessage, AssistantKnowledgeRule } from '../models/models';
import { ComponentRegistryService } from './component-registry.service';

@Injectable({
  providedIn: 'root'
})
export class AssistantService {
  private componentRegistry = inject(ComponentRegistryService);

  private knowledgeBase: AssistantKnowledgeRule[] = [
    {
      id: 'rule-signals',
      intent: 'signals',
      keywords: ['signal', 'signals', 'computed', 'effect', 'reactivity', 'state'],
      response: `Angular Signals are fine-grained reactive primitives introduced in modern Angular. They provide synchronous reactivity without Zone.js dependency.\n\nKey Concepts:\n• signal(val): Writable state container\n• computed(() => expr): Derived read-only state\n• effect(() => ...): Side-effect callback when dependencies change\n• input(): Modern replacement for @Input() decorator`,
      codeSnippet: `import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: \`
    <button (click)="count.update(n => n + 1)">Count: {{ count() }}</button>
    <p>Double: {{ double() }}</p>
  \`
})
export class CounterComponent {
  count = signal(0);
  double = computed(() => this.count() * 2);
}`,
      componentIds: ['btn-loading-state', 'input-toggle-switch']
    },

    {
      id: 'rule-buttons',
      intent: 'button_design',
      keywords: ['button', 'btn', 'cta', 'click', 'gradient button', 'press'],
      response: `For modern, accessible buttons in Angular + Tailwind CSS:\n\n1. Always specify type="button" (or type="submit" in forms).\n2. Use hover and active state transitions (e.g. hover:-translate-y-0.5 active:translate-y-0).\n3. Maintain focus indicators with focus:ring-2 focus:ring-indigo-500.\n4. When performing async operations, show an inline loading spinner and set [disabled]="isLoading()".`,
      codeSnippet: `<button class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all">
  <span>Launch Studio</span>
</button>`,
      componentIds: ['btn-primary-gradient', 'btn-outline-glow', 'btn-loading-state']
    },

    {
      id: 'rule-inputs',
      intent: 'inputs_forms',
      keywords: ['input', 'form', 'text field', 'search', 'floating label', 'validation'],
      response: `Form inputs should balance sleek aesthetics with strict accessibility:\n\n• Always include an explicit <label> or aria-label for screen readers.\n• Use peer-focused floating labels for clean mobile forms.\n• Add keyboard shortcut cues (like ⌘K for search).\n• Bind values using Angular Signals or Reactive Forms.`,
      codeSnippet: `<div class="relative w-full">
  <input 
    type="text" 
    placeholder="Search..." 
    class="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
  />
</div>`,
      componentIds: ['input-search-shortcut', 'input-floating-label', 'input-toggle-switch']
    },

    {
      id: 'rule-cards',
      intent: 'cards_metrics',
      keywords: ['card', 'metric', 'stat', 'pricing', 'analytics', 'dashboard card'],
      response: `Modern developer cards leverage subtle backdrop blur, dark slate surfaces, and glowing accent borders:\n\n• Use bg-slate-900/80 border border-slate-800 for dark mode depth.\n• Incorporate subtle trend indicators (+14.6% in emerald-400).\n• Keep typography hierarchy clear with uppercase micro-headers.`,
      componentIds: ['card-metric-stat', 'card-pricing-feature']
    },

    {
      id: 'rule-modals',
      intent: 'modals_dialogs',
      keywords: ['modal', 'dialog', 'popup', 'alert', 'confirm', 'feedback'],
      response: `To build accessible modals in Angular:\n\n1. Use a fixed backdrop with backdrop-blur-sm.\n2. Trap focus inside the dialog when open.\n3. Allow dismissing via the ESC key and backdrop click.\n4. Set role="dialog" and aria-modal="true".`,
      codeSnippet: `@if (isOpen()) {
  <div class="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div class="max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
      <h3 class="text-lg font-bold text-white">Confirmation</h3>
      <p class="text-xs text-slate-400 mt-2">Are you sure you want to proceed?</p>
      <div class="mt-4 flex justify-end gap-2">
        <button (click)="isOpen.set(false)" class="px-4 py-2 text-xs text-slate-300">Cancel</button>
        <button class="px-4 py-2 text-xs bg-indigo-600 text-white rounded-lg">Confirm</button>
      </div>
    </div>
  </div>
}`,
      componentIds: ['feedback-modal-alert', 'feedback-alert-banner']
    },

    {
      id: 'rule-navigation',
      intent: 'navigation_tabs',
      keywords: ['nav', 'navbar', 'tabs', 'breadcrumb', 'menu', 'header'],
      response: `Navigation should be responsive and provide clear active state feedback:\n\n• Segmented tabs with pill backgrounds give great tactile feel.\n• Breadcrumbs orient users across deep component hierarchies.\n• Maintain high contrast for active nav links.`,
      componentIds: ['nav-segmented-tabs', 'nav-breadcrumb']
    },

    {
      id: 'rule-tables',
      intent: 'data_tables',
      keywords: ['table', 'grid', 'data', 'rows', 'list', 'status badge'],
      response: `Interactive data tables benefit from:\n\n• Responsive container wrapper: overflow-x-auto rounded-2xl border border-slate-800\n• Subtle row hover effect: hover:bg-slate-800/40 transition-colors\n• Color-coded status badges with pulsating indicator dots.`,
      componentIds: ['data-table-responsive', 'data-badge-status']
    },

    {
      id: 'rule-vercel-deploy',
      intent: 'deployment',
      keywords: ['deploy', 'vercel', 'github', 'build', 'production', 'hosting'],
      response: `To deploy this Angular project to Vercel:\n\n1. Build command: npm run build\n2. Output directory: dist/ngcraft-studio/browser\n3. Ensure vercel.json includes SPA rewrites so direct URL navigation works without 404s:\n   rewrites: [{ source: "/(.*)", destination: "/index.html" }]`,
      codeSnippet: `{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist/ngcraft-studio/browser",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}`
    }
  ];

  messages = signal<AssistantMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Hello! I am your NgCraft Studio Assistant. How can I assist your Angular and Tailwind CSS development today?',
      timestamp: new Date(),
      suggestedQuestions: [
        'How do Angular Signals work?',
        'Recommend button components',
        'Show me card & metric templates',
        'How to deploy to Vercel?',
        'How to build accessible modals?'
      ]
    }
  ]);

  suggestedPrompts = signal<string[]>([
    'How do Angular Signals work?',
    'Recommend modern buttons',
    'How to design accessible forms?',
    'Show responsive table patterns',
    'How to deploy Angular to Vercel?'
  ]);

  ask(question: string): void {
    if (!question.trim()) return;

    const userMsg: AssistantMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date()
    };

    this.messages.update(msgs => [...msgs, userMsg]);

    // Process rule-based match
    const lower = question.toLowerCase();
    let bestRule: AssistantKnowledgeRule | null = null;
    let highestScore = 0;

    for (const rule of this.knowledgeBase) {
      let score = 0;
      for (const kw of rule.keywords) {
        if (lower.includes(kw)) {
          score += 2;
        }
      }
      if (lower.includes(rule.intent)) {
        score += 3;
      }
      if (score > highestScore) {
        highestScore = score;
        bestRule = rule;
      }
    }

    setTimeout(() => {
      let replyText = '';
      let codeSnippet: string | undefined = undefined;
      let recommendedComponents = undefined;

      if (bestRule && highestScore > 0) {
        replyText = bestRule.response;
        codeSnippet = bestRule.codeSnippet;
        if (bestRule.componentIds && bestRule.componentIds.length > 0) {
          recommendedComponents = bestRule.componentIds
            .map(id => this.componentRegistry.getComponentById(id))
            .filter((c): c is any => !!c);
        }
      } else {
        // Fallback search across components
        const matchingComps = this.componentRegistry.components().filter(c =>
          c.name.toLowerCase().includes(lower) ||
          c.description.toLowerCase().includes(lower) ||
          c.tags.some(t => lower.includes(t))
        );

        if (matchingComps.length > 0) {
          replyText = `I found ${matchingComps.length} relevant component(s) in NgCraft Studio that match your request:`;
          recommendedComponents = matchingComps.slice(0, 3);
        } else {
          replyText = `I don't have a direct answer for "${question}", but you can explore our Component Studio, Theme Studio, Visual Builder, or Documentation for hands-on Angular guidance!`;
        }
      }

      const assistantMsg: AssistantMessage = {
        id: `assist-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date(),
        suggestedComponents: recommendedComponents,
        codeSnippet,
        suggestedQuestions: [
          'How do Angular Signals work?',
          'Recommend button components',
          'Tell me about Vercel deployment'
        ]
      };

      this.messages.update(msgs => [...msgs, assistantMsg]);
    }, 300);
  }

  clearChat(): void {
    this.messages.set([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        text: 'Chat history cleared. What would you like to explore next in NgCraft Studio?',
        timestamp: new Date(),
        suggestedQuestions: [
          'How do Angular Signals work?',
          'Recommend modern buttons',
          'How to deploy to Vercel?'
        ]
      }
    ]);
  }
}
