import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sobre-mi',
  imports: [CommonModule, FormsModule],
  templateUrl: './sobre-mi.html',
  styleUrl: './sobre-mi.css',
})
export class SobreMi {
  // Variables
  nombreUsuario: string = '';
  colorTitulo: string = '#333';
  cantidadCaracteres: number = 0;

  // Método 1: Cambia el color del título
  cambiarColor() {
    this.colorTitulo = this.colorTitulo === '#333' ? '#3b82f6' : '#333';
  }

  // Método 2: Cuenta los caracteres del textarea
  contarCaracteres(event: Event) {
    const textarea = event.target as HTMLTextAreaElement;
    this.cantidadCaracteres = textarea.value.length;
  }
}
