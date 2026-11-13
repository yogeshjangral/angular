import { Injectable, signal, computed } from '@angular/core';
import { ComponentItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ComponentRegistryService {
  private readonly FAVORITES_KEY = 'ngcraft_favorites';
  private readonly RECENTS_KEY = 'ngcraft_recents';

  private componentsList: ComponentItem[] = [
    // --- BUTTONS ---
    {
      id: 'btn-primary-gradient',
      name: 'Primary Gradient Button',
      category: 'Buttons',
      description: 'A modern high-impact button with indigo-to-violet gradient, hover glow, and scale animation.',
      tags: ['button', 'gradient', 'cta', 'interactive'],
      htmlCode: `<button class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
  </svg>
  <span>Launch Project</span>
</button>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  template: \`
    <button (click)="handleClick()" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
      <span>{{ label() }}</span>
    </button>
  \`
})
export class PrimaryButtonComponent {
  label = signal('Launch Project');

  handleClick() {
    console.log('Action triggered!');
  }
}`
    },
    {
      id: 'btn-outline-glow',
      name: 'Glass Outline Button',
      category: 'Buttons',
      description: 'Translucent glass button with subtle border border-white/20 and hover background shift.',
      tags: ['button', 'glassmorphism', 'outline'],
      htmlCode: `<button class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-slate-200 bg-slate-900/60 backdrop-blur-md border border-slate-700 hover:border-indigo-500/50 hover:bg-indigo-950/30 hover:text-white transition-all duration-200 focus:outline-none">
  <svg class="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
  <span>View Preview</span>
</button>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-glass-button',
  standalone: true,
  template: \`
    <button class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-slate-200 bg-slate-900/60 border border-slate-700 hover:border-indigo-500/50 hover:bg-indigo-950/30">
      <span>View Preview</span>
    </button>
  \`
})
export class GlassButtonComponent {}`
    },
    {
      id: 'btn-loading-state',
      name: 'Interactive Loading Button',
      category: 'Buttons',
      description: 'Button with dynamic loading spinner and disabled state management using Angular signals.',
      tags: ['button', 'spinner', 'async', 'signals'],
      htmlCode: `<button class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 shadow-md">
  <svg class="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
  <span>Processing...</span>
</button>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-loading-button',
  standalone: true,
  template: \`
    <button 
      (click)="submit()" 
      [disabled]="isLoading()"
      class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-70">
      @if (isLoading()) {
        <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
        <span>Saving...</span>
      } @else {
        <span>Save Changes</span>
      }
    </button>
  \`
})
export class LoadingButtonComponent {
  isLoading = signal(false);

  submit() {
    this.isLoading.set(true);
    setTimeout(() => this.isLoading.set(false), 2000);
  }
}`
    },

    // --- INPUTS ---
    {
      id: 'input-search-shortcut',
      name: 'Command Search Input',
      category: 'Inputs',
      description: 'Rich search bar with leading search icon, clear button, and keyboard shortcut badge.',
      tags: ['input', 'search', 'filter', 'keyboard'],
      htmlCode: `<div class="relative w-full max-w-md">
  <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    </svg>
  </div>
  <input 
    type="text" 
    placeholder="Search components or press ⌘K..." 
    class="w-full pl-10 pr-16 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner"
  />
  <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
    <kbd class="px-2 py-0.5 text-xs font-semibold text-slate-400 bg-slate-800 border border-slate-700 rounded-md shadow-sm">⌘K</kbd>
  </div>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-command-search',
  standalone: true,
  template: \`
    <div class="relative w-full">
      <input 
        [value]="query()"
        (input)="onInput($event)"
        placeholder="Type to filter..." 
        class="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  \`
})
export class CommandSearchComponent {
  query = signal('');

  onInput(e: Event) {
    this.query.set((e.target as HTMLInputElement).value);
  }
}`
    },
    {
      id: 'input-floating-label',
      name: 'Floating Label Field',
      category: 'Inputs',
      description: 'Clean floating label input field with smooth CSS label translation on focus.',
      tags: ['input', 'form', 'floating', 'label'],
      htmlCode: `<div class="relative w-full max-w-sm">
  <input 
    type="email" 
    id="user_email" 
    placeholder=" "
    class="peer w-full px-4 pt-5 pb-2 text-sm text-slate-100 bg-slate-900/90 border border-slate-700 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
  />
  <label 
    for="user_email" 
    class="absolute text-xs text-slate-400 duration-150 transform -translate-y-2 scale-75 top-3 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:top-3.5 peer-focus:top-3 peer-focus:scale-75 peer-focus:-translate-y-2 peer-focus:text-indigo-400">
    Email Address
  </label>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-floating-input',
  standalone: true,
  template: \`
    <div class="relative w-full">
      <input type="text" id="name" placeholder=" " class="peer w-full px-4 pt-5 pb-2 text-sm bg-slate-900 border border-slate-700 rounded-xl focus:border-indigo-500" />
      <label for="name" class="absolute text-xs text-slate-400 top-3 left-4 peer-placeholder-shown:top-3.5">Full Name</label>
    </div>
  \`
})
export class FloatingInputComponent {}`
    },
    {
      id: 'input-toggle-switch',
      name: 'Animated Switch Toggle',
      category: 'Inputs',
      description: 'Accessible toggle switch with smooth pill sliding animation and active gradient.',
      tags: ['input', 'toggle', 'switch', 'checkbox'],
      htmlCode: `<label class="inline-flex items-center gap-3 cursor-pointer select-none">
  <div class="relative">
    <input type="checkbox" checked class="sr-only peer" />
    <div class="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
  </div>
  <span class="text-sm font-medium text-slate-300">Enable Notifications</span>
</label>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-toggle-switch',
  standalone: true,
  template: \`
    <button 
      (click)="toggle()"
      type="button" 
      class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out"
      [class]="enabled() ? 'bg-indigo-600' : 'bg-slate-700'">
      <span 
        class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
        [class]="enabled() ? 'translate-x-5' : 'translate-x-0'">
      </span>
    </button>
  \`
})
export class ToggleSwitchComponent {
  enabled = signal(true);
  toggle() { this.enabled.update(v => !v); }
}`
    },

    // --- CARDS ---
    {
      id: 'card-metric-stat',
      name: 'Metric Stat Card',
      category: 'Cards',
      description: 'Analytics stat card with KPI value, delta change indicator, and icon badge.',
      tags: ['card', 'metric', 'analytics', 'kpi'],
      htmlCode: `<div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur shadow-xl hover:border-slate-700/80 transition-all group">
  <div class="flex items-center justify-between">
    <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Revenue</span>
    <div class="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500/20 group-hover:scale-105 transition-all">
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    </div>
  </div>
  <div class="mt-4 flex items-baseline gap-2">
    <span class="text-3xl font-extrabold text-white tracking-tight">$48,290</span>
    <span class="inline-flex items-center text-xs font-semibold text-emerald-400">
      <svg class="w-3.5 h-3.5 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
      </svg>
      +14.6%
    </span>
  </div>
  <p class="mt-1 text-xs text-slate-400">vs last 30 days period</p>
</div>`,
      tsCode: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  template: \`
    <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
      <div class="text-xs font-semibold uppercase text-slate-400">{{ title() }}</div>
      <div class="text-3xl font-bold text-white mt-2">{{ value() }}</div>
      <div class="text-xs text-emerald-400 mt-1">{{ trend() }}</div>
    </div>
  \`
})
export class StatCardComponent {
  title = input('Monthly Active Users');
  value = input('128,400');
  trend = input('+18.2% from last month');
}`
    },
    {
      id: 'card-pricing-feature',
      name: 'Pro Tier Pricing Card',
      category: 'Cards',
      description: 'Highlighted subscription card with Popular badge, feature checkmarks, and primary CTA.',
      tags: ['card', 'pricing', 'subscription', 'saas'],
      htmlCode: `<div class="relative p-8 rounded-3xl bg-slate-900 border-2 border-indigo-500/80 shadow-2xl shadow-indigo-500/10 flex flex-col justify-between">
  <div class="absolute -top-3.5 right-6 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md">
    Most Popular
  </div>
  <div>
    <h3 class="text-lg font-bold text-white">Developer Pro</h3>
    <p class="text-xs text-slate-400 mt-1">For power users & scaling engineering teams.</p>
    <div class="mt-5 flex items-baseline gap-1">
      <span class="text-4xl font-extrabold text-white tracking-tight">$29</span>
      <span class="text-sm text-slate-400 font-medium">/month</span>
    </div>
    <ul class="mt-6 space-y-3 text-sm text-slate-300">
      <li class="flex items-center gap-2.5">
        <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
        </svg>
        <span>Unlimited component exports</span>
      </li>
      <li class="flex items-center gap-2.5">
        <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
        </svg>
        <span>Full Angular 20 Signals integration</span>
      </li>
      <li class="flex items-center gap-2.5">
        <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
        </svg>
        <span>Visual Builder code generator</span>
      </li>
    </ul>
  </div>
  <button class="mt-8 w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/30">
    Get Started Today
  </button>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-pricing-card',
  standalone: true,
  template: \`
    <div class="p-8 rounded-3xl bg-slate-900 border border-indigo-500 shadow-2xl">
      <h3 class="text-lg font-bold text-white">Developer Pro</h3>
      <div class="text-4xl font-extrabold text-white mt-4">$29<span class="text-sm text-slate-400 font-normal">/mo</span></div>
    </div>
  \`
})
export class PricingCardComponent {}`
    },

    // --- NAVIGATION ---
    {
      id: 'nav-segmented-tabs',
      name: 'Segmented Control Tabs',
      category: 'Navigation',
      description: 'iOS/macOS-style pill slider tab switch with active background pill.',
      tags: ['nav', 'tabs', 'segmented', 'filter'],
      htmlCode: `<div class="inline-flex p-1.5 rounded-xl bg-slate-900 border border-slate-800">
  <button class="px-4 py-1.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 shadow-sm transition-all">
    Overview
  </button>
  <button class="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 transition-all">
    Analytics
  </button>
  <button class="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 transition-all">
    Settings
  </button>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-segmented-tabs',
  standalone: true,
  template: \`
    <div class="inline-flex p-1.5 rounded-xl bg-slate-900 border border-slate-800">
      @for (tab of tabs; track tab) {
        <button 
          (click)="activeTab.set(tab)"
          class="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
          [class]="activeTab() === tab ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'">
          {{ tab }}
        </button>
      }
    </div>
  \`
})
export class SegmentedTabsComponent {
  tabs = ['Overview', 'Analytics', 'Settings'];
  activeTab = signal('Overview');
}`
    },
    {
      id: 'nav-breadcrumb',
      name: 'Interactive Breadcrumb',
      category: 'Navigation',
      description: 'Clean path navigation with divider chevrons and hover indicators.',
      tags: ['nav', 'breadcrumb', 'path'],
      htmlCode: `<nav class="flex items-center gap-2 text-sm text-slate-400" aria-label="Breadcrumb">
  <a href="#" class="hover:text-slate-200 flex items-center gap-1 transition-colors">
    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
    </svg>
    <span>Home</span>
  </a>
  <svg class="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
  </svg>
  <a href="#" class="hover:text-slate-200 transition-colors">Projects</a>
  <svg class="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
  </svg>
  <span class="font-medium text-indigo-400">NgCraft Studio</span>
</nav>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  template: \`
    <nav class="flex items-center gap-2 text-sm text-slate-400">
      <span>Home</span>
      <span>/</span>
      <span>Projects</span>
      <span>/</span>
      <span class="text-indigo-400 font-medium">NgCraft Studio</span>
    </nav>
  \`
})
export class BreadcrumbComponent {}`
    },

    // --- FEEDBACK ---
    {
      id: 'feedback-modal-alert',
      name: 'Confirmation Modal Dialog',
      category: 'Feedback',
      description: 'Accessible modal card with backdrop blur, icon alert, and action buttons.',
      tags: ['modal', 'dialog', 'alert', 'feedback'],
      htmlCode: `<div class="max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
  <div class="flex items-start gap-4">
    <div class="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
      <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
      </svg>
    </div>
    <div class="flex-1">
      <h4 class="text-base font-bold text-white">Discard Unsaved Changes?</h4>
      <p class="mt-1.5 text-xs text-slate-400 leading-relaxed">
        Are you sure you want to navigate away? Any customization made in the visual builder will be lost.
      </p>
      <div class="mt-5 flex items-center justify-end gap-3">
        <button class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors">
          Cancel
        </button>
        <button class="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 transition-colors shadow-md shadow-rose-600/20">
          Confirm Discard
        </button>
      </div>
    </div>
  </div>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  template: \`
    @if (isOpen()) {
      <div class="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
          <h4 class="text-base font-bold text-white">Confirm Action</h4>
          <p class="mt-2 text-xs text-slate-400">Do you want to proceed with this action?</p>
          <div class="mt-4 flex justify-end gap-2">
            <button (click)="isOpen.set(false)" class="px-4 py-2 text-xs text-slate-300">Cancel</button>
            <button (click)="confirm()" class="px-4 py-2 text-xs bg-indigo-600 text-white rounded-lg">Confirm</button>
          </div>
        </div>
      </div>
    }
  \`
})
export class ConfirmationModalComponent {
  isOpen = signal(false);
  confirm() { this.isOpen.set(false); }
}`
    },
    {
      id: 'feedback-alert-banner',
      name: 'Status Alert Banner',
      category: 'Feedback',
      description: 'Dismissible notification banner with subtle glow and accent border.',
      tags: ['alert', 'banner', 'notification', 'feedback'],
      htmlCode: `<div class="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 flex items-center justify-between gap-4">
  <div class="flex items-center gap-3">
    <div class="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    </div>
    <div class="text-xs">
      <span class="font-semibold text-white">Angular 20 Ready:</span>
      <span class="ml-1 text-slate-300">All components are fully optimized with Signals and standalone APIs.</span>
    </div>
  </div>
  <button class="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors">
    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
    </svg>
  </button>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-alert-banner',
  standalone: true,
  template: \`
    @if (visible()) {
      <div class="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 flex items-center justify-between">
        <div class="text-xs">Angular 20 Standalone components active.</div>
        <button (click)="visible.set(false)" class="text-slate-400 hover:text-white">✕</button>
      </div>
    }
  \`
})
export class AlertBannerComponent {
  visible = signal(true);
}`
    },

    // --- DATA DISPLAY ---
    {
      id: 'data-table-responsive',
      name: 'Interactive Data Table',
      category: 'Data Display',
      description: 'Modern table with status badges, avatar chips, action menus, and hover highlights.',
      tags: ['table', 'data', 'list', 'admin'],
      htmlCode: `<div class="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl">
  <table class="w-full text-left text-xs text-slate-300">
    <thead class="bg-slate-900/90 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
      <tr>
        <th class="py-3 px-4 font-semibold">User</th>
        <th class="py-3 px-4 font-semibold">Role</th>
        <th class="py-3 px-4 font-semibold">Status</th>
        <th class="py-3 px-4 font-semibold text-right">Actions</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-800/60">
      <tr class="hover:bg-slate-800/40 transition-colors">
        <td class="py-3.5 px-4 flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs">
            JD
          </div>
          <div>
            <div class="font-semibold text-white">Jane Doe</div>
            <div class="text-[11px] text-slate-400">jane@ngcraft.dev</div>
          </div>
        </td>
        <td class="py-3.5 px-4 font-medium text-slate-300">Lead Architect</td>
        <td class="py-3.5 px-4">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active
          </span>
        </td>
        <td class="py-3.5 px-4 text-right">
          <button class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">Manage</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-data-table',
  standalone: true,
  template: \`
    <div class="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
      <table class="w-full text-left text-xs text-slate-300">
        <thead class="bg-slate-900 text-slate-400 border-b border-slate-800">
          <tr><th class="py-3 px-4">User</th><th class="py-3 px-4">Status</th></tr>
        </thead>
        <tbody>
          <tr><td class="py-3 px-4 text-white">Alex River</td><td class="py-3 px-4 text-emerald-400">Active</td></tr>
        </tbody>
      </table>
    </div>
  \`
})
export class DataTableComponent {}`
    },
    {
      id: 'data-badge-status',
      name: 'Status & Counter Badges',
      category: 'Data Display',
      description: 'Collection of pill badges with pulsating status dots, gradients, and subtle borders.',
      tags: ['badge', 'status', 'tag', 'counter'],
      htmlCode: `<div class="flex flex-wrap items-center gap-3">
  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
    <span class="relative flex h-2 w-2">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
    </span>
    Operational
  </span>
  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
    v20.3.1
  </span>
  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
    Under Review
  </span>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-status-badges',
  standalone: true,
  template: \`
    <div class="flex gap-2">
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Active</span>
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">v20.3</span>
    </div>
  \`
})
export class StatusBadgesComponent {}`
    },

    // --- LAYOUT ---
    {
      id: 'layout-hero-banner',
      name: 'Developer SaaS Hero Section',
      category: 'Layout',
      description: 'High-converting hero header with announcement pill, gradient title, and primary/secondary CTAs.',
      tags: ['hero', 'layout', 'header', 'landing'],
      htmlCode: `<div class="relative py-16 px-6 text-center overflow-hidden rounded-3xl bg-slate-950 border border-slate-800">
  <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 mb-6">
    <span class="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
    <span>Introducing NgCraft Studio 2026</span>
  </div>
  <h1 class="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
    Build Modern Angular Apps <br/>
    <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
      with Tailwind Utility Power
    </span>
  </h1>
  <p class="mt-4 text-sm md:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
    Enterprise-grade UI components, instant visual builder, and automated accessibility auditing built directly for modern Angular workflows.
  </p>
  <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
    <button class="px-6 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/30">
      Explore Studio
    </button>
    <button class="px-6 py-3 rounded-xl font-semibold text-slate-300 bg-slate-900 border border-slate-700 hover:bg-slate-800 transition-all">
      Read Documentation
    </button>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  template: \`
    <div class="py-16 text-center rounded-3xl bg-slate-950 border border-slate-800 p-8">
      <h1 class="text-4xl font-extrabold text-white">Craft Angular Apps Faster</h1>
      <p class="text-slate-400 mt-3">Professional frontend component suite.</p>
    </div>
  \`
})
export class HeroSectionComponent {}`
    }
  ];

  components = signal<ComponentItem[]>(this.componentsList);
  favorites = signal<string[]>(this.loadFavorites());
  recents = signal<string[]>(this.loadRecents());

  categories = signal<string[]>([
    'All',
    'Buttons',
    'Inputs',
    'Cards',
    'Navigation',
    'Feedback',
    'Data Display',
    'Layout'
  ]);

  favoriteComponents = computed(() => {
    const favIds = this.favorites();
    return this.components().filter(c => favIds.includes(c.id));
  });

  recentComponents = computed(() => {
    const recentIds = this.recents();
    return recentIds
      .map(id => this.components().find(c => c.id === id))
      .filter((c): c is ComponentItem => !!c);
  });

  private loadFavorites(): string[] {
    try {
      const data = localStorage.getItem(this.FAVORITES_KEY);
      return data ? JSON.parse(data) : ['btn-primary-gradient', 'card-metric-stat'];
    } catch {
      return ['btn-primary-gradient', 'card-metric-stat'];
    }
  }

  private loadRecents(): string[] {
    try {
      const data = localStorage.getItem(this.RECENTS_KEY);
      return data ? JSON.parse(data) : ['btn-primary-gradient', 'input-search-shortcut', 'card-metric-stat'];
    } catch {
      return ['btn-primary-gradient', 'input-search-shortcut', 'card-metric-stat'];
    }
  }

  toggleFavorite(componentId: string): void {
    this.favorites.update(favs => {
      let updated: string[];
      if (favs.includes(componentId)) {
        updated = favs.filter(id => id !== componentId);
      } else {
        updated = [...favs, componentId];
      }
      try {
        localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }

  recordRecent(componentId: string): void {
    this.recents.update(recents => {
      const filtered = recents.filter(id => id !== componentId);
      const updated = [componentId, ...filtered].slice(0, 8);
      try {
        localStorage.setItem(this.RECENTS_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }

  getComponentById(id: string): ComponentItem | undefined {
    return this.components().find(c => c.id === id);
  }
}
