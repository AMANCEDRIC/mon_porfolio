import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucidePenTool, LucideCheckCircle } from '@lucide/angular';

@Component({
  selector: 'app-digisign',
  standalone: true,
  imports: [RouterLink, LucideArrowLeft, LucidePenTool, LucideCheckCircle],
  templateUrl: './digisign.component.html'
})
export class DigisignComponent implements OnInit {
  private seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.updateMetadata({
      title: 'DIGISIGN - Étude de cas',
      description: 'Plongez dans le développement de DIGISIGN, une solution B2B sécurisée de signature électronique d\'entreprise avec gestion de flux de validation complexe.',
      url: '/projects/digisign'
    });
  }
}
