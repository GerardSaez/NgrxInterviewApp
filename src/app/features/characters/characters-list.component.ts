import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { loadCharacters } from '../../store/characters.actions';
import { selectAllCharacters, selectCharactersLoading, selectCharactersError } from '../../store/characters.selectors';

@Component({
  selector: 'app-characters-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Personajes de Rick and Morty</h2>

      <div *ngIf="loading$ | async" class="loading">
        Cargando personajes...
      </div>

      <div *ngIf="error$ | async as error" class="error">
        Error: {{ error }}
      </div>

      <div class="grid" *ngIf="!(loading$ | async)">
        <div class="card" *ngFor="let char of characters$ | async">
          <img [src]="char.image" [alt]="char.name">
          <h3>{{ char.name }}</h3>
          <p>Status: {{ char.status }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; font-family: sans-serif; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
    .card { border: 1px solid #ccc; border-radius: 8px; padding: 10px; text-align: center; }
    .card img { width: 100%; border-radius: 8px; }
    .loading { color: blue; font-weight: bold; }
    .error { color: red; font-weight: bold; }
  `]
})
export class CharactersListComponent implements OnInit {
  private store = inject(Store);

  characters$ = this.store.select(selectAllCharacters);
  loading$ = this.store.select(selectCharactersLoading);
  error$ = this.store.select(selectCharactersError);

  ngOnInit() {
    this.store.dispatch(loadCharacters());
  }
}
