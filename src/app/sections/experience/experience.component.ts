import { Component, inject } from '@angular/core';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [AnimateOnScrollDirective],
  templateUrl: './experience.component.html'
})
export class ExperienceComponent {
  private dataService = inject(PortfolioDataService);
  experiences = this.dataService.experiences;
}
