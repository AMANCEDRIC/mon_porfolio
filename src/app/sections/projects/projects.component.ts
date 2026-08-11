import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideTruck, LucideArrowRight, LucidePenTool } from '@lucide/angular';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, LucideTruck, LucideArrowRight, LucidePenTool, AnimateOnScrollDirective],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {}
