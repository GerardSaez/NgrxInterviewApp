import { Component, signal } from '@angular/core';
import { CharactersListComponent } from './features/characters/characters-list.component';

@Component({
  selector: 'app-root',
  imports: [CharactersListComponent],
  template: `<app-characters-list></app-characters-list>`,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('NgrxInterviewApp');
}
