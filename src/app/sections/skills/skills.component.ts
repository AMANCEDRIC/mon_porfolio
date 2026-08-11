import { Component } from '@angular/core';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [AnimateOnScrollDirective],
  templateUrl: './skills.component.html'
})
export class SkillsComponent {}
