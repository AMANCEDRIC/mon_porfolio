import { Component } from '@angular/core';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [AnimateOnScrollDirective],
  templateUrl: './experience.component.html'
})
export class ExperienceComponent {}
