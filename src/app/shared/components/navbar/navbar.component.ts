import { Component, HostListener, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideSun, LucideMoon } from '@lucide/angular';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, LucideSun, LucideMoon],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  isMenuOpen = signal(false);
  themeService = inject(ThemeService);

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }
}
