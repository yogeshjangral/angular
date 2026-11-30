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
    },
    // --- BUTTON SIZES (Small, Medium, Large) ---
    {
      id: 'btn-sizes-showcase',
      name: 'Button Sizes (Small, Medium, Large)',
      category: 'Buttons',
      description: 'Standardized SaaS button sizing system featuring Small (sm), Medium (md), and Large (lg) scales with icon support.',
      tags: ['button', 'sizes', 'small', 'medium', 'large', 'saas'],
      htmlCode: `<div class="flex flex-wrap items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-800">
  <button class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
    </svg>
    <span>Small (sm)</span>
  </button>
  <button class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
    </svg>
    <span>Medium (md)</span>
  </button>
  <button class="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
    </svg>
    <span>Large (lg)</span>
  </button>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-button-sizes',
  standalone: true,
  template: \`
    <div class="flex items-center gap-3">
      <button class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white">Small</button>
      <button class="px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white">Medium</button>
      <button class="px-6 py-3 text-base font-semibold rounded-xl bg-indigo-600 text-white">Large</button>
    </div>
  \`
})
export class ButtonSizesComponent {}`
    },
    // --- SPLIT ACTION BUTTON ---
    {
      id: 'btn-split-dropdown',
      name: 'SaaS Split Action Button',
      category: 'Buttons',
      description: 'Dual-action button with a primary action trigger and an integrated chevron menu for quick secondary actions.',
      tags: ['button', 'dropdown', 'split-button', 'actions', 'saas'],
      htmlCode: `<div class="inline-flex rounded-xl shadow-md shadow-indigo-600/20">
  <button class="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-l-xl border-r border-indigo-700/60 transition-all">
    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
    </svg>
    <span>Publish Changes</span>
  </button>
  <button class="px-2.5 py-2 text-white bg-indigo-600 hover:bg-indigo-500 rounded-r-xl transition-all hover:bg-indigo-700">
    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>
  </button>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-split-button',
  standalone: true,
  template: \`
    <div class="inline-flex rounded-xl">
      <button (click)="onMainAction()" class="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-l-xl border-r border-indigo-700">Publish Changes</button>
      <button (click)="toggleDropdown()" class="px-2.5 py-2 text-white bg-indigo-600 hover:bg-indigo-500 rounded-r-xl">▼</button>
    </div>
  \`
})
export class SplitButtonComponent {
  isOpen = signal(false);
  onMainAction() { console.log('Published!'); }
  toggleDropdown() { this.isOpen.update(v => !v); }
}`
    },
    // --- SEGMENTED TOOLBAR BUTTON GROUP ---
    {
      id: 'btn-segmented-group',
      name: 'Segmented Toolbar Button Group',
      category: 'Buttons',
      description: 'Connected SaaS toolbar group for quick view mode toggles like Grid, List, and Kanban views.',
      tags: ['button', 'group', 'segmented', 'toolbar', 'saas'],
      htmlCode: `<div class="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 shadow-inner">
  <button class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white shadow-sm transition-all">
    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
    </svg>
    <span>Grid</span>
  </button>
  <button class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-all">
    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
    </svg>
    <span>List</span>
  </button>
  <button class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-all">
    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/>
    </svg>
    <span>Kanban</span>
  </button>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-segmented-group',
  standalone: true,
  template: \`
    <div class="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
      @for (view of views; track view) {
        <button 
          (click)="activeView.set(view)"
          [class]="activeView() === view ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'"
          class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all">
          {{ view }}
        </button>
      }
    </div>
  \`
})
export class SegmentedGroupComponent {
  views = ['Grid', 'List', 'Kanban'];
  activeView = signal('Grid');
}`
    },
    // --- VALIDATED INPUT WITH ICONS ---
    {
      id: 'input-validation-icons',
      name: 'Validated Input with Leading & Trailing Icons',
      category: 'Inputs',
      description: 'SaaS form input featuring leading icon, status indicator, helper text, and error validation states.',
      tags: ['input', 'form', 'validation', 'icons', 'error', 'saas'],
      htmlCode: `<div class="w-full max-w-sm space-y-1.5">
  <div class="flex items-center justify-between">
    <label class="block text-xs font-semibold text-slate-300">Work Email Address</label>
    <span class="text-[10px] text-rose-400 font-medium">Required</span>
  </div>
  <div class="relative rounded-xl shadow-sm">
    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
      </svg>
    </div>
    <input 
      type="email" 
      value="invalid-email@" 
      class="block w-full rounded-xl border border-rose-500/80 bg-slate-900/90 pl-9 pr-9 py-2.5 text-xs text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20 transition-all" 
      placeholder="alex@company.com"
    />
    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-rose-400">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
  </div>
  <p class="text-[11px] text-rose-400 flex items-center gap-1 mt-1">
    <span>Please provide a valid company email address.</span>
  </p>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-validated-input',
  standalone: true,
  imports: [FormsModule],
  template: \`
    <div class="w-full max-w-sm space-y-1">
      <label class="text-xs font-semibold text-slate-300">Email</label>
      <input [(ngModel)]="email" class="w-full px-3 py-2 text-xs bg-slate-900 rounded-xl border border-rose-500 text-white" />
      @if (hasError()) {
        <span class="text-xs text-rose-400">Invalid email format</span>
      }
    </div>
  \`
})
export class ValidatedInputComponent {
  email = signal('invalid-email@');
  hasError = signal(true);
}`
    },
    // --- DATE RANGE PICKER ---
    {
      id: 'input-date-range-picker',
      name: 'SaaS Date Range Picker with Quick Presets',
      category: 'Inputs',
      description: 'Interactive date range selector with preset shortcuts (Today, Last 7 Days, Last 30 Days) and custom date inputs.',
      tags: ['datepicker', 'date-range', 'calendar', 'presets', 'saas'],
      htmlCode: `<div class="w-full max-w-md p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
  <div class="flex items-center justify-between pb-2 border-b border-slate-800">
    <span class="text-xs font-bold text-white flex items-center gap-1.5">
      <svg class="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
      Select Date Range
    </span>
    <span class="text-[10px] font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">Last 30 Days</span>
  </div>
  <div class="grid grid-cols-2 gap-2">
    <div>
      <label class="block text-[10px] font-semibold text-slate-400 mb-1">Start Date</label>
      <input type="date" value="2026-10-22" class="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500" />
    </div>
    <div>
      <label class="block text-[10px] font-semibold text-slate-400 mb-1">End Date</label>
      <input type="date" value="2026-11-21" class="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500" />
    </div>
  </div>
  <div class="flex flex-wrap gap-1.5 pt-1">
    <button class="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all">Today</button>
    <button class="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all">Last 7 Days</button>
    <button class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-indigo-600 text-white shadow-sm">Last 30 Days</button>
    <button class="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all">Quarter to Date</button>
  </div>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-date-range-picker',
  standalone: true,
  template: \`
    <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800">
      <div class="text-xs font-bold text-white mb-2">Select Date Range</div>
      <div class="flex gap-2 mb-2">
        <input type="date" [value]="startDate()" class="bg-slate-950 text-white px-3 py-1.5 rounded-lg border border-slate-800 text-xs" />
        <input type="date" [value]="endDate()" class="bg-slate-950 text-white px-3 py-1.5 rounded-lg border border-slate-800 text-xs" />
      </div>
      <div class="flex gap-1.5">
        <button (click)="selectPreset('7d')" class="px-2.5 py-1 text-xs bg-slate-800 text-slate-300 rounded-lg">Last 7 Days</button>
        <button (click)="selectPreset('30d')" class="px-2.5 py-1 text-xs bg-indigo-600 text-white rounded-lg">Last 30 Days</button>
      </div>
    </div>
  \`
})
export class DateRangePickerComponent {
  startDate = signal('2026-10-22');
  endDate = signal('2026-11-21');
  selectPreset(preset: string) { console.log('Preset:', preset); }
}`
    },
    // --- CALENDAR POPOVER DATE PICKER ---
    {
      id: 'input-calendar-picker',
      name: 'Calendar Popover Date Picker',
      category: 'Inputs',
      description: 'Clean calendar date picker grid with month/year controls, days of week, active selection, and today marker.',
      tags: ['datepicker', 'calendar', 'input', 'popover', 'saas'],
      htmlCode: `<div class="w-full max-w-xs p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
  <div class="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
    <span class="text-xs font-bold text-white">November 2026</span>
    <div class="flex items-center gap-1">
      <button class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      </button>
      <button class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>
  </div>
  <div class="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-slate-500 mb-1">
    <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
  </div>
  <div class="grid grid-cols-7 gap-1 text-center text-xs">
    <span class="p-1.5 text-slate-600">26</span><span class="p-1.5 text-slate-600">27</span><span class="p-1.5 text-slate-600">28</span><span class="p-1.5 text-slate-600">29</span><span class="p-1.5 text-slate-600">30</span><span class="p-1.5 text-slate-600">31</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">1</span>
    <span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">2</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">3</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">4</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">5</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">6</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">7</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">8</span>
    <span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">9</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">10</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">11</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">12</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">13</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">14</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">15</span>
    <span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">16</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">17</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">18</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">19</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">20</span><span class="p-1.5 bg-indigo-600 text-white font-bold rounded-lg shadow cursor-pointer">21</span><span class="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer">22</span>
  </div>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-calendar-picker',
  standalone: true,
  template: \`
    <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 max-w-xs">
      <div class="flex justify-between items-center mb-3">
        <span class="text-xs font-bold text-white">November 2026</span>
      </div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs">
        <span class="p-1.5 bg-indigo-600 text-white font-bold rounded-lg">21</span>
      </div>
    </div>
  \`
})
export class CalendarPickerComponent {
  selectedDay = signal(21);
}`
    },
    // --- MULTI-CRITERIA FILTER BAR ---
    {
      id: 'filter-multi-bar',
      name: 'SaaS Multi-Criteria Filter Toolbar',
      category: 'Inputs',
      description: 'Comprehensive filter toolbar featuring search input, status & plan dropdowns, active filter pills, and a Clear All action.',
      tags: ['filter', 'search', 'toolbar', 'chips', 'dropdown', 'saas'],
      htmlCode: `<div class="w-full p-3.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col gap-3">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-2 flex-1 min-w-[240px]">
      <div class="relative flex-1">
        <svg class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input type="text" placeholder="Search orders, clients, or IDs..." class="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
      </div>
      <select class="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-indigo-500">
        <option>All Statuses</option>
        <option>Active</option>
        <option>Pending</option>
        <option>Completed</option>
      </select>
      <select class="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-indigo-500">
        <option>All Plans</option>
        <option>Enterprise</option>
        <option>Pro</option>
        <option>Free Tier</option>
      </select>
    </div>
    <button class="px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all flex items-center gap-1.5 shadow">
      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
      <span>Apply Filter</span>
    </button>
  </div>
  <div class="flex items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
    <span class="text-[11px] font-semibold text-slate-400">Active Filters:</span>
    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
      Status: Active
      <button class="hover:text-white">✕</button>
    </span>
    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
      Plan: Enterprise
      <button class="hover:text-white">✕</button>
    </span>
    <button class="text-[11px] text-slate-500 hover:text-slate-300 underline ml-auto">Clear All</button>
  </div>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-filter-toolbar',
  standalone: true,
  template: \`
    <div class="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex items-center gap-2">
      <input [(ngModel)]="search" placeholder="Search..." class="bg-slate-950 text-white px-3 py-1.5 text-xs rounded-xl" />
      <button (click)="applyFilters()" class="bg-indigo-600 text-white px-3 py-1.5 text-xs font-semibold rounded-xl">Apply</button>
    </div>
  \`
})
export class FilterToolbarComponent {
  search = signal('');
  applyFilters() { console.log('Filters applied:', this.search()); }
}`
    },
    // --- FACETED FILTER DROPDOWN ---
    {
      id: 'filter-faceted-dropdown',
      name: 'Faceted Filter Dropdown with Checkbox Counts',
      category: 'Inputs',
      description: 'Multi-select faceted filter panel with inline search, item count badges, and bulk apply action.',
      tags: ['filter', 'facets', 'checkboxes', 'dropdown', 'saas'],
      htmlCode: `<div class="w-64 p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-xs font-bold text-white">Filter Categories</span>
    <button class="text-[10px] text-indigo-400 hover:underline">Reset</button>
  </div>
  <input type="text" placeholder="Search categories..." class="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-white focus:outline-none focus:border-indigo-500" />
  <div class="space-y-2 pt-1 max-h-40 overflow-y-auto">
    <label class="flex items-center justify-between text-xs text-slate-300 hover:text-white cursor-pointer">
      <div class="flex items-center gap-2">
        <input type="checkbox" checked class="w-3.5 h-3.5 rounded text-indigo-600 bg-slate-950 border-slate-700 focus:ring-0">
        <span>UI Components</span>
      </div>
      <span class="text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">42</span>
    </label>
    <label class="flex items-center justify-between text-xs text-slate-300 hover:text-white cursor-pointer">
      <div class="flex items-center gap-2">
        <input type="checkbox" checked class="w-3.5 h-3.5 rounded text-indigo-600 bg-slate-950 border-slate-700 focus:ring-0">
        <span>Data Displays</span>
      </div>
      <span class="text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">18</span>
    </label>
    <label class="flex items-center justify-between text-xs text-slate-300 hover:text-white cursor-pointer">
      <div class="flex items-center gap-2">
        <input type="checkbox" class="w-3.5 h-3.5 rounded text-indigo-600 bg-slate-950 border-slate-700 focus:ring-0">
        <span>Dashboards</span>
      </div>
      <span class="text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">9</span>
    </label>
  </div>
  <button class="w-full py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow">Apply (60 Results)</button>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-faceted-filter',
  standalone: true,
  template: \`
    <div class="w-64 p-4 rounded-2xl bg-slate-900 border border-slate-800">
      <div class="text-xs font-bold text-white mb-2">Filters</div>
      <label class="flex items-center gap-2 text-xs text-slate-300">
        <input type="checkbox" checked /> UI Components
      </label>
    </div>
  \`
})
export class FacetedFilterComponent {}`
    },
    // --- TEXTAREA WITH COUNTER ---
    {
      id: 'input-textarea-counter',
      name: 'Textarea with Live Character Counter',
      category: 'Inputs',
      description: 'Form textarea for descriptions or tickets with real-time character limit count and focus ring styling.',
      tags: ['textarea', 'input', 'character-count', 'form', 'saas'],
      htmlCode: `<div class="w-full max-w-md space-y-1.5">
  <div class="flex items-center justify-between">
    <label class="block text-xs font-semibold text-slate-300">Project Description</label>
    <span class="text-[10px] text-slate-400">Markdown enabled</span>
  </div>
  <textarea 
    rows="3" 
    class="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none transition-all"
    placeholder="Write a brief overview of your application scope..."
  >Modern SaaS analytics application built with Angular 20 and Tailwind CSS.</textarea>
  <div class="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
    <span>Brief summary shown on team dashboard</span>
    <span class="font-mono text-indigo-400 font-semibold">73 / 300</span>
  </div>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-textarea-counter',
  standalone: true,
  imports: [FormsModule],
  template: \`
    <div class="space-y-1 max-w-md">
      <textarea [(ngModel)]="text" maxlength="300" class="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"></textarea>
      <div class="text-right text-xs text-slate-500">{{ text().length }} / 300</div>
    </div>
  \`
})
export class TextareaCounterComponent {
  text = signal('Modern SaaS analytics application');
}`
    },
    // --- COMBOBOX SELECT ---
    {
      id: 'input-select-combobox',
      name: 'SaaS Select Combobox with Avatars & Badges',
      category: 'Inputs',
      description: 'Custom select dropdown menu featuring avatars, role tags, search query, and active selection state.',
      tags: ['select', 'dropdown', 'combobox', 'menu', 'saas'],
      htmlCode: `<div class="w-full max-w-xs space-y-1.5">
  <label class="block text-xs font-semibold text-slate-300">Assign Member</label>
  <div class="relative">
    <button class="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white shadow-sm hover:border-slate-700 transition-all">
      <div class="flex items-center gap-2">
        <img class="w-5 h-5 rounded-full object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Sarah Connor" />
        <span class="font-medium">Sarah Connor</span>
        <span class="px-1.5 py-0.5 text-[9px] font-bold rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Lead</span>
      </div>
      <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
      </svg>
    </button>
  </div>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-select-combobox',
  standalone: true,
  template: \`
    <div class="max-w-xs space-y-1">
      <label class="text-xs font-semibold text-slate-300">Assign Member</label>
      <button class="w-full flex items-center justify-between px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white">
        <span>{{ selected() }}</span>
        <span>▼</span>
      </button>
    </div>
  \`
})
export class SelectComboboxComponent {
  selected = signal('Sarah Connor (Lead)');
}`
    },
    // --- KPI METRIC CARD WITH SPARKLINE ---
    {
      id: 'card-kpi-sparkline',
      name: 'SaaS KPI Stat Card with Mini Sparkline',
      category: 'Cards',
      description: 'Executive metric card displaying revenue numbers, percentage gain pill, and an inline SVG sparkline graph.',
      tags: ['card', 'kpi', 'sparkline', 'analytics', 'saas', 'metric'],
      htmlCode: `<div class="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl hover:border-slate-700 transition-all">
  <div class="flex items-center justify-between">
    <div>
      <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Monthly Recurring Revenue</span>
      <div class="mt-2 flex items-baseline gap-2">
        <span class="text-3xl font-black text-white tracking-tight">$84,320</span>
        <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
          +18.4%
        </span>
      </div>
    </div>
    <div class="w-24 h-12">
      <svg class="w-full h-full text-indigo-500" viewBox="0 0 100 40" fill="none">
        <path d="M0 35 Q 20 20, 40 25 T 70 10 T 100 5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <path d="M0 35 Q 20 20, 40 25 T 70 10 T 100 5 L 100 40 L 0 40 Z" fill="currentColor" fill-opacity="0.15"/>
      </svg>
    </div>
  </div>
  <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
    <span>Target: $100,000</span>
    <span class="text-indigo-400 font-semibold">84% achieved</span>
  </div>
</div>`,
      tsCode: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-kpi-sparkline',
  standalone: true,
  template: \`
    <div class="p-6 rounded-3xl bg-slate-900 border border-slate-800">
      <div class="text-xs text-slate-400 font-semibold uppercase">{{ title() }}</div>
      <div class="text-3xl font-black text-white mt-1">{{ amount() }}</div>
      <div class="text-xs text-emerald-400 font-bold mt-1">{{ trend() }}</div>
    </div>
  \`
})
export class KpiSparklineComponent {
  title = input('Monthly Recurring Revenue');
  amount = input('$84,320');
  trend = input('+18.4% vs last month');
}`
    },
    // --- USER PROFILE CARD ---
    {
      id: 'card-user-profile',
      name: 'Team Member & User Profile Card',
      category: 'Cards',
      description: 'SaaS workspace member card with avatar, online status badge, role tag, and quick messaging actions.',
      tags: ['card', 'user', 'profile', 'avatar', 'team', 'saas'],
      htmlCode: `<div class="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex items-center justify-between gap-4">
  <div class="flex items-center gap-3.5">
    <div class="relative">
      <img class="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-800" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Elena Rostova" />
      <span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-slate-900"></span>
    </div>
    <div>
      <div class="flex items-center gap-2">
        <h4 class="text-sm font-bold text-white">Elena Rostova</h4>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">Admin</span>
      </div>
      <p class="text-xs text-slate-400">Principal UX Engineer</p>
      <span class="text-[11px] text-slate-500">elena@ngcraft.dev</span>
    </div>
  </div>
  <div class="flex items-center gap-2">
    <button class="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white transition-all">Message</button>
    <button class="px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-sm transition-all">Manage</button>
  </div>
</div>`,
      tsCode: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user-profile-card',
  standalone: true,
  template: \`
    <div class="p-5 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-between">
      <div>
        <h4 class="text-sm font-bold text-white">{{ name() }}</h4>
        <p class="text-xs text-slate-400">{{ role() }}</p>
      </div>
      <button class="px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold">Manage</button>
    </div>
  \`
})
export class UserProfileCardComponent {
  name = input('Elena Rostova');
  role = input('Principal UX Engineer');
}`
    },
    // --- INTEGRATION TOGGLE CARD ---
    {
      id: 'card-integration-toggle',
      name: 'SaaS Integration Card with Status Toggle',
      category: 'Cards',
      description: 'Third-party cloud connector card (GitHub, Slack, Stripe) with logo, descriptions, and instant connect toggle.',
      tags: ['card', 'integration', 'toggle', 'apps', 'saas'],
      htmlCode: `<div class="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex items-center justify-between gap-4">
  <div class="flex items-center gap-3.5">
    <div class="w-11 h-11 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
      <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    </div>
    <div>
      <div class="flex items-center gap-2">
        <h4 class="text-sm font-bold text-white">GitHub Integration</h4>
        <span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Connected</span>
      </div>
      <p class="text-xs text-slate-400">Sync repositories, issue tracking, and automated deployment webhooks.</p>
    </div>
  </div>
  <button class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-indigo-600 transition-colors duration-200">
    <span class="inline-block h-5 w-5 transform rounded-full bg-white shadow translate-x-5 transition duration-200"></span>
  </button>
</div>`,
      tsCode: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-integration-card',
  standalone: true,
  template: \`
    <div class="p-5 rounded-3xl bg-slate-900 border border-slate-800 flex justify-between items-center">
      <div>
        <h4 class="text-sm font-bold text-white">GitHub</h4>
        <p class="text-xs text-slate-400">Sync repositories</p>
      </div>
      <button (click)="toggle()" class="w-11 h-6 rounded-full bg-indigo-600 relative">
        <span class="w-5 h-5 bg-white rounded-full block transform translate-x-5"></span>
      </button>
    </div>
  \`
})
export class IntegrationCardComponent {
  connected = signal(true);
  toggle() { this.connected.update(v => !v); }
}`
    },
    // --- ENTERPRISE SAAS DATA TABLE WITH PAGINATION ---
    {
      id: 'table-saas-data',
      name: 'Enterprise SaaS Data Table with Pagination',
      category: 'Data Display',
      description: 'Comprehensive data table with checkboxes, avatar column, plan pill, status badge, spent value, and pagination.',
      tags: ['table', 'data-table', 'pagination', 'sorting', 'actions', 'saas'],
      htmlCode: `<div class="w-full rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl">
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs text-slate-300">
      <thead class="bg-slate-950/70 uppercase text-[10px] tracking-wider text-slate-400 border-b border-slate-800">
        <tr>
          <th class="p-3.5"><input type="checkbox" class="rounded bg-slate-900 border-slate-700 text-indigo-600"></th>
          <th class="p-3.5">Customer</th>
          <th class="p-3.5">Plan</th>
          <th class="p-3.5">Status</th>
          <th class="p-3.5">Spent</th>
          <th class="p-3.5 text-right">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-800/80">
        <tr class="hover:bg-slate-800/40 transition-colors">
          <td class="p-3.5"><input type="checkbox" checked class="rounded bg-slate-900 border-slate-700 text-indigo-600"></td>
          <td class="p-3.5 font-medium text-white flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-full bg-indigo-600/30 text-indigo-300 font-bold flex items-center justify-center text-xs">AC</div>
            <div>
              <span class="block font-semibold">Apex Cloud Inc</span>
              <span class="text-[10px] text-slate-500">billing@apex.io</span>
            </div>
          </td>
          <td class="p-3.5"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Enterprise</span></td>
          <td class="p-3.5"><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active</span></td>
          <td class="p-3.5 font-semibold text-white">$14,250</td>
          <td class="p-3.5 text-right"><button class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01"/></svg></button></td>
        </tr>
        <tr class="hover:bg-slate-800/40 transition-colors">
          <td class="p-3.5"><input type="checkbox" class="rounded bg-slate-900 border-slate-700 text-indigo-600"></td>
          <td class="p-3.5 font-medium text-white flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-full bg-purple-600/30 text-purple-300 font-bold flex items-center justify-center text-xs">NL</div>
            <div>
              <span class="block font-semibold">Nova Labs Ltd</span>
              <span class="text-[10px] text-slate-500">finance@novalabs.ai</span>
            </div>
          </td>
          <td class="p-3.5"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">Pro Team</span></td>
          <td class="p-3.5"><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400"><span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Trial</span></td>
          <td class="p-3.5 font-semibold text-white">$2,400</td>
          <td class="p-3.5 text-right"><button class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01"/></svg></button></td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="p-3.5 bg-slate-950/70 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
    <span>Showing 1 to 2 of 48 records</span>
    <div class="flex items-center gap-1">
      <button class="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700">Prev</button>
      <button class="px-2.5 py-1 rounded bg-indigo-600 text-white font-bold">1</button>
      <button class="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700">2</button>
      <button class="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700">Next</button>
    </div>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-data-table',
  standalone: true,
  template: \`
    <table class="w-full text-xs text-slate-300">
      <thead class="bg-slate-950 text-slate-400">
        <tr><th class="p-3">Customer</th><th class="p-3">Status</th></tr>
      </thead>
      <tbody>
        <tr><td class="p-3">Apex Cloud</td><td class="p-3 text-emerald-400">Active</td></tr>
      </tbody>
    </table>
  \`
})
export class DataTableComponent {}`
    },
    // --- COMPACT TRANSACTIONS TABLE ---
    {
      id: 'table-transactions-compact',
      name: 'Compact Billing & Transactions Table',
      category: 'Data Display',
      description: 'Clean financial ledger showing invoice ID, timestamp, payment method, amount, and payment status.',
      tags: ['table', 'billing', 'transactions', 'invoices', 'saas'],
      htmlCode: `<div class="w-full rounded-2xl bg-slate-900 border border-slate-800 p-4 shadow-xl space-y-3">
  <div class="flex items-center justify-between">
    <h3 class="text-xs font-bold text-white uppercase tracking-wider">Recent Invoices</h3>
    <a href="#" class="text-xs text-indigo-400 hover:underline">View All Invoices →</a>
  </div>
  <div class="space-y-2">
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs">✓</div>
        <div>
          <span class="text-xs font-semibold text-white block">INV-2026-0042</span>
          <span class="text-[10px] text-slate-400">Nov 20, 2026 • Stripe Billing</span>
        </div>
      </div>
      <div class="text-right">
        <span class="text-xs font-bold text-white block">$1,499.00</span>
        <span class="text-[10px] font-semibold text-emerald-400">Paid</span>
      </div>
    </div>
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">✓</div>
        <div>
          <span class="text-xs font-semibold text-white block">INV-2026-0041</span>
          <span class="text-[10px] text-slate-400">Nov 14, 2026 • Wire Transfer</span>
        </div>
      </div>
      <div class="text-right">
        <span class="text-xs font-bold text-white block">$4,250.00</span>
        <span class="text-[10px] font-semibold text-emerald-400">Paid</span>
      </div>
    </div>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-transactions-table',
  standalone: true,
  template: \`
    <div class="p-4 bg-slate-900 border border-slate-800 rounded-2xl">
      <div class="text-xs font-bold text-white mb-2">Recent Invoices</div>
      <div class="flex justify-between text-xs py-2 border-b border-slate-800">
        <span class="text-white">INV-2026-0042</span>
        <span class="text-emerald-400 font-bold">$1,499.00</span>
      </div>
    </div>
  \`
})
export class TransactionsTableComponent {}`
    },
    // --- EMPTY STATE WITH CTA ---
    {
      id: 'feedback-empty-state',
      name: 'SaaS Empty State with Action CTA',
      category: 'Feedback',
      description: 'Zero-data container with an illustrated icon badge, informative message, and primary setup button.',
      tags: ['empty-state', 'illustration', 'cta', 'feedback', 'saas'],
      htmlCode: `<div class="w-full p-8 text-center rounded-3xl bg-slate-900 border border-slate-800/80 shadow-2xl space-y-4">
  <div class="w-14 h-14 mx-auto rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shadow-inner">
    <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
    </svg>
  </div>
  <div class="max-w-sm mx-auto">
    <h3 class="text-base font-bold text-white">No active workspaces found</h3>
    <p class="text-xs text-slate-400 mt-1">Get started by creating your first collaborative workspace or inviting team members.</p>
  </div>
  <button class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all">
    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
    <span>Create Workspace</span>
  </button>
</div>`,
      tsCode: `import { Component, output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: \`
    <div class="p-8 text-center bg-slate-900 border border-slate-800 rounded-3xl">
      <h3 class="text-base font-bold text-white">No active workspaces</h3>
      <button (click)="create.emit()" class="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold">Create Workspace</button>
    </div>
  \`
})
export class EmptyStateComponent {
  create = output<void>();
}`
    },
    // --- SLIDE-OVER DRAWER ---
    {
      id: 'layout-slide-over-drawer',
      name: 'SaaS Slide-Over Details Panel',
      category: 'Layout',
      description: 'Slide-over drawer panel for inspecting record properties, activity timelines, and metadata with action controls.',
      tags: ['drawer', 'slide-over', 'sheet', 'modal', 'layout', 'saas'],
      htmlCode: `<div class="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between">
  <div class="p-5 border-b border-slate-800 flex items-center justify-between">
    <div>
      <h3 class="text-sm font-bold text-white">Project Properties</h3>
      <span class="text-[10px] text-slate-400">UID: prj_99a8bc43</span>
    </div>
    <button class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  </div>
  <div class="p-5 space-y-4 text-xs">
    <div>
      <span class="text-slate-400 block mb-1">Environment</span>
      <span class="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold inline-block">Production (US-East)</span>
    </div>
    <div>
      <span class="text-slate-400 block mb-1">Framework Version</span>
      <span class="text-white font-medium">Angular 20.2 Standalone</span>
    </div>
    <div>
      <span class="text-slate-400 block mb-1">Automated Deployments</span>
      <span class="text-slate-300">Trigger on push to main branch</span>
    </div>
  </div>
  <div class="p-4 bg-slate-950/70 border-t border-slate-800 flex items-center gap-2">
    <button class="flex-1 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all">Save Changes</button>
    <button class="px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white bg-slate-800">Cancel</button>
  </div>
</div>`,
      tsCode: `import { Component, output } from '@angular/core';

@Component({
  selector: 'app-slide-over-drawer',
  standalone: true,
  template: \`
    <div class="p-5 bg-slate-900 border border-slate-800 rounded-3xl max-w-sm">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-sm font-bold text-white">Properties</h3>
        <button (click)="close.emit()" class="text-slate-400">✕</button>
      </div>
      <button class="w-full py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold">Save</button>
    </div>
  \`
})
export class SlideOverDrawerComponent {
  close = output<void>();
}`
    },
    // --- AVATAR STACK ---
    {
      id: 'data-avatar-stack',
      name: 'SaaS Avatar Stack with Overflow Count',
      category: 'Data Display',
      description: 'Grouped collaborator avatar pile with tooltips, border rings, and a +5 overflow member pill.',
      tags: ['avatar', 'avatar-group', 'team', 'collaborators', 'saas'],
      htmlCode: `<div class="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
  <div class="flex -space-x-2 overflow-hidden">
    <img class="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="User 1"/>
    <img class="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="User 2"/>
    <img class="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="User 3"/>
    <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600/20 text-indigo-400 ring-2 ring-slate-900 text-xs font-bold">+5</span>
  </div>
  <div>
    <span class="text-xs font-semibold text-white block">Active Collaborators</span>
    <span class="text-[10px] text-slate-400">8 engineers working on this sprint</span>
  </div>
</div>`,
      tsCode: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-avatar-stack',
  standalone: true,
  template: \`
    <div class="flex items-center gap-3">
      <div class="flex -space-x-2">
        <span class="inline-block h-8 w-8 rounded-full bg-indigo-500 ring-2 ring-slate-900"></span>
        <span class="inline-block h-8 w-8 rounded-full bg-purple-500 ring-2 ring-slate-900"></span>
        <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-white text-xs ring-2 ring-slate-900">+{{ count() }}</span>
      </div>
    </div>
  \`
})
export class AvatarStackComponent {
  count = input(5);
}`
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
