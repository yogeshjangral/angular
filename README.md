# NgCraft Studio ⚡

> Next-Generation Component Studio, Visual Builder, and Theme Architecture for Angular 20 & Tailwind CSS.

NgCraft Studio is a comprehensive, frontend-only developer workspace built with Angular 20 Standalone Components, Angular Signals, and Tailwind CSS. It is architected for maximum performance, responsiveness, and zero-backend independence.

![NgCraft Studio Banner](https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Key Features & Modules

### 1. 📊 Executive Dashboard
- **Centralized Metrics:** Instant count of total components (12+), SVG icons (25+), full page templates (6), and WCAG accessibility health score (100%).
- **Quick Workflow Launchers:** One-click shortcuts to Visual Builder, Code Studio, and Theme Studio.
- **Persistent Favorites & Recents:** LocalStorage-backed tracking of frequently used and bookmarked components.

### 2. 🧩 Angular Component Studio
- **Curated Component Library:** Standalone components spanning Buttons, Inputs, Cards, Navigation, Feedback/Modals, Data Display/Tables, and Layout/Hero.
- **Dynamic Viewport Previewer:** Test responsive behavior live in Desktop (100%), Tablet (768px), and Mobile (380px) viewports.
- **Triple Code Views:** Switch between Live Interactive Preview, pure Tailwind HTML, and Angular Standalone TypeScript code.
- **One-Click Clipboard:** Fast code export with visual toast feedback.

### 3. 🎨 Icons Studio
- **Curated Vector Icons:** 25+ essential developer and UI SVG icons categorized by Navigation, Actions, Development, Media, Commerce, and Communication.
- **Dynamic Customizer:** Adjust icon stroke size (16px to 40px) and theme colors in real-time.
- **Dual Export:** Copy pure SVG markup or Angular `<svg>` template tags.
- **Instant SVG Download:** Download `.svg` asset files directly using the browser Blob API.

### 4. 🛠️ Visual Drag-and-Drop Builder
- **Component Palette:** Insert Headings, Action Buttons, Metric Cards, Inputs, Alert Banners, Status Badges, Avatar Chips, Navbars, and Data Tables.
- **Interactive Canvas:** Reorder components (Move Up / Down), select components for inspection, or delete elements.
- **Property Inspector:** Live customization of text labels, subtitles, button variants, roundedness, and input placeholders.
- **Automated Angular Code Generator:** Generates production-ready standalone component TypeScript code and HTML template.

### 5. 💻 Interactive Code Studio
- **Side-by-Side Sandbox:** Real-time dual editor for HTML templates and TypeScript components.
- **Live Reactive Preview:** DOM updates instantly as you type with zero server roundtrips.
- **Preset Blueprints:** Load pre-made templates like Interactive Counters with Signals, Analytics Metric Cards, or Newsletter Subscriptions.
- **File Downloader:** Download custom components as `.html` or `.ts` files.

### 6. 🌗 Theme & Style Studio
- **Light & Dark Theme Switch:** Dynamic DOM class toggling synced automatically with LocalStorage.
- **7 Primary Palettes:** Indigo, Blue, Emerald, Violet, Rose, Amber, and Cyan.
- **Token Customizers:** Adjust border radius (None to Full/Pill), typography scales, and layout spacing.
- **Live Component Preview:** Inspect buttons, inputs, badges, and surfaces styled with your active tokens.

### 7. 📑 Production Template Gallery
- **Full-Page Templates:** SaaS Landing Pages, Executive Dashboards, Split-Screen Authentication, User Profiles & Security, Admin Management Panels, and Developer Portfolios.
- **Full-Screen Modal Preview:** Interactive preview mode with HTML export and `.html` file downloads.

### 8. 📚 Comprehensive Documentation
- **Getting Started Guide:** Tailwind CSS setup and Angular Standalone workflow.
- **Signals Architecture:** Synchronous reactivity patterns using `signal()`, `computed()`, and `input()`.
- **Theming Mechanics:** Zero-CSS class switching and LocalStorage persistence.
- **WCAG Guidelines:** Form accessible naming, color contrast rules, and keyboard trap avoidance.

### 9. 🛡️ Accessibility (A11y) Scanner
- **Automated WCAG 2.1 AA Auditing:** Scans templates for missing image `alt` attributes, unlabelled form inputs, empty buttons, dummy `href="#"` links, and disruptive positive `tabindex` values.
- **Compliance Health Score:** Evaluates markup health from 0 to 100 with clear color-coded badges.
- **One-Click Samples:** Toggle between accessible and flawed templates to test audit capabilities.

### 10. 🤖 Frontend Smart Assistant (Offline Rule Engine)
- **Local Knowledge Base:** 100% frontend-only rule engine with zero external API dependencies or costs.
- **Instant Guidance:** Answers questions on Angular signals, button designs, accessible forms, modals, tables, and Vercel deployment.
- **Contextual Suggestions:** Suggests relevant components with direct deep links.

---

## 🛠️ Technology Stack

- **Framework:** [Angular 20](https://angular.dev/) (Standalone Components, Zoneless & Signals Ready)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/) (Strictly pure utility classes, zero custom CSS)
- **Language:** TypeScript 5.9
- **Routing:** Angular Router with scroll restoration and component input binding
- **Icons:** SVG & Lucide compatible vector architecture
- **State & Storage:** Angular Signals (`signal`, `computed`, `effect`) & Browser LocalStorage

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18.19.0, v20.x, or v22.x)
- npm (v10.x or higher)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/ngcraft-studio.git

# Navigate to project directory
cd ngcraft-studio

# Install dependencies
npm install

# Start the development server
npm start
```

Open your browser at `http://localhost:4200/` to explore NgCraft Studio.

---

## 📦 Production Build

To compile a production bundle:

```bash
npm run build
```

The optimized static assets will be compiled to `dist/ngcraft-studio/browser/`.

---

## ☁️ Deployment

### Vercel Deployment
This repository includes a configured `vercel.json` with SPA rewrite rules:

```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist/ngcraft-studio/browser",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Deploy in one command with the Vercel CLI:
```bash
npx vercel --prod
```

Or connect this repository directly on [Vercel Dashboard](https://vercel.com/new).

---

## 📄 License
MIT License. Built with ❤️ for the Angular and Tailwind CSS community.
