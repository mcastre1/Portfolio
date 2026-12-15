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
      challenges: [
        'Auth0 integration',
        'Role-based authorization',
        'Application architecture'
      ],
      features: [
        'User authentication',
        'Role-based permissions',
        'Menu management',
        'CRUD operations'
      ],
      lessonsLearned: [
        'JWT tokens',
        'Angular fundamentals',
        'Flask APIs',
        'Flexbox layouts'
      ],
      description: "My first full-stack application featuring Auth0 authentication, role-based permissions, and menu management.",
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
      challenges: ['Learning mobile development',
        'Understanding Expo workflows',
        'Google Maps configuration',
        'Authentication setup',
        'Store publishing requirements'],
      features: ['Track restaurants and favorite dishes',
        'Upload and store dish photos',
        'Location search with Google Maps',
        'Secure user accounts',
        'Cloud-synced data'],
      lessonsLearned: ['React Native',
        'Expo ecosystem',
        'API security and permissions',
        'Supabase services',
        'Mobile UX design',
        'App deployment'],
      description: "A food tracking app for saving restaurants, dishes, ratings, and meal photos.",
      languages: [{ name: 'TypeScript', percentage: 99.5, color: '#3178c6' },
      { name: 'JavaScript', percentage: 0.5, color: '#f1e05a' }]
    },
    {
      title: 'AniRecommendation',
      images: ["assets/images/anirecommendation.png"],
      subTitle: 'Full Stack ML Python Desktop App',
      frameworks: 'FastAPI | PyQt6 | ML',
      challenges: ['Collecting large datasets from a remote API',
        'Cleaning and preparing data for ML models',
        'Generating and storing text embeddings',
        'Designing similarity calculations',
        'Connecting the desktop UI to the API'],
      features: ['Personalized anime recommendations',
        'Machine learning recommendation engine',
        'FastAPI REST API',
        'Local anime database',
        'PyQt6 desktop application'],
      lessonsLearned: ['Data preprocessing and cleaning',
        'K-Nearest Neighbors (KNN)',
        'Feature scaling and normalization',
        'Sentence embeddings',
        'FastAPI development',
        'Custom PyQt6 widgets'],
      description: "An anime recommendation system that combines machine learning, a FastAPI backend, and a PyQt6 desktop application to suggest new anime based on user-selected favorites.",
      languages: [{ name: 'Python', percentage: 100, color: '#3572a5' },]
    },
    {
      title: 'PowerLog',
      images: ["assets/images/powerlog.png"],
      subTitle: 'Personal Activity Logging App',
      frameworks: 'React Native | Expo',
      challenges: ['Designing a mobile-first user experience',
        'Managing local data persistence',
        'Organizing workout data by date',
        'Implementing theme switching',
        'Visualizing workout activity on a calendar'],
      features: ['Workout and exercise tracking',
        'Calendar-based workout history',
        'Local data storage',
        'Exercise indicators on calendar days',
        'Light and dark mode support'],
      lessonsLearned: ['Local mobile storage',
        'React Native state management',
        'Light and dark themes',
        'Expo development workflows',
        'Calendar-based UI design',
        'Development vs production builds'],
      description: "A lightweight workout tracking app designed to log exercises, sets, and progress locally on the device without requiring accounts or cloud services.",
      languages: [{ name: 'TypeScript', percentage: 97.6, color: '#3178c6' },
      { name: 'JavaScript', percentage: 2.4, color: '#f1e05a' }]
    },
    {
      title: 'Sales Full Stack',
      images: ["assets/images/salesapi.png"],
      subTitle: 'Controller Based API & Vue Frontend',
      frameworks: 'C# ASP.NET | Vue',
      challenges: ['Designing entity relationships',
        'Managing DTOs and data transfer',
        'Configuring CORS policies',
        'Connecting frontend and backend services',
        'Containerizing databases with Docker'],
      features: ['Customer and product management',
        'Sales tracking and reporting',
        'REST API endpoints',
        'CRUD operations from frontend',
        'PostgreSQL database integration'],
      lessonsLearned: ['Controller-based API design',
        'DTO patterns',
        'Dependency injection',
        'CORS configuration',
        'Docker and containers',
        'Vue services and routing'],
      description: "A full-stack sales management system built with ASP.NET Core, PostgreSQL, Docker, and Vue for managing customers, products, and sales.",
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
      challenges: ['Responsive layout design',
        'Complex CSS styling',
        'Animation implementation',
        'Accessibility improvements',
        'Cloudflare deployment configuration'],
      features: ['Responsive portfolio design',
        'Project showcase modals',
        'Interactive animations',
        'Accessibility enhancements',
        'Automated cloud deployment'],
      lessonsLearned: ['Angular fundamentals',
        'Dependency injection',
        'Accessibility practices',
        'HTML Canvas animations',
        'Git branching workflows',
        'CI/CD with Cloudflare'],
      description: "My personal portfolio website built with Angular to showcase projects, skills, and continuous growth while exploring UI/UX design, accessibility, animations, and deployment workflows.",
      languages: [{ name: 'HTML', percentage: 39.2, color: '#9e3b24' },
      { name: 'TypeScript', percentage: 37.7, color: '#3178c6' },
      { name: 'CSS', percentage: 21.6, color: '#663399' },
      { name: 'SCSS', percentage: 1.5, color: '#c6538c' },]
    },
  ];

  openModal(project: Project) {
    this.selectedProject = project;
    this.currentImage = 0;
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
