import { Component, EventEmitter, Output } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { Juego } from '../store/juego.model';

export function minCaracteresPersonalizado(limite: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const texto = (control.value || '').trim();
    if (texto.length > 0 && texto.length < limite) {
      return { minCaracteres: { requerido: limite, actual: texto.length } };
    }
    return null;
  };
}

@Component({
  selector: 'app-juego-form',
  standalone: false,
  templateUrl: './juego-form.html',
  styleUrl: './juego-form.css'
})
export class JuegoForm {
  @Output() juegoAgregado = new EventEmitter<Juego>();

  formJuego: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formJuego = this.fb.group({
      titulo: ['', [Validators.required, minCaracteresPersonalizado(3)]],
      genero: ['', [Validators.required]]
    });
  }

  guardar(): void {
    if (this.formJuego.valid) {
      const nuevoJuego: Juego = {
        id: Date.now(),
        titulo: this.formJuego.value.titulo,
        genero: this.formJuego.value.genero,
        votos: 0
      };
      this.juegoAgregado.emit(nuevoJuego);
      this.formJuego.reset();
    }
  }
}
