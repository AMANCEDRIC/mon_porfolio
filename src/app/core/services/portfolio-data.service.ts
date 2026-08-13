import { Injectable, signal } from '@angular/core';
import { Project } from '../models/project.model';
import { Experience } from '../models/experience.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {
  
  // Using Signals for state management
  private _projects = signal<Project[]>([
    {
      id: '1',
      title: 'LIVR\'AUTO',
      slug: 'livr-auto',
      iconName: 'truck',
      shortDescription: 'Application mobile de livraison innovante. Son cœur métier : la répartition automatique et instantanée des paiements entre la boutique, le livreur et la plateforme via Mobile Money.'
    },
    {
      id: '2',
      title: 'DIGISIGN',
      slug: 'digisign',
      iconName: 'pen-tool',
      shortDescription: 'Participation au développement d\'une application web métier destinée à la gestion de processus numériques. Technologies : Angular, TypeScript, API REST... Rôle : Développement frontend, intégration API, correction de bugs et amélioration de l\'interface.'
    },
    {
      id: '3',
      title: 'Lecteur CEV',
      slug: '',
      iconName: 'scan',
      shortDescription: 'Application de lecture et vérification de documents signés (Code Électronique Visible). Développé avec un Backend Quarkus et un Frontend Mobile Flutter (Projet démo personnel).'
    },
    {
      id: '4',
      title: 'Edu-Manager',
      slug: '',
      iconName: 'graduation-cap',
      shortDescription: 'Prototype de plateforme de gestion scolaire permettant aux enseignants de centraliser la gestion de leurs établissements, classes et élèves. Stack : Angular, Quarkus, Java. (Accès test : amancedric31@gmail.com / azerty)',
      liveUrl: 'https://edu-manager-sooty-gamma.vercel.app/'
    }
  ]);

  private _experiences = signal<Experience[]>([
    {
      id: 'exp1',
      role: 'Développeur d\'application junior',
      company: 'Cryptoneo',
      location: 'Abidjan, Cocody',
      startDate: 'Mars 2025',
      endDate: 'Présent',
      type: 'work',
      description: [
        'Initiation au développement back-end avec Java et Quarkus.',
        'Développement d\'applications.',
        'Collaboration avec l\'équipe de test pour assurer la qualité des applications livrées.',
        'Test et débogage des applications.',
        'Collaboration avec l\'équipe de conception.'
      ]
    },
    {
      id: 'exp2',
      role: 'Développeur d\'application stagiaire',
      company: 'Cryptoneo',
      location: 'Abidjan, Cocody',
      startDate: 'Mars 2024',
      endDate: 'Mars 2025',
      type: 'work',
      description: [
        'Participation à des projets de développement.',
        'Intégration de nouvelles fonctionnalités.',
        'Support technique aux utilisateurs.'
      ]
    },
    {
      id: 'edu1',
      role: 'BTS en Informatique Développement D\'Application (IDA)',
      company: 'Académie Internationale des Sciences et Techniques',
      location: 'Treichville',
      startDate: 'Septembre 2021',
      endDate: 'Août 2023',
      type: 'education',
      description: [
        'Projets scolaires en développement d\'application web en PHP Laravel.',
        'Matières principales : Algorithmique, Programmation, Bases de données, Merise.'
      ]
    },
    {
      id: 'edu2',
      role: 'Baccalauréat série D',
      company: 'Lycée Moderne Fatim Sylla',
      location: 'Tiapoum',
      startDate: '2019',
      endDate: '2020',
      type: 'education',
      description: []
    }
  ]);

  // Expose signals as readonly
  readonly projects = this._projects.asReadonly();
  readonly experiences = this._experiences.asReadonly();

  constructor() { }

  getProjectBySlug(slug: string): Project | undefined {
    return this._projects().find(p => p.slug === slug);
  }
}
