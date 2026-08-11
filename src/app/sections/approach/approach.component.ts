import { Component } from '@angular/core';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';

@Component({
  selector: 'app-approach',
  standalone: true,
  imports: [AnimateOnScrollDirective],
  templateUrl: './approach.component.html'
})
export class ApproachComponent {}
