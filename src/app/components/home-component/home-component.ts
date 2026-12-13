import { Component } from '@angular/core';
import { IconTrack } from '../icon-track/icon-track';
import { CommonModule } from '@angular/common';
import { Projects } from '../project/projects';
import { About } from '../about/about';

@Component({
  imports: [IconTrack, CommonModule, Projects, About],
  selector: 'app-home-component',
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})

export class HomeComponent {
  private languages = ['Python', 'C#', 'C++', 'Java', 'Javascript', 'Typescript', 'CSS', 'SCSS', 'Html', 'SQL'];
  private frameworks = ['Angular', 'Vue', 'React Native', '.NET', 'ASP.NET', 'Django', 'Flask'];
  private toolsPlatforms = ['Git', 'Github', 'Azure', 'SQL Server', 'PostgreSQL', 'Postman', 'VS Code', 'Cloudflare', 'Expo', 'Docker', 'Power Platforms'];

  private showWarning = false;
  showMore = false;
  openWebsite(url: string): void {
    window.open(url, '_blank');
  }

  closeWarning(): void {
    this.showWarning = false;
  }

  moreToggle(): void {
    this.showMore = !this.showMore;
  }
}
