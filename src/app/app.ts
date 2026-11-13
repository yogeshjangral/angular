import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header.component';
import { SidebarComponent } from './shared/components/sidebar.component';
import { ToastComponent } from './shared/components/toast.component';
import { SearchModalComponent } from './shared/components/search-modal.component';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
    ToastComponent,
    SearchModalComponent
  ],
  templateUrl: './app.html'
})
export class App {
  themeService = inject(ThemeService);

  isSearchOpen = signal(false);
  isMobileSidebarOpen = signal(false);

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
      event.preventDefault();
      this.isSearchOpen.update(v => !v);
    } else if (event.key === 'Escape' && this.isSearchOpen()) {
      this.isSearchOpen.set(false);
    }
  }

  toggleSearch(): void {
    this.isSearchOpen.update(v => !v);
  }

  toggleMobileSidebar(): void {
    this.isMobileSidebarOpen.update(v => !v);
  }

  closeMobileSidebar(): void {
    this.isMobileSidebarOpen.set(false);
  }
}
