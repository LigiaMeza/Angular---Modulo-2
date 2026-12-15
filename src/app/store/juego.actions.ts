import { createAction, props } from '@ngrx/store';
import { Juego } from './juego.model';

export const agregarJuego = createAction(
  '[Juegos] Agregar Juego',
  props<{ juego: Juego }>()
);

export const eliminarJuego = createAction(
  '[Juegos] Eliminar Juego',
  props<{ id: number }>()
);

export const votarPositivo = createAction(
  '[Juegos] Votar Positivo',
  props<{ id: number }>()
);

export const votarNegativo = createAction(
  '[Juegos] Votar Negativo',
  props<{ id: number }>()
);