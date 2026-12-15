import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { App } from './app';
import { JuegoForm } from './juego-form/juego-form';
import { JuegoList } from './juego-list/juego-list';
import { juegoReducer } from './store/juego.reducer';

const routes: Routes = [
  { path: '', redirectTo: 'juegos', pathMatch: 'full' },
  { path: 'juegos', component: JuegoList }
];

@NgModule({
  declarations: [
    App,
    JuegoForm,
    JuegoList
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ juegos: juegoReducer })
  ],
  bootstrap: [App]
})
export class AppModule {}