import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDownload, LucideEye } from '@lucide/angular';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, LucideDownload, LucideEye],
  templateUrl: './hero.component.html'
})
export class HeroComponent implements OnInit {
  
  displayedName = signal('');
  displayedTitle = signal('');
  
  private fullName = 'Cédric AMAN';
  private fullTitle = '> Développeur Full Stack_';
  
  ngOnInit() {
    // Start typing name after a short delay
    setTimeout(() => {
      this.typeWriter(this.fullName, this.displayedName, () => {
        // Then type title
        this.typeWriter(this.fullTitle, this.displayedTitle, null, 50);
      }, 100);
    }, 500);
  }

  private typeWriter(text: string, sig: any, callback: any, speed: number) {
    let i = 0;
    const interval = setInterval(() => {
      sig.update((v: string) => v + text.charAt(i));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        if (callback) callback();
      }
    }, speed);
  }
}
