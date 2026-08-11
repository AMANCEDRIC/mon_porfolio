import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

export interface SeoConfig {
  title: string;
  description: string;
  image?: string;
  url?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private baseTitle = 'Cédric AMAN - Portfolio | Développeur d\'application';
  private defaultImage = 'assets/images/portfolio-preview.jpg'; // Placeholder image for social shares
  private baseUrl = 'https://votre-domaine.com'; // À remplacer par le vrai domaine plus tard

  constructor(private titleService: Title, private metaService: Meta) {}

  updateMetadata(config: Partial<SeoConfig>) {
    const title = config.title ? `${config.title} | Cédric AMAN` : this.baseTitle;
    const description = config.description || 'Portfolio de Cédric AMAN, développeur d\'application Full Stack (Angular, Java/Quarkus, Flutter). Découvrez mes projets et mon approche.';
    const image = config.image ? `${this.baseUrl}/${config.image}` : `${this.baseUrl}/${this.defaultImage}`;
    const url = config.url ? `${this.baseUrl}${config.url}` : this.baseUrl;

    // Standard HTML
    this.titleService.setTitle(title);
    this.metaService.updateTag({ name: 'description', content: description });

    // Open Graph (LinkedIn, Facebook, Discord, etc.)
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: image });
    this.metaService.updateTag({ property: 'og:url', content: url });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });

    // Twitter Card
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: image });
  }
}
