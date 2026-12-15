import { Component } from '@angular/core';
import { LanguageBar } from '../language-bar/language-bar';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [LanguageBar, CommonModule, MatIconModule],
  standalone: true,
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})

export class Projects {
  isModalOpen = false;
  selectedProject?: Project;
  currentImage = 0;

  projectList: Project[] = [
    {
      title: 'Coffee Shop Menu Sim',
      images: ['assets/images/coffee.png'],
      subTitle: 'Full Stack Web Application',
      frameworks: 'Flask | Angular | Auth0',
      challenges: [],
      features: [],
      lessonsLearned: [],
      languages: [{ name: 'TypeScript', percentage: 39.7, color: '#3178c6' },
      { name: 'Python', percentage: 23.5, color: '#3572a5' },
      { name: 'Shell', percentage: 21.5, color: '#89e051' },
      { name: 'HTML', percentage: 7.3, color: '#e34c26' },
      { name: 'SCSS', percentage: 5.2, color: '#c6538c' },
      { name: 'JavaScript', percentage: 2.8, color: '#f1e05a' },]
    },
    {
      title: 'NomNom Food Tracker',
      images: ["assets/images/nomnom.png"],
      subTitle: 'Cross Platform Restaurant Dish Tracker',
      frameworks: 'React Native | Expo | Supabase',
      challenges: [],
      features: [],
      lessonsLearned: [],
      languages: [{ name: 'TypeScript', percentage: 99.5, color: '#3178c6' },
      { name: 'JavaScript', percentage: 0.5, color: '#f1e05a' }]
    },
    {
      title: 'AniRecommendation',
      images: ["assets/images/anirecommendation.png"],
      subTitle: 'Full Stack ML Python Desktop App',
      frameworks: 'FastAPI | PyQt6 | ML',
      challenges: [],
      features: [],
      lessonsLearned: [],
      languages: [{ name: 'Python', percentage: 100, color: '#3572a5' },]
    },
    {
      title: 'PowerLog',
      images: ["assets/images/powerlog.png"],
      subTitle: 'Personal Activity Logging App',
      frameworks: 'React Native | Expo',
      challenges: [],
      features: [],
      lessonsLearned: [],
      languages: [{ name: 'TypeScript', percentage: 97.6, color: '#3178c6' },
      { name: 'JavaScript', percentage: 2.4, color: '#f1e05a' }]
    },
    {
      title: 'Sales Full Stack',
      images: ["assets/images/salesapi.png"],
      subTitle: 'Controller Based API & Vue Frontend',
      frameworks: 'C# ASP.NET | Vue',
      challenges: [],
      features: [],
      lessonsLearned: [],
      languages: [{ name: 'C#', percentage: 55.4, color: '#7355dd' },
      { name: 'Vue', percentage: 34, color: '#41b883' },
      { name: 'CSS', percentage: 5.7, color: '#663399' },
      { name: 'JavaScript', percentage: 4.1, color: '#f1e05a' },
      { name: 'HTML', percentage: 0.8, color: '#9e3b24' }]
    },
    {
      title: 'Portfolio',
      images: ["assets/images/portfolio.png"],
      subTitle: 'Website Portfolio',
      frameworks: 'Angular | CloudFlare | CI/CD',
      challenges: [],
      features: [],
      lessonsLearned: [],
      languages: [{ name: 'HTML', percentage: 39.2, color: '#9e3b24' },
      { name: 'TypeScript', percentage: 37.7, color: '#3178c6' },
      { name: 'CSS', percentage: 21.6, color: '#663399' },
      { name: 'SCSS', percentage: 1.5, color: '#c6538c' },]
    },
  ];

  openModal(project: Project) {
    this.selectedProject = project;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  nextImage(): void {
    this.currentImage =
      (this.currentImage + 1) %
      this.selectedProject!.images.length;
  }

  previousImage(): void {
    this.currentImage =
      (this.currentImage - 1 + this.selectedProject!.images.length) %
      this.selectedProject!.images.length;
  }
}
