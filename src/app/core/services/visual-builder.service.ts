import { Injectable, signal, computed } from '@angular/core';
import { CanvasElement, CanvasElementType } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class VisualBuilderService {
  private readonly STORAGE_KEY = 'ngcraft_canvas_state';

  elements = signal<CanvasElement[]>(this.loadInitialCanvas());
  selectedElementId = signal<string | null>(null);

  selectedElement = computed(() => {
    const id = this.selectedElementId();
    return this.elements().find(el => el.id === id) || null;
  });

  private loadInitialCanvas(): CanvasElement[] {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}

    // Default starting canvas elements
    return [
      {
        id: 'el-heading-1',
        type: 'heading',
        label: 'Section Heading',
        props: {
          text: 'Welcome to your Next-Gen Application',
          subtext: 'Built seamlessly with NgCraft Studio and Angular 20 Standalone Components.',
          size: 'large'
        }
      },
      {
        id: 'el-alert-1',
        type: 'alert',
        label: 'Status Alert',
        props: {
          text: 'System operating at peak efficiency with zero latency.',
          variant: 'indigo'
        }
      },
      {
        id: 'el-btn-1',
        type: 'button',
        label: 'Action Button',
        props: {
          text: 'Get Started Now',
          variant: 'primary',
          rounded: 'xl',
          size: 'md'
        }
      }
    ];
  }

  saveCanvas(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.elements()));
    } catch {}
  }

  createDefaultElement(type: CanvasElementType, customId?: string): CanvasElement {
    const newId = customId || `el-${type}-${Date.now().toString(36)}`;
    switch (type) {
      case 'button':
        return {
          id: newId,
          type: 'button',
          label: 'Primary Button',
          props: { text: 'New Button', variant: 'primary', rounded: 'xl', size: 'md' }
        };
      case 'card':
        return {
          id: newId,
          type: 'card',
          label: 'Metric Card',
          props: { text: 'Active Subscribers', subtext: '9,420 users', color: 'indigo' }
        };
      case 'input':
        return {
          id: newId,
          type: 'input',
          label: 'Input Field',
          props: { placeholder: 'Enter your email address...', rounded: 'xl' }
        };
      case 'alert':
        return {
          id: newId,
          type: 'alert',
          label: 'Alert Banner',
          props: { text: 'Heads up! New features deployed.', variant: 'indigo' }
        };
      case 'badge':
        return {
          id: newId,
          type: 'badge',
          label: 'Status Badge',
          props: { text: 'Live Production', status: 'emerald' }
        };
      case 'avatar':
        return {
          id: newId,
          type: 'avatar',
          label: 'User Avatar Chip',
          props: { text: 'Sarah Connor', subtext: 'Engineering Lead' }
        };
      case 'heading':
        return {
          id: newId,
          type: 'heading',
          label: 'Header Block',
          props: { text: 'Dynamic Section Title', subtext: 'Customize this descriptive subtitle text.', size: 'large' }
        };
      case 'navbar':
        return {
          id: newId,
          type: 'navbar',
          label: 'Navigation Bar',
          props: { text: 'BrandApp' }
        };
      case 'table':
        return {
          id: newId,
          type: 'table',
          label: 'Data Table',
          props: { text: 'Recent Transactions' }
        };
      default:
        return {
          id: newId,
          type: 'button',
          label: 'Component',
          props: { text: 'Element' }
        };
    }
  }

  addElement(type: CanvasElementType): void {
    this.addElementAt(type);
  }

  addElementAt(type: CanvasElementType, index?: number): void {
    const newElement = this.createDefaultElement(type);
    this.elements.update(list => {
      const copy = [...list];
      if (index !== undefined && index >= 0 && index <= copy.length) {
        copy.splice(index, 0, newElement);
      } else {
        copy.push(newElement);
      }
      return copy;
    });
    this.selectedElementId.set(newElement.id);
    this.saveCanvas();
  }

  reorderElements(fromIndex: number, toIndex: number): void {
    this.elements.update(list => {
      if (fromIndex === toIndex || fromIndex < 0 || fromIndex >= list.length || toIndex < 0 || toIndex >= list.length) {
        return list;
      }
      const copy = [...list];
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, moved);
      return copy;
    });
    this.saveCanvas();
  }

  removeElement(id: string): void {
    this.elements.update(list => list.filter(el => el.id !== id));
    if (this.selectedElementId() === id) {
      this.selectedElementId.set(null);
    }
    this.saveCanvas();
  }

  moveElement(index: number, direction: 'up' | 'down'): void {
    this.elements.update(list => {
      const copy = [...list];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= copy.length) return copy;
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
    this.saveCanvas();
  }

  updateElementProps(id: string, newProps: Partial<CanvasElement['props']>): void {
    this.elements.update(list =>
      list.map(el => {
        if (el.id === id) {
          return { ...el, props: { ...el.props, ...newProps } };
        }
        return el;
      })
    );
    this.saveCanvas();
  }

  clearCanvas(): void {
    this.elements.set([]);
    this.selectedElementId.set(null);
    this.saveCanvas();
  }

  generateAngularCode = computed(() => {
    const els = this.elements();
    let templateParts: string[] = [];

    els.forEach(el => {
      switch (el.type) {
        case 'heading':
          templateParts.push(`  <!-- Heading Block -->
  <div class="mb-6">
    <h2 class="text-2xl md:text-3xl font-extrabold text-white tracking-tight">${el.props.text || 'Heading'}</h2>
    <p class="text-sm text-slate-400 mt-1">${el.props.subtext || ''}</p>
  </div>`);
          break;

        case 'button':
          const roundedClass = el.props.rounded === 'full' ? 'rounded-full' : el.props.rounded === 'md' ? 'rounded-md' : 'rounded-xl';
          const variantClass = el.props.variant === 'secondary'
            ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30';
          templateParts.push(`  <!-- Button -->
  <button class="inline-flex items-center justify-center gap-2 px-5 py-2.5 ${roundedClass} font-semibold ${variantClass} transition-all">
    <span>${el.props.text || 'Button'}</span>
  </button>`);
          break;

        case 'alert':
          templateParts.push(`  <!-- Alert Banner -->
  <div class="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 flex items-center justify-between">
    <div class="text-xs font-medium">${el.props.text || 'Alert message'}</div>
  </div>`);
          break;

        case 'card':
          templateParts.push(`  <!-- Metric Card -->
  <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
    <span class="text-xs font-semibold uppercase text-slate-400">${el.props.text || 'Metric'}</span>
    <div class="text-3xl font-extrabold text-white mt-2">${el.props.subtext || '10,000'}</div>
  </div>`);
          break;

        case 'input':
          templateParts.push(`  <!-- Input -->
  <input 
    type="text" 
    placeholder="${el.props.placeholder || 'Enter text...'}" 
    class="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
  />`);
          break;

        case 'badge':
          templateParts.push(`  <!-- Status Badge -->
  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> ${el.props.text || 'Active'}
  </span>`);
          break;

        case 'avatar':
          templateParts.push(`  <!-- User Avatar Chip -->
  <div class="inline-flex items-center gap-3 p-2 pr-4 rounded-full bg-slate-900 border border-slate-800">
    <div class="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
      ${(el.props.text || 'U').charAt(0)}
    </div>
    <div class="text-xs font-medium text-slate-200">${el.props.text || 'User'}</div>
  </div>`);
          break;

        case 'navbar':
          templateParts.push(`  <!-- Navbar -->
  <header class="w-full py-4 px-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
    <div class="font-bold text-lg text-white">${el.props.text || 'Brand'}</div>
    <nav class="flex items-center gap-4 text-xs font-medium text-slate-300">
      <a href="#" class="hover:text-white">Features</a>
      <a href="#" class="hover:text-white">Pricing</a>
      <a href="#" class="hover:text-white">Docs</a>
    </nav>
  </header>`);
          break;

        case 'table':
          templateParts.push(`  <!-- Data Table -->
  <div class="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
    <h3 class="text-sm font-bold text-white mb-3">${el.props.text || 'Transactions'}</h3>
    <div class="text-xs text-slate-400">Sample table content rendered here...</div>
  </div>`);
          break;
      }
    });

    const fullTemplate = `<div class="max-w-4xl mx-auto space-y-6 p-6">\n${templateParts.join('\n\n')}\n</div>`;

    const fullTs = `import { Component } from '@angular/core';

@Component({
  selector: 'app-custom-layout',
  standalone: true,
  template: \`
${fullTemplate}
  \`
})
export class CustomLayoutComponent {
  // Built with NgCraft Studio Visual Builder
}`;

    return {
      template: fullTemplate,
      typescript: fullTs
    };
  });
}
