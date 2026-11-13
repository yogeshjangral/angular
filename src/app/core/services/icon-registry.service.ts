import { Injectable, signal, computed } from '@angular/core';
import { IconItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class IconRegistryService {
  private iconsList: IconItem[] = [
    // Navigation
    {
      id: 'icon-home',
      name: 'Home',
      category: 'Navigation',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>',
      tags: ['home', 'main', 'dashboard', 'house']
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
      tags: ['arrow', 'next', 'forward', 'chevron']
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
      tags: ['copy', 'clipboard', 'duplicate']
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
      tags: ['trash', 'delete', 'remove', 'discard']
    },
    {
      id: 'icon-check',
      name: 'Check',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>',
      tags: ['check', 'done', 'success', 'confirm']
    },
    {
      id: 'icon-plus',
      name: 'Plus',
      category: 'Actions',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>',
      tags: ['add', 'create', 'new', 'plus']
    },

    // Development
    {
      id: 'icon-code',
      name: 'Code',
      category: 'Development',
      svgPath: '<polyline points="16 18 22 12 16 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8 6 2 12 8 18" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['code', 'developer', 'tags', 'brackets', 'html']
    },
    {
      id: 'icon-terminal',
      name: 'Terminal',
      category: 'Development',
      svgPath: '<polyline points="4 17 10 11 4 5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="19" x2="20" y2="19" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      tags: ['terminal', 'cli', 'console', 'command']
    },
    {
      id: 'icon-cpu',
      name: 'CPU / Circuit',
      category: 'Development',
      svgPath: '<rect x="4" y="4" width="16" height="16" rx="2" stroke-width="2"/><rect x="9" y="9" width="6" height="6" stroke-width="2"/><line x1="9" y1="1" x2="9" y2="4" stroke-width="2"/><line x1="15" y1="1" x2="15" y2="4" stroke-width="2"/><line x1="9" y1="20" x2="9" y2="23" stroke-width="2"/><line x1="15" y1="20" x2="15" y2="23" stroke-width="2"/><line x1="20" y1="9" x2="23" y2="9" stroke-width="2"/><line x1="20" y1="14" x2="23" y2="14" stroke-width="2"/><line x1="1" y1="9" x2="4" y2="9" stroke-width="2"/><line x1="1" y1="14" x2="4" y2="14" stroke-width="2"/>',
      tags: ['chip', 'processor', 'hardware', 'tech']
    },
    {
      id: 'icon-layers',
      name: 'Layers',
      category: 'Development',
      svgPath: '<polygon points="12 2 2 7 12 12 22 7 12 2" stroke-width="2" stroke-linejoin="round"/><polyline points="2 17 12 22 22 17" stroke-width="2" stroke-linejoin="round"/><polyline points="2 12 12 17 22 12" stroke-width="2" stroke-linejoin="round"/>',
      tags: ['layers', 'stack', 'architecture', 'design']
    },
    {
      id: 'icon-palette',
      name: 'Palette',
      category: 'Development',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4 11.002 11.002 0 0113.882-10.518M17 17a4 4 0 01-4 4 11.002 11.002 0 01-3.18-8.82M18 10a2 2 0 11-4 0 2 2 0 014 0zm-4-4a2 2 0 11-4 0 2 2 0 014 0zm-4 4a2 2 0 11-4 0 2 2 0 014 0z"/>',
      tags: ['color', 'theme', 'palette', 'art', 'style']
    },
    {
      id: 'icon-sparkles',
      name: 'Sparkles',
      category: 'Development',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
      tags: ['ai', 'sparkle', 'magic', 'assistant', 'smart']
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

    // Commerce
    {
      id: 'icon-shopping-cart',
      name: 'Cart',
      category: 'Commerce',
      svgPath: '<circle cx="9" cy="21" r="1" stroke-width="2"/><circle cx="20" cy="21" r="1" stroke-width="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
      tags: ['cart', 'shop', 'ecommerce', 'store']
    },
    {
      id: 'icon-credit-card',
      name: 'Credit Card',
      category: 'Commerce',
      svgPath: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2" stroke-width="2"/><line x1="1" y1="10" x2="23" y2="10" stroke-width="2"/>',
      tags: ['card', 'pay', 'billing', 'stripe', 'money']
    },
    {
      id: 'icon-shield-check',
      name: 'Shield Check',
      category: 'Commerce',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
      tags: ['security', 'shield', 'verified', 'safe']
    },

    // Communication
    {
      id: 'icon-mail',
      name: 'Mail',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
      tags: ['mail', 'email', 'inbox', 'message']
    },
    {
      id: 'icon-bell',
      name: 'Bell',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>',
      tags: ['bell', 'alarm', 'notify', 'alert']
    },
    {
      id: 'icon-user',
      name: 'User',
      category: 'Communication',
      svgPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
      tags: ['user', 'profile', 'avatar', 'person', 'account']
    }
  ];

  icons = signal<IconItem[]>(this.iconsList);
  categories = signal<string[]>(['All', 'Navigation', 'Actions', 'Development', 'Media', 'Commerce', 'Communication']);

  generateSvgString(icon: IconItem, size = 24, strokeColor = 'currentColor'): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n  ${icon.svgPath}\n</svg>`;
  }
}
