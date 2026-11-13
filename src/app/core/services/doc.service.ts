import { Injectable, signal } from '@angular/core';
import { DocArticle } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class DocService {
  private articlesList: DocArticle[] = [
    {
      id: 'doc-getting-started',
      title: 'Getting Started with NgCraft Studio',
      category: 'Getting Started',
      readTime: '3 min read',
      summary: 'Learn how to integrate NgCraft Studio components into your Angular 20+ project with Tailwind CSS.',
      sections: [
        {
          heading: '1. Prerequisites',
          content: 'NgCraft Studio is designed from the ground up for modern Angular (v18, v19, and v20) utilizing Standalone Components and Angular Signals without any legacy NgModule overhead.'
        },
        {
          heading: '2. Tailwind CSS Configuration',
          content: 'Ensure your tailwind.config.js is configured to scan all Angular component files (.html and .ts). Enable dark mode class strategy to allow seamless runtime theme switching.',
          codeSnippet: {
            language: 'javascript',
            code: `/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        brand: { 500: '#6366f1', 600: '#4f46e5' }
      }
    }
  },
  plugins: []
};`
          }
        },
        {
          heading: '3. Copying and Importing Components',
          content: 'Every component in NgCraft Studio is 100% self-contained. Simply copy the Standalone Component TypeScript code or HTML markup directly into your app without any extra CSS files or third-party CSS dependencies.'
        }
      ]
    },

    {
      id: 'doc-angular-signals',
      title: 'Modern Angular Signals State Architecture',
      category: 'Architecture',
      readTime: '5 min read',
      summary: 'Deep-dive into writing reactive, fine-grained UI components using signal(), computed(), and input().',
      sections: [
        {
          heading: 'Fine-Grained Reactivity',
          content: 'Angular Signals provide synchronous, glitch-free reactivity. With Signals, Angular performs targeted DOM updates rather than checking the entire component tree, drastically reducing CPU overhead.',
          codeSnippet: {
            language: 'typescript',
            code: `import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: \`
    <div class="flex items-center gap-3">
      <button (click)="decrement()" class="px-3 py-1 bg-slate-800 text-white rounded-lg">-</button>
      <span class="font-bold text-white">{{ count() }}</span>
      <button (click)="increment()" class="px-3 py-1 bg-indigo-600 text-white rounded-lg">+</button>
      <span class="text-xs text-slate-400">Double: {{ doubleCount() }}</span>
    </div>
  \`
})
export class CounterComponent {
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);

  increment() { this.count.update(n => n + 1); }
  decrement() { this.count.update(n => Math.max(0, n - 1)); }
}`
          }
        },
        {
          heading: 'Signal Inputs and Model Inputs',
          content: 'In Angular 20, use input() and input.required() instead of the legacy @Input() decorator, giving you type-safe read-only signals for all component properties.'
        }
      ]
    },

    {
      id: 'doc-theming-system',
      title: 'Tailwind Theming & Dark Mode Mechanics',
      category: 'Theming',
      readTime: '4 min read',
      summary: 'How NgCraft Studio implements seamless zero-CSS runtime theming with LocalStorage persistence.',
      sections: [
        {
          heading: 'Dark Mode via Class Strategy',
          content: 'Tailwind dark mode is driven by the .dark class on the <html> root document element. When ThemeService changes mode, it toggles this class and saves the setting to browser LocalStorage.'
        },
        {
          heading: 'Reusable Palette Conventions',
          content: 'To maintain visual harmony, use standard Tailwind color tiers: slate-950 for backgrounds, slate-900/80 for cards, slate-800 for borders, slate-400 for secondary text, and brand-600 for primary CTA buttons.'
        }
      ]
    },

    {
      id: 'doc-accessibility',
      title: 'WCAG 2.1 AA Accessibility Guidelines',
      category: 'Accessibility',
      readTime: '4 min read',
      summary: 'Ensure your Angular UI is accessible to screen readers, keyboard-only users, and adheres to high-contrast standards.',
      sections: [
        {
          heading: 'Accessible Forms & Inputs',
          content: 'Never rely on placeholder text alone. Always provide an explicit <label for="..."> or an aria-label attribute so assistive technologies can identify the field purpose.',
          codeSnippet: {
            language: 'html',
            code: `<!-- Accessible Search Input Example -->
<label for="site-search" class="sr-only">Search components</label>
<input 
  id="site-search" 
  type="search" 
  aria-label="Search components"
  placeholder="Search..." 
  class="px-4 py-2 bg-slate-900 text-white rounded-lg border border-slate-700"
/>`
          }
        },
        {
          heading: 'Focus Rings & Keyboard Navigation',
          content: 'Always preserve focus indicators using Tailwind focus:ring-2 focus:ring-indigo-500 focus:outline-none for interactive buttons, links, and form fields.'
        }
      ]
    }
  ];

  articles = signal<DocArticle[]>(this.articlesList);
  selectedArticleId = signal<string>('doc-getting-started');

  selectedArticle = signal<DocArticle>(this.articlesList[0]);

  selectArticle(id: string): void {
    const art = this.articles().find(a => a.id === id);
    if (art) {
      this.selectedArticleId.set(id);
      this.selectedArticle.set(art);
    }
  }
}
