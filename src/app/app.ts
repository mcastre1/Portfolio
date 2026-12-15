import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { EmberBackground } from './components/ember-background/ember-background';
import { MatIcon, MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterOutlet, Navbar, EmberBackground, MatIconModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('portfolio');
  showToTopButton = false;

  @HostListener('window:scroll')
  onScroll() {
    this.showToTopButton = window.scrollY > 750;
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
