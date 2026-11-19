import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { VisualBuilderService } from '../../core/services/visual-builder.service';
import { NotificationService } from '../../core/services/notification.service';
import { CanvasElementType } from '../../core/models/models';

@Component({
  selector: 'app-visual-builder',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Builder Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Visual Component Builder</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Interactive
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Assemble Angular layouts visually, configure component properties, and export pure Tailwind standalone templates.
          </p>
        </div>

        <!-- Action Bar -->
        <div class="flex items-center gap-2.5">
          <button 
            (click)="copyGeneratedHtml()"
            class="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all flex items-center gap-1.5 shadow-md">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" stroke-width="2"/>
              <path stroke-width="2" d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
            </svg>
            <span>Copy HTML</span>
          </button>

          <button 
            (click)="copyGeneratedTs()"
            class="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-300 bg-indigo-950/60 border border-indigo-500/30 hover:bg-indigo-900/60 transition-all flex items-center gap-1.5 shadow-md">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" stroke-width="2"/>
              <path stroke-width="2" d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
            </svg>
            <span>Copy Angular TS</span>
          </button>

          <button 
            (click)="builderService.clearCanvas()"
            class="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-900 border border-slate-800 transition-colors"
            title="Clear entire canvas">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Main Studio 3-Column Layout: Component Tray | Canvas | Inspector -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Left: Components Palette Tray (3 Cols) -->
        <div class="lg:col-span-3 p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Available Blocks</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Drag or Click</span>
          </div>
          <p class="text-[11px] text-slate-500">Drag any block into the canvas or click to append:</p>

          <div class="grid grid-cols-1 gap-2">
            @for (item of availableBlocks; track item.type) {
              <div 
                draggable="true"
                (dragstart)="onDragStartFromTray($event, item.type)"
                (dragend)="onDragEnd()"
                (click)="builderService.addElement(item.type)"
                title="Drag onto canvas or click to add"
                class="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-indigo-950/40 border border-slate-800/80 hover:border-indigo-500/40 text-left transition-all group cursor-grab active:cursor-grabbing select-none shadow-sm hover:shadow">
                <div class="flex items-center gap-2.5">
                  <div class="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform">
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" [innerHTML]="sanitize(item.svgPath)"></svg>
                  </div>
                  <div>
                    <div class="text-xs font-semibold text-slate-200 group-hover:text-white">{{ item.name }}</div>
                    <div class="text-[10px] text-slate-500">{{ item.desc }}</div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 text-slate-500 group-hover:text-indigo-400">
                  <svg class="w-3.5 h-3.5 opacity-40 group-hover:opacity-100" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-12a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"/>
                  </svg>
                  <span class="text-sm font-bold">+</span>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Center: Interactive Live Canvas (6 Cols) -->
        <div class="lg:col-span-6 space-y-4">
          <div class="flex items-center justify-between px-2">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Workspace Canvas</span>
            <span class="text-[11px] text-slate-500">{{ builderService.elements().length }} elements active</span>
          </div>

          <div 
            (dragover)="onCanvasDragOver($event)"
            (dragleave)="onCanvasDragLeave($event)"
            (drop)="onCanvasDrop($event)"
            class="min-h-[500px] p-6 rounded-3xl border-2 border-dashed transition-all space-y-4"
            [ngClass]="isDragOverCanvas() ? 'bg-indigo-950/20 border-indigo-500 ring-4 ring-indigo-500/20' : 'bg-slate-950 border-slate-800'">
            
            @if (builderService.elements().length === 0) {
              <div class="py-24 text-center select-none pointer-events-none">
                <div class="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto mb-3">
                  <svg class="w-6 h-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                  </svg>
                </div>
                <div class="text-sm font-bold text-slate-300">Drag & Drop components here</div>
                <p class="text-xs text-slate-500 mt-1">Drag any block from the left tray, or click it to insert.</p>
              </div>
            } @else {
              @for (el of builderService.elements(); track el.id; let idx = $index) {
                <div 
                  draggable="true"
                  (dragstart)="onDragStartFromCanvas($event, idx)"
                  (dragend)="onDragEnd()"
                  (dragover)="onItemDragOver($event, idx)"
                  (dragleave)="onItemDragLeave(idx)"
                  (drop)="onItemDrop($event, idx)"
                  (click)="builderService.selectedElementId.set(el.id)"
                  class="relative p-4 rounded-2xl border transition-all cursor-pointer group"
                  [ngClass]="{
                    'bg-indigo-950/20 border-indigo-500 ring-2 ring-indigo-500/20': builderService.selectedElementId() === el.id,
                    'border-indigo-400 ring-2 ring-indigo-400/40 bg-indigo-950/30': dragOverIndex() === idx,
                    'bg-slate-900/60 border-slate-800 hover:border-slate-700': builderService.selectedElementId() !== el.id && dragOverIndex() !== idx,
                    'opacity-40': draggedCanvasIndex() === idx
                  }">
                  
                  <!-- Canvas Reordering & Delete Controls -->
                  <div class="absolute top-2.5 left-2.5 flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing text-slate-400 hover:text-white" title="Drag to reorder component">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-12a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"/>
                    </svg>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-indigo-400/80">{{ el.type }}</span>
                  </div>

                  <div class="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 rounded-lg p-1 border border-slate-700 z-10">
                    <button 
                      (click)="builderService.moveElement(idx, 'up'); $event.stopPropagation()"
                      [disabled]="idx === 0"
                      title="Move Up"
                      class="p-1 text-slate-400 hover:text-white disabled:opacity-30">
                      ↑
                    </button>
                    <button 
                      (click)="builderService.moveElement(idx, 'down'); $event.stopPropagation()"
                      [disabled]="idx === builderService.elements().length - 1"
                      title="Move Down"
                      class="p-1 text-slate-400 hover:text-white disabled:opacity-30">
                      ↓
                    </button>
                    <button 
                      (click)="builderService.removeElement(el.id); $event.stopPropagation()"
                      title="Delete Component"
                      class="p-1 text-rose-400 hover:text-rose-300">
                      ✕
                    </button>
                  </div>

                  <div class="pt-5">

                  <!-- Dynamic Element Previews -->
                  @switch (el.type) {
                    @case ('heading') {
                      <div>
                        <h3 class="text-xl font-extrabold text-white">{{ el.props.text || 'Heading Title' }}</h3>
                        <p class="text-xs text-slate-400 mt-1">{{ el.props.subtext || 'Subtitle description' }}</p>
                      </div>
                    }
                    @case ('button') {
                      <button 
                        class="inline-flex items-center gap-2 px-5 py-2.5 font-semibold transition-all"
                        [ngClass]="{
                          'rounded-xl': el.props.rounded !== 'full' && el.props.rounded !== 'md',
                          'rounded-full': el.props.rounded === 'full',
                          'rounded-md': el.props.rounded === 'md',
                          'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30': el.props.variant === 'primary',
                          'bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700': el.props.variant === 'secondary'
                        }">
                        <span>{{ el.props.text || 'Button Action' }}</span>
                      </button>
                    }
                    @case ('alert') {
                      <div class="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-xs flex items-center justify-between">
                        <span>{{ el.props.text || 'Notification banner' }}</span>
                        <span class="text-xs">✕</span>
                      </div>
                    }
                    @case ('card') {
                      <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg">
                        <div class="text-xs font-semibold text-slate-400 uppercase">{{ el.props.text || 'Active Metric' }}</div>
                        <div class="text-2xl font-black text-white mt-1">{{ el.props.subtext || '12,500' }}</div>
                      </div>
                    }
                    @case ('input') {
                      <input 
                        type="text" 
                        [placeholder]="el.props.placeholder || 'Type here...'" 
                        class="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500" 
                      />
                    }
                    @case ('badge') {
                      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        <span>{{ el.props.text || 'Badge' }}</span>
                      </span>
                    }
                    @case ('avatar') {
                      <div class="inline-flex items-center gap-3 p-1.5 pr-4 rounded-full bg-slate-900 border border-slate-800">
                        <div class="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                          {{ (el.props.text || 'U').charAt(0) }}
                        </div>
                        <div class="text-xs font-medium text-slate-200">{{ el.props.text || 'User Profile' }}</div>
                      </div>
                    }
                    @case ('navbar') {
                      <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                        <span class="font-bold text-white">{{ el.props.text || 'Brand' }}</span>
                        <div class="flex gap-3 text-slate-400">
                          <span>Home</span>
                          <span>About</span>
                          <span>Contact</span>
                        </div>
                      </div>
                    }
                    @case ('table') {
                      <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                        <div class="font-bold text-white mb-2">{{ el.props.text || 'Table Title' }}</div>
                        <div class="p-2 bg-slate-950 rounded text-slate-400 text-[11px]">Table records preview</div>
                      </div>
                    }
                  }
                  </div>

                </div>
              }
            }
          </div>
        </div>

        <!-- Right: Properties Inspector Panel (3 Cols) -->
        <div class="lg:col-span-3 p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-5">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-400">
            Inspector Properties
          </div>

          @if (!builderService.selectedElement()) {
            <div class="p-6 text-center rounded-2xl bg-slate-950/50 border border-slate-800/80">
              <p class="text-xs text-slate-500">Click any component on the canvas to configure its properties here.</p>
            </div>
          } @else {
            <div class="space-y-4 text-xs">
              <div>
                <label class="block font-semibold text-slate-300 mb-1">Text Content</label>
                <input 
                  type="text" 
                  [value]="builderService.selectedElement()?.props?.text || ''"
                  (input)="updateText($event)"
                  class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              @if (builderService.selectedElement()?.type === 'heading' || builderService.selectedElement()?.type === 'card') {
                <div>
                  <label class="block font-semibold text-slate-300 mb-1">Secondary / Subtitle</label>
                  <input 
                    type="text" 
                    [value]="builderService.selectedElement()?.props?.subtext || ''"
                    (input)="updateSubtext($event)"
                    class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              }

              @if (builderService.selectedElement()?.type === 'input') {
                <div>
                  <label class="block font-semibold text-slate-300 mb-1">Placeholder</label>
                  <input 
                    type="text" 
                    [value]="builderService.selectedElement()?.props?.placeholder || ''"
                    (input)="updatePlaceholder($event)"
                    class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              }

              @if (builderService.selectedElement()?.type === 'button') {
                <div>
                  <label class="block font-semibold text-slate-300 mb-1">Button Variant</label>
                  <select 
                    [value]="builderService.selectedElement()?.props?.variant || 'primary'"
                    (change)="updateVariant($event)"
                    class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none">
                    <option value="primary">Primary Gradient</option>
                    <option value="secondary">Secondary Outline</option>
                  </select>
                </div>

                <div>
                  <label class="block font-semibold text-slate-300 mb-1">Border Radius</label>
                  <select 
                    [value]="builderService.selectedElement()?.props?.rounded || 'xl'"
                    (change)="updateRounded($event)"
                    class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none">
                    <option value="md">Rounded Medium</option>
                    <option value="xl">Rounded Large (XL)</option>
                    <option value="full">Pill (Full)</option>
                  </select>
                </div>
              }

              <button 
                (click)="builderService.removeElement(builderService.selectedElement()!.id)"
                class="w-full mt-4 py-2 rounded-xl text-xs font-semibold text-rose-300 bg-rose-950/40 border border-rose-500/30 hover:bg-rose-900/40 transition-colors">
                Delete Component
              </button>
            </div>
          }

        </div>

      </div>

      <!-- Generated Code Output Drawer -->
      <div class="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold text-white flex items-center gap-2">
            <span>Generated Angular Standalone Code</span>
          </h3>
          <span class="text-xs text-slate-500 font-mono">Tailwind Utility Markup</span>
        </div>

        <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-300 max-h-60 overflow-y-auto">
          <pre><code>{{ builderService.generateAngularCode().typescript }}</code></pre>
        </div>
      </div>

    </div>
  `
})
export class VisualBuilderComponent {
  builderService = inject(VisualBuilderService);
  notificationService = inject(NotificationService);
  private sanitizer = inject(DomSanitizer);

  isDragging = signal<boolean>(false);
  draggedSource = signal<'tray' | 'canvas' | null>(null);
  draggedType = signal<CanvasElementType | null>(null);
  draggedCanvasIndex = signal<number | null>(null);
  dragOverIndex = signal<number | null>(null);
  isDragOverCanvas = signal<boolean>(false);

  availableBlocks: { type: CanvasElementType; name: string; desc: string; svgPath: string }[] = [
    {
      type: 'heading',
      name: 'Section Heading',
      desc: 'Title and subtitle group',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/>'
    },
    {
      type: 'button',
      name: 'Action Button',
      desc: 'Customizable button CTA',
      svgPath: '<rect x="3" y="6" width="18" height="12" rx="3" stroke-width="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h8"/>'
    },
    {
      type: 'card',
      name: 'Metric Card',
      desc: 'KPI stat and value',
      svgPath: '<rect x="3" y="4" width="18" height="16" rx="2" stroke-width="2"/><line x1="3" y1="10" x2="21" y2="10" stroke-width="2"/>'
    },
    {
      type: 'input',
      name: 'Input Field',
      desc: 'Text box with placeholder',
      svgPath: '<rect x="2" y="6" width="20" height="12" rx="2" stroke-width="2"/><line x1="7" y1="10" x2="7" y2="14" stroke-width="2"/>'
    },
    {
      type: 'alert',
      name: 'Alert Banner',
      desc: 'Notification banner',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>'
    },
    {
      type: 'badge',
      name: 'Status Badge',
      desc: 'Indicator pill tag',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7" stroke-width="2"/>'
    },
    {
      type: 'avatar',
      name: 'Avatar Chip',
      desc: 'User photo and name',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>'
    },
    {
      type: 'navbar',
      name: 'Navigation Bar',
      desc: 'Top branding bar',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>'
    },
    {
      type: 'table',
      name: 'Data Table',
      desc: 'Tabular content',
      svgPath: '<rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/><line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/><line x1="3" y1="15" x2="21" y2="15" stroke-width="2"/><line x1="12" y1="3" x2="12" y2="21" stroke-width="2"/>'
    }
  ];

  sanitize(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }

  updateText(e: Event): void {
    const el = this.builderService.selectedElement();
    if (el) {
      this.builderService.updateElementProps(el.id, { text: (e.target as HTMLInputElement).value });
    }
  }

  updateSubtext(e: Event): void {
    const el = this.builderService.selectedElement();
    if (el) {
      this.builderService.updateElementProps(el.id, { subtext: (e.target as HTMLInputElement).value });
    }
  }

  updatePlaceholder(e: Event): void {
    const el = this.builderService.selectedElement();
    if (el) {
      this.builderService.updateElementProps(el.id, { placeholder: (e.target as HTMLInputElement).value });
    }
  }

  updateVariant(e: Event): void {
    const el = this.builderService.selectedElement();
    if (el) {
      this.builderService.updateElementProps(el.id, { variant: (e.target as HTMLSelectElement).value });
    }
  }

  updateRounded(e: Event): void {
    const el = this.builderService.selectedElement();
    if (el) {
      this.builderService.updateElementProps(el.id, { rounded: (e.target as HTMLSelectElement).value });
    }
  }

  onDragStartFromTray(event: DragEvent, type: CanvasElementType): void {
    event.stopPropagation();
    this.draggedSource.set('tray');
    this.draggedType.set(type);
    this.isDragging.set(true);
    if (event.dataTransfer) {
      event.dataTransfer.setData('text/plain', type);
      event.dataTransfer.effectAllowed = 'copyMove';
    }
  }

  onDragStartFromCanvas(event: DragEvent, index: number): void {
    event.stopPropagation();
    this.draggedSource.set('canvas');
    this.draggedCanvasIndex.set(index);
    this.isDragging.set(true);
    if (event.dataTransfer) {
      event.dataTransfer.setData('text/plain', index.toString());
      event.dataTransfer.effectAllowed = 'move';
    }
  }

  onDragEnd(): void {
    this.isDragging.set(false);
    this.draggedSource.set(null);
    this.draggedType.set(null);
    this.draggedCanvasIndex.set(null);
    this.dragOverIndex.set(null);
    this.isDragOverCanvas.set(false);
  }

  onCanvasDragOver(event: DragEvent): void {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy';
    }
    this.isDragOverCanvas.set(true);
  }

  onCanvasDragLeave(event: DragEvent): void {
    const related = event.relatedTarget as HTMLElement;
    if (!related || !(event.currentTarget as HTMLElement).contains(related)) {
      this.isDragOverCanvas.set(false);
    }
  }

  onCanvasDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOverCanvas.set(false);

    const source = this.draggedSource();
    if (source === 'tray' && this.draggedType()) {
      this.builderService.addElement(this.draggedType()!);
      this.notificationService.show(`Added ${this.draggedType()} to canvas!`, 'success');
    } else if (source === 'canvas' && this.draggedCanvasIndex() !== null) {
      const from = this.draggedCanvasIndex()!;
      const to = this.builderService.elements().length - 1;
      this.builderService.reorderElements(from, to);
      this.notificationService.show('Reordered component on canvas!', 'info');
    }

    this.onDragEnd();
  }

  onItemDragOver(event: DragEvent, index: number): void {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }
    this.dragOverIndex.set(index);
  }

  onItemDragLeave(index: number): void {
    if (this.dragOverIndex() === index) {
      this.dragOverIndex.set(null);
    }
  }

  onItemDrop(event: DragEvent, index: number): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOverIndex.set(null);
    this.isDragOverCanvas.set(false);

    const source = this.draggedSource();
    if (source === 'tray' && this.draggedType()) {
      this.builderService.addElementAt(this.draggedType()!, index);
      this.notificationService.show(`Inserted ${this.draggedType()} at position ${index + 1}!`, 'success');
    } else if (source === 'canvas' && this.draggedCanvasIndex() !== null) {
      const from = this.draggedCanvasIndex()!;
      this.builderService.reorderElements(from, index);
      this.notificationService.show('Component reordered successfully!', 'info');
    }

    this.onDragEnd();
  }

  copyGeneratedHtml(): void {
    const html = this.builderService.generateAngularCode().template;
    this.notificationService.copyToClipboard(html, 'Generated HTML copied to clipboard!');
  }

  copyGeneratedTs(): void {
    const ts = this.builderService.generateAngularCode().typescript;
    this.notificationService.copyToClipboard(ts, 'Angular Standalone Component TS copied!');
  }
}
