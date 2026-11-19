import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { IconRegistryService } from '../../core/services/icon-registry.service';
import { NotificationService } from '../../core/services/notification.service';
import { IconItem } from '../../core/models/models';

@Component({
  selector: 'app-icons-studio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Icons Studio Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Icons Studio</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold theme-accent-badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {{ iconService.icons().length }} Icons
            </span>
          </h1>
          <p class="text-xs text-slate-400 mt-1">
            Standardized vector icon library with downloadable SVG code. Fully customizable sizes, colors, backgrounds, and typography.
          </p>
        </div>
      </div>

      <!-- Interactive Customizer Panel -->
      <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
        
        <!-- Customizer Header & Reset -->
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg theme-accent-badge bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
              </svg>
            </div>
            <div>
              <h2 class="text-sm font-bold text-white tracking-tight">Live Icon & Typography Customizer</h2>
              <p class="text-[11px] text-slate-400">Manually adjust or generate sizes, strokes, colors, and background preview</p>
            </div>
          </div>

          <button 
            (click)="resetCustomizer()"
            title="Reset to default settings"
            class="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
            <span>Reset</span>
          </button>
        </div>

        <!-- 4 Customizer Modules Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

          <!-- 1. Icon Size Control (Presets + Manual Input + Stepper + Slider + Max Limit Display) -->
          <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Icon Size</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-900 border border-slate-800 text-slate-400">
                  Max: <strong class="text-indigo-400 font-mono">{{ maxIconSize }}px</strong>
                </span>
              </div>
              <div class="flex items-center gap-1">
                <span class="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {{ selectedSize() }}px
                </span>
                @if (selectedSize() >= maxIconSize) {
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    MAX
                  </span>
                }
              </div>
            </div>

            <!-- Manual Stepper + Number Input + Max Button -->
            <div class="flex items-center gap-2">
              <button 
                (click)="decreaseSize()"
                [disabled]="selectedSize() <= minIconSize"
                [ngClass]="selectedSize() <= minIconSize ? 'opacity-40 cursor-not-allowed' : 'hover:border-slate-700 text-slate-300 hover:text-white'"
                title="Decrease size by 2px (Min: {{ minIconSize }}px)"
                class="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm transition-all flex-shrink-0">
                -
              </button>
              <div class="relative w-full">
                <input 
                  type="number" 
                  [min]="minIconSize" 
                  [max]="maxIconSize" 
                  [value]="selectedSize()" 
                  (input)="onManualSizeInput($event)"
                  title="Enter size between {{ minIconSize }}px and {{ maxIconSize }}px"
                  class="w-full h-8 px-2 pr-7 bg-slate-900 border border-slate-800 rounded-lg text-center font-mono text-xs text-white focus:outline-none focus:border-indigo-500"
                />
                <span class="absolute right-2 top-2 text-[10px] text-slate-500 pointer-events-none font-mono">px</span>
              </div>
              <button 
                (click)="increaseSize()"
                [disabled]="selectedSize() >= maxIconSize"
                [ngClass]="selectedSize() >= maxIconSize ? 'opacity-40 cursor-not-allowed' : 'hover:border-slate-700 text-slate-300 hover:text-white'"
                title="Increase size by 2px (Max: {{ maxIconSize }}px)"
                class="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm transition-all flex-shrink-0">
                +
              </button>
              <button
                (click)="setMaxSize()"
                title="Jump to Maximum Size ({{ maxIconSize }}px)"
                class="px-2 h-8 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap flex-shrink-0"
                [ngClass]="selectedSize() === maxIconSize ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-md' : 'bg-slate-900 text-indigo-400 hover:text-white border-slate-800 hover:border-indigo-500/50'">
                Max
              </button>
            </div>

            <!-- Smooth Slider with Min & Max Labels -->
            <div class="space-y-1 pt-1">
              <input 
                type="range" 
                [min]="minIconSize" 
                [max]="maxIconSize" 
                [value]="selectedSize()" 
                (input)="onManualSizeInput($event)"
                class="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div class="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Min: {{ minIconSize }}px</span>
                <span class="text-slate-400 font-semibold">Max Limit: <strong class="text-indigo-400">{{ maxIconSize }}px</strong></span>
              </div>
            </div>

            <!-- Basic Size Presets + Max Option -->
            <div class="flex items-center gap-1 flex-wrap pt-1">
              @for (sz of sizeOptions; track sz) {
                <button 
                  (click)="setSize(sz)"
                  [ngClass]="selectedSize() === sz ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'"
                  class="px-2 py-1 rounded-md text-[11px] transition-all">
                  {{ sz }}
                </button>
              }
              <button 
                (click)="setMaxSize()"
                [ngClass]="selectedSize() === maxIconSize ? 'bg-amber-600 text-white font-bold shadow-md shadow-amber-600/30' : 'bg-slate-900 text-amber-400 hover:text-amber-300 border border-amber-500/30'"
                class="px-2 py-1 rounded-md text-[11px] font-bold transition-all">
                Max ({{ maxIconSize }})
              </button>
            </div>
          </div>

          <!-- 2. Icon Stroke Color Control (Presets + Custom Picker + Hex Input + Random Generate) -->
          <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Icon Color</span>
              <div class="flex items-center gap-1.5">
                <span class="w-3 h-3 rounded-full border border-slate-700" [style.backgroundColor]="iconColor()"></span>
                <span class="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 uppercase">
                  {{ iconColor() }}
                </span>
              </div>
            </div>

            <!-- Color Picker & Hex Input + Random Generate Button -->
            <div class="flex items-center gap-2">
              <div class="relative flex-shrink-0">
                <input 
                  type="color" 
                  [value]="iconColor()" 
                  (input)="onCustomColorChange($event)"
                  title="Pick custom color"
                  class="w-8 h-8 rounded-lg cursor-pointer bg-slate-900 border border-slate-800 p-0.5"
                />
              </div>
              <input 
                type="text" 
                [value]="iconColor()" 
                (input)="onHexInputChange($event)"
                placeholder="#ffffff"
                class="w-full h-8 px-2 bg-slate-900 border border-slate-800 rounded-lg font-mono text-xs text-white uppercase focus:outline-none focus:border-purple-500"
              />
              <button 
                (click)="generateRandomColor()"
                title="Generate vibrant random color"
                class="px-2.5 h-8 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 hover:text-white text-xs font-semibold flex items-center gap-1 flex-shrink-0 transition-all">
                <span>🎲</span>
                <span class="hidden sm:inline">Gen</span>
              </button>
            </div>

            <!-- Basic Color Presets -->
            <div class="flex items-center gap-1.5 flex-wrap pt-1">
              @for (col of colorPresets; track col.name) {
                <button 
                  (click)="setColor(col.hex)"
                  [title]="col.name + ' (' + col.hex + ')'"
                  [style.backgroundColor]="col.hex"
                  [ngClass]="iconColor() === col.hex ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-110' : 'opacity-80 hover:opacity-100'"
                  class="w-6 h-6 rounded-full border border-slate-800 transition-all flex items-center justify-center">
                </button>
              }
            </div>
          </div>

          <!-- 3. Preview Background Color Control ("some back colour" + custom picker + generator) -->
          <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Card Background</span>
              <div class="flex items-center gap-1.5">
                <span class="w-3 h-3 rounded-full border border-slate-700" [style.backgroundColor]="cardBgColor()"></span>
                <span class="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                  {{ cardBgColor() }}
                </span>
              </div>
            </div>

            <!-- Background Picker & Hex Input + Random Generate Button -->
            <div class="flex items-center gap-2">
              <div class="relative flex-shrink-0">
                <input 
                  type="color" 
                  [value]="cardBgColor()" 
                  (input)="onCustomBgChange($event)"
                  title="Pick custom background color"
                  class="w-8 h-8 rounded-lg cursor-pointer bg-slate-900 border border-slate-800 p-0.5"
                />
              </div>
              <input 
                type="text" 
                [value]="cardBgColor()" 
                (input)="onBgHexInputChange($event)"
                placeholder="#0f172a"
                class="w-full h-8 px-2 bg-slate-900 border border-slate-800 rounded-lg font-mono text-xs text-white uppercase focus:outline-none focus:border-emerald-500"
              />
              <button 
                (click)="generateRandomBgColor()"
                title="Generate random background color"
                class="px-2.5 h-8 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 hover:text-white text-xs font-semibold flex items-center gap-1 flex-shrink-0 transition-all">
                <span>🎨</span>
                <span class="hidden sm:inline">Gen</span>
              </button>
            </div>

            <!-- Basic Background Swatches -->
            <div class="flex items-center gap-1.5 flex-wrap pt-1">
              @for (bg of bgPresets; track bg.name) {
                <button 
                  (click)="setBgColor(bg.hex)"
                  [title]="bg.name + ' (' + bg.hex + ')'"
                  [style.backgroundColor]="bg.hex"
                  [ngClass]="cardBgColor() === bg.hex ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-950 scale-110' : 'opacity-80 hover:opacity-100'"
                  class="w-6 h-6 rounded-md border border-slate-700 transition-all">
                </button>
              }
            </div>
          </div>

          <!-- 4. Font Size / Typography Control (Presets + Manual Input + Stepper + Slider + Max Limit Display) -->
          <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Font Size</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-900 border border-slate-800 text-slate-400">
                  Max: <strong class="text-amber-400 font-mono">{{ maxFontSize }}px</strong>
                </span>
              </div>
              <div class="flex items-center gap-1">
                <span class="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {{ selectedFontSize() }}px
                </span>
                @if (selectedFontSize() >= maxFontSize) {
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    MAX
                  </span>
                }
              </div>
            </div>

            <!-- Manual Stepper + Number Input + Random Generator -->
            <div class="flex items-center gap-2">
              <button 
                (click)="decreaseFontSize()"
                [disabled]="selectedFontSize() <= minFontSize"
                [ngClass]="selectedFontSize() <= minFontSize ? 'opacity-40 cursor-not-allowed' : 'hover:border-slate-700 text-slate-300 hover:text-white'"
                title="Decrease font size by 1px (Min: {{ minFontSize }}px)"
                class="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm transition-all flex-shrink-0">
                -
              </button>
              <div class="relative w-full">
                <input 
                  type="number" 
                  [min]="minFontSize" 
                  [max]="maxFontSize" 
                  [value]="selectedFontSize()" 
                  (input)="onManualFontSizeInput($event)"
                  title="Enter font size between {{ minFontSize }}px and {{ maxFontSize }}px"
                  class="w-full h-8 px-2 pr-7 bg-slate-900 border border-slate-800 rounded-lg text-center font-mono text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <span class="absolute right-2 top-2 text-[10px] text-slate-500 pointer-events-none font-mono">px</span>
              </div>
              <button 
                (click)="increaseFontSize()"
                [disabled]="selectedFontSize() >= maxFontSize"
                [ngClass]="selectedFontSize() >= maxFontSize ? 'opacity-40 cursor-not-allowed' : 'hover:border-slate-700 text-slate-300 hover:text-white'"
                title="Increase font size by 1px (Max: {{ maxFontSize }}px)"
                class="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm transition-all flex-shrink-0">
                +
              </button>
              <button 
                (click)="generateRandomFontSize()"
                title="Generate random font size"
                class="px-2.5 h-8 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/30 text-amber-300 hover:text-white text-xs font-semibold flex items-center gap-1 flex-shrink-0 transition-all">
                <span>Aa</span>
              </button>
            </div>

            <!-- Smooth Slider with Min & Max Labels -->
            <div class="space-y-1 pt-1">
              <input 
                type="range" 
                [min]="minFontSize" 
                [max]="maxFontSize" 
                [value]="selectedFontSize()" 
                (input)="onManualFontSizeInput($event)"
                class="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div class="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Min: {{ minFontSize }}px</span>
                <span class="text-slate-400 font-semibold">Max Limit: <strong class="text-amber-400">{{ maxFontSize }}px</strong></span>
              </div>
            </div>

            <!-- Basic Font Size Presets + Max Option -->
            <div class="flex items-center gap-1 flex-wrap pt-1">
              @for (fs of fontSizeOptions; track fs) {
                <button 
                  (click)="setFontSize(fs)"
                  [ngClass]="selectedFontSize() === fs ? 'bg-amber-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'"
                  class="px-2 py-1 rounded-md text-[11px] transition-all">
                  {{ fs }}px
                </button>
              }
              <button 
                (click)="setMaxFontSize()"
                [ngClass]="selectedFontSize() === maxFontSize ? 'bg-amber-600 text-white font-bold shadow-md shadow-amber-600/30' : 'bg-slate-900 text-amber-400 hover:text-amber-300 border border-amber-500/30'"
                class="px-2 py-1 rounded-md text-[11px] font-bold transition-all">
                Max ({{ maxFontSize }})
              </button>
            </div>
          </div>

        </div>

      </div>

      <!-- Filters & Search -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        <!-- Category Buttons -->
        <div class="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          @for (cat of iconService.categories(); track cat) {
            <button 
              (click)="setCategory(cat)"
              class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all"
              [ngClass]="selectedCategory() === cat ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'">
              {{ cat }}
            </button>
          }
        </div>

        <!-- Search input -->
        <div class="relative w-full sm:w-64">
          <input 
            type="text" 
            [value]="searchQuery()" 
            (input)="onSearchInput($event)"
            placeholder="Search 1,800+ icons..." 
            class="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          />
          <svg class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>

      </div>

      <!-- Icons Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        @for (icon of displayedIcons(); track icon.id) {
          <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all flex flex-col items-center justify-between group shadow-lg">
            
            <!-- Category Chip & Download -->
            <div class="w-full flex justify-between items-center text-[10px] text-slate-500 mb-2">
              <span class="truncate pr-1">{{ icon.category }}</span>
              <button 
                (click)="downloadSvg(icon)"
                title="Download SVG file"
                class="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-white transition-opacity">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
              </button>
            </div>

            <!-- Icon Preview Area (Live Background, Live Stroke Color, Live Size, Dynamic Height) -->
            <div 
              [style.backgroundColor]="cardBgColor()"
              [style.minHeight.px]="previewBoxHeight()"
              class="my-2.5 flex items-center justify-center w-full rounded-xl transition-all border border-slate-800/60 p-2 overflow-hidden shadow-inner">
              <svg 
                [style.color]="iconColor()"
                [style.width.px]="selectedSize()"
                [style.height.px]="selectedSize()"
                class="transition-all duration-200"
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                stroke-width="2" 
                stroke-linecap="round" 
                stroke-linejoin="round"
                [innerHTML]="sanitize(icon.svgPath)">
              </svg>
            </div>

            <!-- Icon Name (Live Font Size Scaling) -->
            <div 
              [style.fontSize.px]="selectedFontSize()"
              class="font-semibold text-white group-hover:text-indigo-400 transition-colors text-center truncate w-full my-2">
              {{ icon.name }}
            </div>

            <!-- Quick Action Buttons -->
            <div class="w-full grid grid-cols-3 gap-1 pt-2 border-t border-slate-800/80">
              <button 
                (click)="copySvg(icon)"
                class="px-1.5 py-1 text-[10px] font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-center truncate"
                title="Copy pure SVG markup">
                SVG
              </button>
              <button 
                (click)="copyAngularTag(icon)"
                class="px-1.5 py-1 text-[10px] font-medium text-indigo-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/30 rounded-lg transition-colors text-center truncate"
                title="Copy Angular snippet">
                Angular
              </button>
              <button 
                (click)="copyCssSnippet(icon)"
                class="px-1.5 py-1 text-[10px] font-medium text-amber-300 hover:text-white bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/30 rounded-lg transition-colors text-center truncate"
                title="Copy CSS typography rule">
                CSS
              </button>
            </div>

          </div>
        }
      </div>

      <!-- Load More / Progressive Display Controls -->
      @if (filteredIcons().length > displayLimit()) {
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
          <div class="text-xs text-slate-400">
            Showing <span class="font-bold text-white">{{ displayedIcons().length }}</span> of <span class="font-bold text-white">{{ filteredIcons().length }}</span> icons
          </div>
          <div class="flex items-center gap-2">
            <button 
              (click)="loadMore()"
              class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2">
              <span>Load More ({{ remainingCount() }} more)</span>
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <button 
              (click)="loadAll()"
              class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium text-xs transition-all border border-slate-700">
              Load All ({{ filteredIcons().length }})
            </button>
          </div>
        </div>
      }

      @if (filteredIcons().length === 0) {
        <div class="p-12 text-center rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
          <div class="text-slate-400 text-sm">No icons found matching "{{ searchQuery() }}"</div>
          <button (click)="resetSearch()" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300">
            Clear Search
          </button>
        </div>
      }

      <!-- Usage Example Guide Box -->
      <div class="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h3 class="text-sm font-bold text-white flex items-center justify-between flex-wrap gap-2">
          <span>How to use icons in your Angular components</span>
          <span class="text-xs font-mono theme-accent-text text-indigo-400">
            Live Settings: {{ selectedSize() }}px icon • {{ selectedFontSize() }}px font • {{ iconColor() }}
          </span>
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-indigo-300">
            <div class="text-[11px] text-slate-500 font-sans mb-2 font-semibold">Option A: Pure SVG Template Snippet</div>
            <pre><code>&lt;svg style="width: {{ selectedSize() }}px; height: {{ selectedSize() }}px; color: {{ iconColor() }};" fill="none" viewBox="0 0 24 24" stroke="currentColor"&gt;
  &lt;!-- Copied SVG inner paths --&gt;
&lt;/svg&gt;</code></pre>
          </div>
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-indigo-300">
            <div class="text-[11px] text-slate-500 font-sans mb-2 font-semibold">Option B: CSS & Typography Rule</div>
            <pre><code>.icon-container &#123;
  width: {{ selectedSize() }}px;
  height: {{ selectedSize() }}px;
  color: {{ iconColor() }};
  font-size: {{ selectedFontSize() }}px;
&#125;</code></pre>
          </div>
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300">
            <div class="text-[11px] text-slate-500 font-sans mb-2 font-semibold">Option C: Download SVG Asset</div>
            <pre><code>&lt;!-- Saved asset --&gt;
&lt;img src="assets/icons/name.svg" 
     style="width: {{ selectedSize() }}px; height: {{ selectedSize() }}px;" 
     alt="Icon" /&gt;</code></pre>
          </div>
        </div>
      </div>

    </div>
  `
})
export class IconsStudioComponent implements OnInit {
  iconService = inject(IconRegistryService);
  notificationService = inject(NotificationService);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);

  selectedCategory = signal<string>('All');
  searchQuery = signal<string>('');

  // 1. Icon Size (Presets + Manual Input + Stepper + Slider + Max Limit Display)
  readonly minIconSize = 12;
  readonly maxIconSize = 128;
  sizeOptions = [16, 20, 24, 32, 40, 48, 64];
  selectedSize = signal<number>(24);

  // 2. Icon Color (Presets + Custom Picker + Hex Input + Random Generator)
  iconColor = signal<string>('#ffffff');
  colorPresets = [
    { name: 'White', hex: '#ffffff' },
    { name: 'Slate', hex: '#94a3b8' },
    { name: 'Indigo', hex: '#818cf8' },
    { name: 'Purple', hex: '#c084fc' },
    { name: 'Emerald', hex: '#34d399' },
    { name: 'Rose', hex: '#fb7185' },
    { name: 'Amber', hex: '#fbbf24' },
    { name: 'Cyan', hex: '#22d3ee' }
  ];

  // 3. Card Background Color ("some back colour" presets + custom picker + generator)
  cardBgColor = signal<string>('#0f172a');
  bgPresets = [
    { name: 'Slate Dark', hex: '#0f172a' },
    { name: 'Midnight', hex: '#020617' },
    { name: 'Pure Black', hex: '#000000' },
    { name: 'Charcoal', hex: '#1e293b' },
    { name: 'Clean Light', hex: '#f8fafc' }
  ];

  // 4. Font Size / Typography (Presets + Manual Input + Stepper + Slider + Random Generator)
  readonly minFontSize = 8;
  readonly maxFontSize = 32;
  fontSizeOptions = [10, 12, 14, 16, 18, 20];
  selectedFontSize = signal<number>(12);

  previewBoxHeight = computed(() => Math.max(80, this.selectedSize() + 24));

  pageSize = 72;
  displayLimit = signal<number>(72);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery.set(params['q']);
      }
    });
  }

  // Size methods
  setSize(sz: number): void {
    this.selectedSize.set(Math.max(this.minIconSize, Math.min(this.maxIconSize, sz)));
  }

  setMaxSize(): void {
    this.setSize(this.maxIconSize);
    this.notificationService.show(`Icon size set to maximum limit: ${this.maxIconSize}px`, 'info');
  }

  increaseSize(step = 2): void {
    if (this.selectedSize() < this.maxIconSize) {
      this.setSize(this.selectedSize() + step);
    }
  }

  decreaseSize(step = 2): void {
    if (this.selectedSize() > this.minIconSize) {
      this.setSize(this.selectedSize() - step);
    }
  }

  onManualSizeInput(e: Event): void {
    const val = parseInt((e.target as HTMLInputElement).value, 10);
    if (!isNaN(val)) {
      this.setSize(val);
    }
  }

  // Color methods
  setColor(hex: string): void {
    this.iconColor.set(hex);
  }

  onCustomColorChange(e: Event): void {
    this.setColor((e.target as HTMLInputElement).value);
  }

  onHexInputChange(e: Event): void {
    let val = (e.target as HTMLInputElement).value.trim();
    if (!val.startsWith('#') && val.length > 0) val = '#' + val;
    if (/^#[0-9A-Fa-f]{3,8}$/.test(val)) {
      this.setColor(val);
    }
  }

  generateRandomColor(): void {
    const hue = Math.floor(Math.random() * 360);
    const hex = this.hslToHex(hue, 85, 65);
    this.setColor(hex);
    this.notificationService.show(`Generated vibrant color: ${hex}`, 'success');
  }

  // Background color methods
  setBgColor(hex: string): void {
    this.cardBgColor.set(hex);
  }

  onCustomBgChange(e: Event): void {
    this.setBgColor((e.target as HTMLInputElement).value);
  }

  onBgHexInputChange(e: Event): void {
    let val = (e.target as HTMLInputElement).value.trim();
    if (!val.startsWith('#') && val.length > 0) val = '#' + val;
    if (/^#[0-9A-Fa-f]{3,8}$/.test(val)) {
      this.setBgColor(val);
    }
  }

  generateRandomBgColor(): void {
    const bgList = ['#020617', '#0f172a', '#1e1b4b', '#1e293b', '#0c4a6e', '#064e3b', '#3b0764', '#4c0519', '#18181b', '#000000', '#f8fafc', '#f1f5f9'];
    const chosen = bgList[Math.floor(Math.random() * bgList.length)];
    this.setBgColor(chosen);
    this.notificationService.show(`Generated background: ${chosen}`, 'info');
  }

  // Font size methods
  setFontSize(fs: number): void {
    this.selectedFontSize.set(Math.max(this.minFontSize, Math.min(this.maxFontSize, fs)));
  }

  setMaxFontSize(): void {
    this.setFontSize(this.maxFontSize);
    this.notificationService.show(`Font size set to maximum limit: ${this.maxFontSize}px`, 'info');
  }

  increaseFontSize(step = 1): void {
    if (this.selectedFontSize() < this.maxFontSize) {
      this.setFontSize(this.selectedFontSize() + step);
    }
  }

  decreaseFontSize(step = 1): void {
    if (this.selectedFontSize() > this.minFontSize) {
      this.setFontSize(this.selectedFontSize() - step);
    }
  }

  onManualFontSizeInput(e: Event): void {
    const val = parseInt((e.target as HTMLInputElement).value, 10);
    if (!isNaN(val)) {
      this.setFontSize(val);
    }
  }

  generateRandomFontSize(): void {
    const randomSize = Math.floor(Math.random() * 11) + 10; // 10px to 20px
    this.setFontSize(randomSize);
    this.notificationService.show(`Generated font size: ${randomSize}px`, 'info');
  }

  resetCustomizer(): void {
    this.selectedSize.set(24);
    this.selectedFontSize.set(12);
    this.iconColor.set('#ffffff');
    this.cardBgColor.set('#0f172a');
    this.notificationService.show('Customizer reset to default values', 'info');
  }

  private hslToHex(h: number, s: number, l: number): string {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  // Filtered & displayed icons
  filteredIcons = computed(() => {
    const cat = this.selectedCategory();
    const q = this.searchQuery().toLowerCase().trim();

    return this.iconService.icons().filter(icon => {
      const matchCat = cat === 'All' || icon.category === cat;
      const matchQ = !q ||
        icon.name.toLowerCase().includes(q) ||
        icon.tags.some(t => t.toLowerCase().includes(q));

      return matchCat && matchQ;
    });
  });

  displayedIcons = computed(() => {
    return this.filteredIcons().slice(0, this.displayLimit());
  });

  remainingCount = computed(() => {
    return Math.min(this.pageSize, Math.max(0, this.filteredIcons().length - this.displayedIcons().length));
  });

  setCategory(cat: string): void {
    this.selectedCategory.set(cat);
    this.displayLimit.set(this.pageSize);
  }

  onSearchInput(e: Event): void {
    this.searchQuery.set((e.target as HTMLInputElement).value);
    this.displayLimit.set(this.pageSize);
  }

  loadMore(): void {
    this.displayLimit.update(cur => cur + this.pageSize);
  }

  loadAll(): void {
    this.displayLimit.set(this.filteredIcons().length);
  }

  resetSearch(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('All');
    this.displayLimit.set(this.pageSize);
  }

  copySvg(icon: IconItem): void {
    const svg = this.iconService.generateSvgString(icon, this.selectedSize(), this.iconColor());
    this.notificationService.copyToClipboard(svg, `${icon.name} SVG (${this.selectedSize()}px, ${this.iconColor()}) copied!`);
  }

  copyAngularTag(icon: IconItem): void {
    const snippet = `<svg class="w-6 h-6" style="width: ${this.selectedSize()}px; height: ${this.selectedSize()}px; color: ${this.iconColor()};" fill="none" viewBox="0 0 24 24" stroke="currentColor">\n  ${icon.svgPath}\n</svg>`;
    this.notificationService.copyToClipboard(snippet, `${icon.name} Angular snippet copied!`);
  }

  copyCssSnippet(icon: IconItem): void {
    const css = `.icon-${icon.id.replace('icon-', '')} {\n  width: ${this.selectedSize()}px;\n  height: ${this.selectedSize()}px;\n  color: ${this.iconColor()};\n  font-size: ${this.selectedFontSize()}px;\n}`;
    this.notificationService.copyToClipboard(css, `${icon.name} CSS rule copied!`);
  }

  downloadSvg(icon: IconItem): void {
    const svg = this.iconService.generateSvgString(icon, this.selectedSize(), this.iconColor());
    this.notificationService.downloadFile(`${icon.id}.svg`, svg, 'image/svg+xml');
  }

  sanitize(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }
}
