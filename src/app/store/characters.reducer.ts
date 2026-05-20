import { createReducer, on } from '@ngrx/store';
import { Character } from '../core/models/character.model';
import * as CharacterActions from './characters.actions';

export interface CharacterState {
  characters: Character[];
  loading: boolean;
  error: string | null;
}

export const initialState: CharacterState = {
  characters: [],
  loading: false,
  error: null
};

export const charactersReducer = createReducer(
  initialState,
  on(CharacterActions.loadCharacters, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(CharacterActions.loadCharactersSuccess, (state, { characters }) => ({
    ...state,
    characters,
    loading: false
  })),
  on(CharacterActions.loadCharactersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
