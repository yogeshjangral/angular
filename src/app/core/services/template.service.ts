import { Injectable, signal } from '@angular/core';
import { TemplateItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private templatesList: TemplateItem[] = [
    {
      id: 'template-saas-landing',
      title: 'Modern SaaS Landing Page',
      category: 'Landing Pages',
      description: 'High-converting startup landing page featuring hero section with pill announcement, feature grid, social proof metrics, and CTA.',
      badge: 'Popular',
      features: ['Hero banner with CTA', 'Feature card grid', 'Metric counters', 'Sticky responsive navbar', 'Footer links'],
      htmlCode: `<div class="min-h-screen bg-slate-950 text-slate-100">
  <!-- Navigation -->
  <header class="border-b border-slate-800/80 sticky top-0 bg-slate-950/80 backdrop-blur z-40">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-2 font-bold text-lg text-white">
        <span class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">▲</span>
        <span>AeroCloud</span>
      </div>
      <nav class="hidden md:flex items-center gap-6 text-sm text-slate-300">
        <a href="#" class="hover:text-white transition">Product</a>
        <a href="#" class="hover:text-white transition">Solutions</a>
        <a href="#" class="hover:text-white transition">Pricing</a>
        <a href="#" class="hover:text-white transition">Docs</a>
      </nav>
      <div class="flex items-center gap-3">
        <button class="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white">Sign In</button>
        <button class="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition">Start Free</button>
      </div>
    </div>
  </header>

  <!-- Hero -->
  <section class="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
    <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-6">
      🚀 Next-Gen Platform 2.0 Live
    </div>
    <h1 class="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
      Deploy Angular apps at the <br/>
      <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">speed of thought</span>
    </h1>
    <p class="mt-5 text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
      Automate your deployment pipelines, optimize frontend performance, and scale globally with zero DevOps overhead.
    </p>
    <div class="mt-8 flex flex-wrap justify-center gap-4">
      <button class="px-6 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition">
        Get Started Free
      </button>
      <button class="px-6 py-3 rounded-xl font-semibold text-slate-300 bg-slate-900 border border-slate-700 hover:bg-slate-800 transition">
        Book a Demo
      </button>
    </div>
  </section>

  <!-- Feature Grid -->
  <section class="max-w-7xl mx-auto px-6 py-16 border-t border-slate-800">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
        <div class="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold mb-4">⚡</div>
        <h3 class="text-base font-bold text-white">Sub-second Builds</h3>
        <p class="text-xs text-slate-400 mt-2 leading-relaxed">Blazing fast compilation with Vite & esbuild integration.</p>
      </div>
      <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
        <div class="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold mb-4">🔒</div>
        <h3 class="text-base font-bold text-white">Enterprise Security</h3>
        <p class="text-xs text-slate-400 mt-2 leading-relaxed">End-to-end encrypted tunnels, automated token rotation, SOC2 compliance.</p>
      </div>
      <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
        <div class="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold mb-4">📈</div>
        <h3 class="text-base font-bold text-white">Global Edge CDN</h3>
        <p class="text-xs text-slate-400 mt-2 leading-relaxed">Serve static assets instantly across 300+ edge nodes worldwide.</p>
      </div>
    </div>
  </section>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-saas-landing',
  standalone: true,
  templateUrl: './saas-landing.component.html'
})
export class SaasLandingComponent {}`
    },

    {
      id: 'template-analytics-dashboard',
      title: 'Executive Analytics Dashboard',
      category: 'Dashboards',
      description: 'Comprehensive operational dashboard with KPI cards, revenue analytics chart preview, transactions list, and activity log.',
      badge: 'Enterprise',
      features: ['KPI metric stats', 'Revenue analytics', 'Live transactions table', 'Status badges', 'Quick action triggers'],
      htmlCode: `<div class="p-6 max-w-7xl mx-auto space-y-6">
  <!-- Dashboard Header -->
  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
    <div>
      <h1 class="text-2xl font-bold text-white">Platform Analytics</h1>
      <p class="text-xs text-slate-400 mt-1">Real-time performance metrics and user telemetry.</p>
    </div>
    <div class="flex items-center gap-3">
      <button class="px-4 py-2 text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-700 rounded-xl hover:bg-slate-800 transition">
        Export Report
      </button>
      <button class="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-md transition">
        + Add Widget
      </button>
    </div>
  </div>

  <!-- KPI Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
      <span class="text-xs font-semibold text-slate-400 uppercase">Total Revenue</span>
      <div class="text-2xl font-black text-white mt-2">$128,490</div>
      <div class="text-xs text-emerald-400 mt-1 font-semibold">▲ +12.5% vs last month</div>
    </div>
    <div class="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
      <span class="text-xs font-semibold text-slate-400 uppercase">Active Subscriptions</span>
      <div class="text-2xl font-black text-white mt-2">14,280</div>
      <div class="text-xs text-emerald-400 mt-1 font-semibold">▲ +8.1% vs last month</div>
    </div>
    <div class="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
      <span class="text-xs font-semibold text-slate-400 uppercase">Avg Response Time</span>
      <div class="text-2xl font-black text-white mt-2">42ms</div>
      <div class="text-xs text-emerald-400 mt-1 font-semibold">▼ -4ms optimization</div>
    </div>
    <div class="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
      <span class="text-xs font-semibold text-slate-400 uppercase">Server Health</span>
      <div class="text-2xl font-black text-white mt-2">99.98%</div>
      <div class="text-xs text-indigo-400 mt-1 font-semibold">● All systems nominal</div>
    </div>
  </div>

  <!-- Table Section -->
  <div class="rounded-2xl bg-slate-900/80 border border-slate-800 p-6">
    <h3 class="text-base font-bold text-white mb-4">Recent Deployments</h3>
    <div class="overflow-x-auto">
      <table class="w-full text-left text-xs text-slate-300">
        <thead class="text-slate-400 border-b border-slate-800">
          <tr>
            <th class="pb-3">Repository</th>
            <th class="pb-3">Branch</th>
            <th class="pb-3">Status</th>
            <th class="pb-3">Commit</th>
            <th class="pb-3 text-right">Time</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800/60">
          <tr>
            <td class="py-3 font-semibold text-white">ngcraft-studio</td>
            <td class="py-3">main</td>
            <td class="py-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">SUCCESS</span></td>
            <td class="py-3 font-mono text-slate-400">#9f21a4</td>
            <td class="py-3 text-right text-slate-400">2 mins ago</td>
          </tr>
          <tr>
            <td class="py-3 font-semibold text-white">auth-microservice</td>
            <td class="py-3">feature/signals</td>
            <td class="py-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">DEPLOYING</span></td>
            <td class="py-3 font-mono text-slate-400">#3c88e1</td>
            <td class="py-3 text-right text-slate-400">12 mins ago</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-analytics-dashboard',
  standalone: true,
  templateUrl: './analytics-dashboard.component.html'
})
export class AnalyticsDashboardComponent {}`
    },

    {
      id: 'template-auth-split',
      title: 'Split-Screen Authentication',
      category: 'Auth',
      description: 'Modern split-screen login and registration page with marketing artwork banner on left and clean form on right.',
      badge: 'Essential',
      features: ['Social login buttons', 'Email & password inputs', 'Remember me checkbox', 'Forgot password link', 'Validation highlights'],
      htmlCode: `<div class="min-h-screen flex flex-col md:flex-row bg-slate-950 text-slate-100">
  <!-- Brand Side -->
  <div class="hidden md:flex flex-1 flex-col justify-between p-12 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border-r border-slate-800">
    <div class="flex items-center gap-2 font-bold text-xl text-white">
      <span class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">▲</span>
      <span>NgCraft</span>
    </div>
    <div class="max-w-md">
      <h2 class="text-3xl font-extrabold text-white leading-tight">Create faster with production-ready Angular templates.</h2>
      <p class="mt-4 text-sm text-slate-400">Join thousands of software engineers designing beautiful user interfaces effortlessly.</p>
    </div>
    <div class="text-xs text-slate-500">© 2026 NgCraft Studio Inc. All rights reserved.</div>
  </div>

  <!-- Form Side -->
  <div class="flex-1 flex items-center justify-center p-8">
    <div class="w-full max-w-md space-y-6">
      <div>
        <h2 class="text-2xl font-bold text-white">Welcome back</h2>
        <p class="text-xs text-slate-400 mt-1">Sign in to your NgCraft Studio workspace.</p>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
          <input type="email" placeholder="name@company.com" class="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
        </div>
        <div>
          <div class="flex justify-between items-center mb-1.5">
            <label class="text-xs font-semibold text-slate-300">Password</label>
            <a href="#" class="text-xs text-indigo-400 hover:text-indigo-300">Forgot?</a>
          </div>
          <input type="password" placeholder="••••••••" class="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
        </div>
        <div class="flex items-center gap-2">
          <input type="checkbox" id="remember" class="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500" />
          <label for="remember" class="text-xs text-slate-400">Remember this device for 30 days</label>
        </div>
        <button class="w-full py-2.5 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/30">
          Sign In
        </button>
      </div>
    </div>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-auth-split',
  standalone: true,
  templateUrl: './auth-split.component.html'
})
export class AuthSplitComponent {}`
    },

    {
      id: 'template-user-profile',
      title: 'User Profile & Settings',
      category: 'Profiles',
      description: 'Account settings layout with user avatar header, bio details, security credentials, and notification toggles.',
      badge: 'Account',
      features: ['Avatar profile card', 'Personal info fields', 'Password change tab', 'Notification preferences'],
      htmlCode: `<div class="max-w-4xl mx-auto p-6 space-y-6">
  <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-6">
    <div class="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-2xl">
      JD
    </div>
    <div class="flex-1">
      <h2 class="text-xl font-bold text-white">Jane Doe</h2>
      <p class="text-xs text-slate-400">Principal Frontend Engineer • San Francisco, CA</p>
      <div class="mt-3 flex gap-2">
        <button class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white">Change Avatar</button>
        <button class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300">Remove</button>
      </div>
    </div>
  </div>

  <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
    <h3 class="text-base font-bold text-white">Personal Information</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="text-xs text-slate-400 block mb-1">First Name</label>
        <input type="text" value="Jane" class="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white" />
      </div>
      <div>
        <label class="text-xs text-slate-400 block mb-1">Last Name</label>
        <input type="text" value="Doe" class="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white" />
      </div>
    </div>
    <div class="pt-4 flex justify-end">
      <button class="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl">Save Changes</button>
    </div>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  templateUrl: './profile-settings.component.html'
})
export class ProfileSettingsComponent {}`
    },

    {
      id: 'template-admin-panel',
      title: 'Admin Management Panel',
      category: 'Admin Panels',
      description: 'Full-featured back-office management console with sidebar nav, filters, batch operations, and system alerts.',
      badge: 'Backoffice',
      features: ['Collapsible sidebar', 'Search & filter bar', 'User roles management', 'Batch status changes'],
      htmlCode: `<div class="p-6 max-w-7xl mx-auto space-y-6">
  <div class="flex justify-between items-center">
    <h2 class="text-xl font-bold text-white">User Administration</h2>
    <button class="px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl">+ Invite User</button>
  </div>
  <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 flex gap-4">
    <input type="text" placeholder="Filter users by name or email..." class="flex-1 px-4 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white" />
    <select class="px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white">
      <option>All Roles</option>
      <option>Admin</option>
      <option>Developer</option>
    </select>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  templateUrl: './admin-panel.component.html'
})
export class AdminPanelComponent {}`
    },

    {
      id: 'template-portfolio-showcase',
      title: 'Developer Portfolio Showcase',
      category: 'Portfolio',
      description: 'Sleek dark-mode developer resume and project showcase with tech stack chips, project cards, and contact section.',
      badge: 'Personal',
      features: ['Bio hero banner', 'Tech skills tags', 'Project grid with links', 'Direct contact form'],
      htmlCode: `<div class="max-w-4xl mx-auto p-6 space-y-12">
  <div class="text-center py-12">
    <h1 class="text-4xl font-extrabold text-white">Alex Morgan</h1>
    <p class="text-indigo-400 font-medium text-sm mt-2">Staff Angular & TypeScript Specialist</p>
    <p class="text-slate-400 text-sm max-w-lg mx-auto mt-4">Crafting high performance enterprise frontends, design systems, and developer tooling.</p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
      <h3 class="text-base font-bold text-white">NgCraft Studio</h3>
      <p class="text-xs text-slate-400 mt-2">Next-generation UI builder and component studio for Angular developers.</p>
    </div>
    <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
      <h3 class="text-base font-bold text-white">HyperSignals SDK</h3>
      <p class="text-xs text-slate-400 mt-2">Lightweight state synchronization engine built on modern TC39 signals.</p>
    </div>
  </div>
</div>`,
      tsCode: `import { Component } from '@angular/core';

@Component({
  selector: 'app-developer-portfolio',
  standalone: true,
  templateUrl: './developer-portfolio.component.html'
})
export class DeveloperPortfolioComponent {}`
    }
  ];

  templates = signal<TemplateItem[]>(this.templatesList);
  categories = signal<string[]>(['All', 'Landing Pages', 'Dashboards', 'Auth', 'Profiles', 'Admin Panels', 'Portfolio']);

  getTemplateById(id: string): TemplateItem | undefined {
    return this.templates().find(t => t.id === id);
  }
}
