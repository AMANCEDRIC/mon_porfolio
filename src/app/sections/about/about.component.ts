import { Component } from '@angular/core';
import { LucideMonitor, LucideSmartphone, LucideServer, LucideCpu } from '@lucide/angular';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [LucideMonitor, LucideSmartphone, LucideServer, LucideCpu, AnimateOnScrollDirective],
  templateUrl: './about.component.html'
})
export class AboutComponent {}
