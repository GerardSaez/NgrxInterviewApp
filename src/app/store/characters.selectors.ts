import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CharacterState } from './characters.reducer';

export const selectCharacterState = createFeatureSelector<CharacterState>('characters');

export const selectAllCharacters = createSelector(
  selectCharacterState,
  (state: CharacterState) => state.characters
);

export const selectCharactersLoading = createSelector(
  selectCharacterState,
  (state: CharacterState) => state.loading
);

export const selectCharactersError = createSelector(
  selectCharacterState,
  (state: CharacterState) => state.error
);
