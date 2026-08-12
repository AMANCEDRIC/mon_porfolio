import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucidePenTool, LucideCheckCircle, LucideLock } from '@lucide/angular';

@Component({
  selector: 'app-digisign',
  standalone: true,
  imports: [RouterLink, LucideArrowLeft, LucidePenTool, LucideCheckCircle, LucideLock],
  templateUrl: './digisign.component.html'
})
export class DigisignComponent implements OnInit {
  private seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.updateMetadata({
      title: 'DIGISIGN - Étude de cas',
      description: 'Participation au développement d\'une application web métier destinée à la gestion de processus numériques avec Angular et API REST.',
      url: '/projects/digisign'
    });
  }
}
