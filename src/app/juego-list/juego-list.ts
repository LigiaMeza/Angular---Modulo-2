import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Juego } from '../store/juego.model';
import {
  agregarJuego,
  eliminarJuego,
  votarPositivo,
  votarNegativo
} from '../store/juego.actions';

@Component({
  selector: 'app-juego-list',
  standalone: false,
  templateUrl: './juego-list.html',
  styleUrl: './juego-list.css'
})
export class JuegoList {
  juegos$: Observable<Juego[]>;

  constructor(private store: Store<{ juegos: Juego[] }>) {
    this.juegos$ = this.store.select('juegos');
  }

  recibirJuego(nuevoJuego: Juego): void {
    this.store.dispatch(agregarJuego({ juego: nuevoJuego }));
  }

  borrar(id: number): void {
    this.store.dispatch(eliminarJuego({ id }));
  }

  sumarVoto(id: number): void {
    this.store.dispatch(votarPositivo({ id }));
  }

  restarVoto(id: number): void {
    this.store.dispatch(votarNegativo({ id }));
  }
}