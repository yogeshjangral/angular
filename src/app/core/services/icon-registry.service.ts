import { Injectable, signal, computed } from '@angular/core';
import { IconItem } from '../models/models';
import { LUCIDE_ICONS } from '../data/lucide-icons.data';

@Injectable({
  providedIn: 'root'
})
export class IconRegistryService {
  private initialIcons: IconItem[] = [
    // Navigation
    {
      id: 'icon-home',
      name: 'Home',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>',
      tags: ['home', 'main', 'dashboard', 'house', 'navigation']
    },
    {
      id: 'icon-layout-grid',
      name: 'Grid',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>',
      tags: ['grid', 'layout', 'components', 'dashboard']
    },
    {
      id: 'icon-menu',
      name: 'Menu',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>',
      tags: ['menu', 'hamburger', 'drawer', 'navigation']
    },
    {
      id: 'icon-compass',
      name: 'Compass',
      category: 'Navigation',
      svgPath: '<circle cx="12" cy="12" r="10" stroke-width="2"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" stroke-width="2"/>',
      tags: ['compass', 'explore', 'discover', 'navigation']
    },
    {
      id: 'icon-chevron-right',
      name: 'Chevron Right',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>',
      tags: ['arrow', 'next', 'forward', 'chevron', 'breadcrumb']
    },
    {
      id: 'icon-chevron-left',
      name: 'Chevron Left',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>',
      tags: ['arrow', 'back', 'previous', 'chevron']
    },
    {
      id: 'icon-chevron-down',
      name: 'Chevron Down',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>',
      tags: ['arrow', 'dropdown', 'expand', 'chevron']
    },
    {
      id: 'icon-chevron-up',
      name: 'Chevron Up',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>',
      tags: ['arrow', 'collapse', 'up', 'chevron']
    },
    {
      id: 'icon-arrow-right',
      name: 'Arrow Right',
      category: 'Navigation',
      svgPath: '<line x1="5" y1="12" x2="19" y2="12" stroke-width="2" stroke-linecap="round"/><polyline points="12 5 19 12 12 19" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['arrow', 'right', 'next', 'forward', 'proceed']
    },
    {
      id: 'icon-arrow-left',
      name: 'Arrow Left',
      category: 'Navigation',
      svgPath: '<line x1="19" y1="12" x2="5" y2="12" stroke-width="2" stroke-linecap="round"/><polyline points="12 19 5 12 12 5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['arrow', 'left', 'back', 'previous', 'return']
    },
    {
      id: 'icon-external-link',
      name: 'External Link',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="10" y1="14" x2="21" y2="3" stroke-width="2" stroke-linecap="round"/>',
      tags: ['link', 'external', 'open', 'share', 'new tab']
    },

    // Actions
    {
      id: 'icon-search',
      name: 'Search',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
      tags: ['search', 'find', 'lookup', 'magnifier']
    },
    {
      id: 'icon-copy',
      name: 'Copy',
      category: 'Actions',
      svgPath: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2" stroke-width="2"/><path stroke-width="2" d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>',
      tags: ['copy', 'clipboard', 'duplicate', 'snippet']
    },
    {
      id: 'icon-download',
      name: 'Download',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>',
      tags: ['download', 'save', 'export', 'arrow']
    },
    {
      id: 'icon-trash',
      name: 'Trash',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>',
      tags: ['trash', 'delete', 'remove', 'discard', 'bin']
    },
    {
      id: 'icon-check',
      name: 'Check',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>',
      tags: ['check', 'done', 'success', 'confirm', 'mark']
    },
    {
      id: 'icon-plus',
      name: 'Plus',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>',
      tags: ['add', 'create', 'new', 'plus', 'insert']
    },
    {
      id: 'icon-minus',
      name: 'Minus',
      category: 'Actions',
      svgPath: '<line x1="5" y1="12" x2="19" y2="12" stroke-width="2" stroke-linecap="round"/>',
      tags: ['minus', 'remove', 'decrease', 'subtract', 'line']
    },
    {
      id: 'icon-edit',
      name: 'Edit / Pencil',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>',
      tags: ['edit', 'pencil', 'write', 'modify', 'builder', 'design']
    },
    {
      id: 'icon-eye',
      name: 'Eye / Preview',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>',
      tags: ['eye', 'view', 'preview', 'visible', 'watch', 'inspect']
    },
    {
      id: 'icon-x',
      name: 'Close / X',
      category: 'Actions',
      svgPath: '<line x1="18" y1="6" x2="6" y2="18" stroke-width="2" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke-width="2" stroke-linecap="round"/>',
      tags: ['close', 'x', 'cancel', 'dismiss', 'clear', 'exit', 'remove']
    },
    {
      id: 'icon-refresh',
      name: 'Refresh / Reset',
      category: 'Actions',
      svgPath: '<polyline points="23 4 23 10 17 10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="1 20 1 14 7 14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
      tags: ['refresh', 'reload', 'sync', 'reset', 'update', 'revert']
    },
    {
      id: 'icon-filter',
      name: 'Filter',
      category: 'Actions',
      svgPath: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['filter', 'sort', 'funnel', 'refine', 'search']
    },
    {
      id: 'icon-star',
      name: 'Star',
      category: 'Actions',
      svgPath: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['star', 'favorite', 'rating', 'bookmark', 'like', 'popular']
    },
    {
      id: 'icon-clock',
      name: 'Clock / Recent',
      category: 'Actions',
      svgPath: '<circle cx="12" cy="12" r="10" stroke-width="2"/><polyline points="12 6 12 12 16 14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['clock', 'time', 'recent', 'history', 'schedule', 'timer']
    },

    // Development
    {
      id: 'icon-code',
      name: 'Code',
      category: 'Development',
      svgPath: '<polyline points="16 18 22 12 16 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8 6 2 12 8 18" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['code', 'developer', 'tags', 'brackets', 'html', 'syntax']
    },
    {
      id: 'icon-terminal',
      name: 'Terminal',
      category: 'Development',
      svgPath: '<polyline points="4 17 10 11 4 5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="19" x2="20" y2="19" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['terminal', 'cli', 'console', 'command', 'shell']
    },
    {
      id: 'icon-cpu',
      name: 'CPU / Circuit',
      category: 'Development',
      svgPath: '<rect x="4" y="4" width="16" height="16" rx="2" stroke-width="2"/><rect x="9" y="9" width="6" height="6" stroke-width="2"/><line x1="9" y1="1" x2="9" y2="4" stroke-width="2"/><line x1="15" y1="1" x2="15" y2="4" stroke-width="2"/><line x1="9" y1="20" x2="9" y2="23" stroke-width="2"/><line x1="15" y1="20" x2="15" y2="23" stroke-width="2"/><line x1="20" y1="9" x2="23" y2="9" stroke-width="2"/><line x1="20" y1="14" x2="23" y2="14" stroke-width="2"/><line x1="1" y1="9" x2="4" y2="9" stroke-width="2"/><line x1="1" y1="14" x2="4" y2="14" stroke-width="2"/>',
      tags: ['chip', 'processor', 'hardware', 'tech', 'engine']
    },
    {
      id: 'icon-layers',
      name: 'Layers',
      category: 'Development',
      svgPath: '<polygon points="12 2 2 7 12 12 22 7 12 2" stroke-width="2" stroke-linejoin="round"/><polyline points="2 17 12 22 22 17" stroke-width="2" stroke-linejoin="round"/><polyline points="2 12 12 17 22 12" stroke-width="2" stroke-linejoin="round"/>',
      tags: ['layers', 'stack', 'architecture', 'design', 'components']
    },
    {
      id: 'icon-palette',
      name: 'Palette',
      category: 'Development',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4 11.002 11.002 0 0113.882-10.518M17 17a4 4 0 01-4 4 11.002 11.002 0 01-3.18-8.82M18 10a2 2 0 11-4 0 2 2 0 014 0zm-4-4a2 2 0 11-4 0 2 2 0 014 0zm-4 4a2 2 0 11-4 0 2 2 0 014 0z"/>',
      tags: ['color', 'theme', 'palette', 'art', 'style', 'paint']
    },
    {
      id: 'icon-sparkles',
      name: 'Sparkles',
      category: 'Development',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
      tags: ['ai', 'sparkle', 'magic', 'assistant', 'smart', 'star']
    },
    {
      id: 'icon-components',
      name: 'Components',
      category: 'Development',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>',
      tags: ['components', 'boxes', 'library', 'elements', 'widgets', 'blocks']
    },
    {
      id: 'icon-template',
      name: 'Template Layout',
      category: 'Development',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/>',
      tags: ['template', 'layout', 'blueprint', 'columns', 'grid', 'gallery']
    },
    {
      id: 'icon-shapes',
      name: 'Shapes / Icons',
      category: 'Development',
      svgPath: '<circle cx="7" cy="7" r="4" stroke-width="2"/><rect x="13" y="3" width="8" height="8" rx="1.5" stroke-width="2"/><polygon points="7 14 12 22 2 22" stroke-width="2" stroke-linejoin="round"/>',
      tags: ['icons', 'shapes', 'vector', 'studio', 'geometry', 'symbols']
    },
    {
      id: 'icon-zap',
      name: 'Zap / Lightning',
      category: 'Development',
      svgPath: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['zap', 'lightning', 'energy', 'power', 'fast', 'quick', 'assistant']
    },
    {
      id: 'icon-monitor',
      name: 'Desktop / Monitor',
      category: 'Development',
      svgPath: '<rect x="2" y="3" width="20" height="14" rx="2" stroke-width="2"/><line x1="8" y1="21" x2="16" y2="21" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="17" x2="12" y2="21" stroke-width="2" stroke-linecap="round"/>',
      tags: ['desktop', 'monitor', 'screen', 'viewport', 'computer', 'display']
    },
    {
      id: 'icon-tablet',
      name: 'Tablet',
      category: 'Development',
      svgPath: '<rect x="4" y="2" width="16" height="20" rx="2" stroke-width="2"/><circle cx="12" cy="18" r="1" stroke-width="2"/>',
      tags: ['tablet', 'ipad', 'viewport', 'device', 'screen']
    },
    {
      id: 'icon-smartphone',
      name: 'Smartphone',
      category: 'Development',
      svgPath: '<rect x="5" y="2" width="14" height="20" rx="2" stroke-width="2"/><circle cx="12" cy="18" r="1" stroke-width="2"/>',
      tags: ['phone', 'mobile', 'smartphone', 'viewport', 'responsive']
    },
    {
      id: 'icon-table',
      name: 'Table / Data Grid',
      category: 'Development',
      svgPath: '<rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/><line x1="3" y1="9" x2="21" y2="9" stroke-width="2"/><line x1="3" y1="15" x2="21" y2="15" stroke-width="2"/><line x1="12" y1="3" x2="12" y2="21" stroke-width="2"/>',
      tags: ['table', 'grid', 'data', 'rows', 'columns', 'sheet', 'tabular']
    },
    {
      id: 'icon-github',
      name: 'GitHub',
      category: 'Development',
      svgPath: '<path fill-rule="evenodd" clip-rule="evenodd" stroke-width="1.5" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>',
      tags: ['github', 'git', 'repo', 'code', 'open source', 'vcs']
    },

    // Media
    {
      id: 'icon-image',
      name: 'Image',
      category: 'Media',
      svgPath: '<rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/><circle cx="8.5" cy="8.5" r="1.5" stroke-width="2"/><polyline points="21 15 16 10 5 21" stroke-width="2"/>',
      tags: ['image', 'photo', 'picture', 'graphic']
    },
    {
      id: 'icon-play',
      name: 'Play',
      category: 'Media',
      svgPath: '<polygon points="5 3 19 12 5 21 5 3" stroke-width="2" stroke-linejoin="round"/>',
      tags: ['play', 'video', 'media', 'start']
    },
    {
      id: 'icon-volume',
      name: 'Volume',
      category: 'Media',
      svgPath: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" stroke-width="2" stroke-linejoin="round"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
      tags: ['sound', 'audio', 'speaker', 'volume']
    },
    {
      id: 'icon-sun',
      name: 'Sun / Light Mode',
      category: 'Media',
      svgPath: '<circle cx="12" cy="12" r="5" stroke-width="2"/><line x1="12" y1="1" x2="12" y2="3" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="21" x2="12" y2="23" stroke-width="2" stroke-linecap="round"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke-width="2" stroke-linecap="round"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke-width="2" stroke-linecap="round"/><line x1="1" y1="12" x2="3" y2="12" stroke-width="2" stroke-linecap="round"/><line x1="21" y1="12" x2="23" y2="12" stroke-width="2" stroke-linecap="round"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke-width="2" stroke-linecap="round"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke-width="2" stroke-linecap="round"/>',
      tags: ['sun', 'light', 'mode', 'day', 'weather', 'brightness']
    },
    {
      id: 'icon-moon',
      name: 'Moon / Dark Mode',
      category: 'Media',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>',
      tags: ['moon', 'dark', 'mode', 'night', 'theme']
    },
    {
      id: 'icon-camera',
      name: 'Camera',
      category: 'Media',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4" stroke-width="2"/>',
      tags: ['camera', 'photo', 'picture', 'snapshot', 'lens']
    },

    // Commerce
    {
      id: 'icon-shopping-cart',
      name: 'Cart',
      category: 'Commerce',
      svgPath: '<circle cx="9" cy="21" r="1" stroke-width="2"/><circle cx="20" cy="21" r="1" stroke-width="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
      tags: ['cart', 'shop', 'ecommerce', 'store', 'checkout']
    },
    {
      id: 'icon-credit-card',
      name: 'Credit Card',
      category: 'Commerce',
      svgPath: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2" stroke-width="2"/><line x1="1" y1="10" x2="23" y2="10" stroke-width="2"/>',
      tags: ['card', 'pay', 'billing', 'stripe', 'money', 'payment']
    },
    {
      id: 'icon-shield-check',
      name: 'Shield Check',
      category: 'Commerce',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
      tags: ['security', 'shield', 'verified', 'safe', 'protection', 'a11y']
    },
    {
      id: 'icon-trending-up',
      name: 'Trending Up',
      category: 'Commerce',
      svgPath: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="17 6 23 6 23 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['trending', 'growth', 'analytics', 'chart', 'up', 'finance', 'revenue']
    },
    {
      id: 'icon-dollar-sign',
      name: 'Dollar / Revenue',
      category: 'Commerce',
      svgPath: '<line x1="12" y1="1" x2="12" y2="23" stroke-width="2" stroke-linecap="round"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
      tags: ['dollar', 'money', 'currency', 'revenue', 'price', 'finance']
    },
    {
      id: 'icon-tag',
      name: 'Tag / Badge',
      category: 'Commerce',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7" stroke-width="2" stroke-linecap="round"/>',
      tags: ['tag', 'badge', 'label', 'price', 'ticket', 'category']
    },

    // Communication
    {
      id: 'icon-mail',
      name: 'Mail',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
      tags: ['mail', 'email', 'inbox', 'message', 'newsletter']
    },
    {
      id: 'icon-bell',
      name: 'Bell',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>',
      tags: ['bell', 'alarm', 'notify', 'alert', 'notification']
    },
    {
      id: 'icon-user',
      name: 'User',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
      tags: ['user', 'profile', 'avatar', 'person', 'account']
    },
    {
      id: 'icon-book-open',
      name: 'Book Open / Docs',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>',
      tags: ['book', 'docs', 'reading', 'guide', 'documentation', 'manual']
    },
    {
      id: 'icon-message-square',
      name: 'Message Square / Chat',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      tags: ['message', 'chat', 'bubble', 'comment', 'discussion', 'assistant']
    },
    {
      id: 'icon-send',
      name: 'Send',
      category: 'Communication',
      svgPath: '<line x1="22" y1="2" x2="11" y2="13" stroke-width="2" stroke-linecap="round"/><polygon points="22 2 15 22 11 13 2 9 22 2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['send', 'message', 'chat', 'submit', 'plane', 'dispatch']
    },
    {
      id: 'icon-alert-triangle',
      name: 'Alert Triangle',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      tags: ['alert', 'warning', 'danger', 'caution', 'notice', 'triangle']
    },
    {
      id: 'icon-info',
      name: 'Info Circle',
      category: 'Communication',
      svgPath: '<circle cx="12" cy="12" r="10" stroke-width="2"/><line x1="12" y1="16" x2="12" y2="12" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="8" x2="12.01" y2="8" stroke-width="2" stroke-linecap="round"/>',
      tags: ['info', 'help', 'details', 'notice', 'about', 'information']
    }
  ];

  private iconsList: IconItem[] = [
    ...this.initialIcons,
    ...LUCIDE_ICONS
  ];

  icons = signal<IconItem[]>(this.iconsList);
  categories = signal<string[]>(['All', 'Navigation', 'Actions', 'Development', 'Media', 'Commerce', 'Communication']);

  getIcon(id: string): IconItem | undefined {
    return this.iconsList.find(i => i.id === id);
  }

  getSvgPath(id: string): string {
    return this.getIcon(id)?.svgPath ?? '';
  }

  generateSvgString(icon: IconItem, size = 24, strokeColor = 'currentColor'): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n  ${icon.svgPath}\n</svg>`;
  }
}
