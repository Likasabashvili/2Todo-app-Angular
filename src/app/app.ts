import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(public todoService: TodoService) {}

  theme = '💜';

  selectTheme(theme: string) {
    this.theme = theme;
  }

  selectedTheme() {
    return this.theme;
  }

  @HostBinding('class')
  get themeClass() {
    if (this.theme === '💜') return 'theme-purple';
    if (this.theme === '🩵') return 'theme-blue';
    if (this.theme === '🩷') return 'theme-pink';
    return '';
  }
}
