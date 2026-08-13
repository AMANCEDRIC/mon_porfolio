import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideTruck, LucideArrowRight, LucidePenTool, LucidePackage, LucideScan, LucideGraduationCap, LucideExternalLink } from '@lucide/angular';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, LucideTruck, LucideArrowRight, LucidePenTool, LucidePackage, LucideScan, LucideGraduationCap, LucideExternalLink, AnimateOnScrollDirective],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  private dataService = inject(PortfolioDataService);
  projects = this.dataService.projects;
}
