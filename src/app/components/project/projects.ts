import { Component } from '@angular/core';
import { LanguageBar } from '../language-bar/language-bar';
import { CommonModule } from '@angular/common';


@Component({
  imports: [LanguageBar, CommonModule],
  standalone: true,
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  isModalOpen = false;
  modalTitle = '';
  modalContent = '';

  openModal(title:string, content:string){
    this.modalTitle = title;
    this.modalContent = content;
    this.isModalOpen = true;
  }

  closeModal(){
    this.isModalOpen = false;
  }
}
