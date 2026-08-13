import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucidePackage, LucideCheckCircle, LucideAlertCircle } from '@lucide/angular';

@Component({
  selector: 'app-livr-auto',
  standalone: true,
  imports: [RouterLink, LucideArrowLeft, LucidePackage, LucideCheckCircle, LucideAlertCircle],
  templateUrl: './livr-auto.component.html'
})
export class LivrAutoComponent implements OnInit {
  private seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.updateMetadata({
      title: 'LIVR\'AUTO - Étude de cas',
      description: 'Découvrez la conception et l\'architecture de LIVR\'AUTO, une application complète de gestion logistique développée avec Flutter, Angular et Quarkus.',
      url: '/projects/livr-auto'
    });
  }
}
