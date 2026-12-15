import { createReducer, on } from '@ngrx/store';
import { Juego } from './juego.model';
import {
  agregarJuego,
  eliminarJuego,
  votarPositivo,
  votarNegativo
} from './juego.actions';

export const estadoInicial: Juego[] = [
  { id: 1, titulo: 'The Legend of Zelda', genero: 'Aventura', votos: 5 },
  { id: 2, titulo: 'Hollow Knight', genero: 'Metroidvania', votos: 3 }
];

export const juegoReducer = createReducer(
  estadoInicial,
  on(agregarJuego, (state, { juego }) => [...state, juego]),
  on(eliminarJuego, (state, { id }) => state.filter(j => j.id !== id)),
  on(votarPositivo, (state, { id }) =>
    state.map(j => (j.id === id ? { ...j, votos: j.votos + 1 } : j))
  ),
  on(votarNegativo, (state, { id }) =>
    state.map(j => (j.id === id ? { ...j, votos: j.votos - 1 } : j))
  )
);