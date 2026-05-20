import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { CharacterService } from '../core/services/character.service';
import * as CharacterActions from './characters.actions';

@Injectable()
export class CharacterEffects {
  private actions$ = inject(Actions);
  private characterService = inject(CharacterService);

  loadCharacters$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CharacterActions.loadCharacters),
      mergeMap(() => this.characterService.getCharacters()
        .pipe(
          map(response => CharacterActions.loadCharactersSuccess({ characters: response.results })),
          catchError(error => of(CharacterActions.loadCharactersFailure({ error: error.message })))
        )
      )
    )
  );
}
