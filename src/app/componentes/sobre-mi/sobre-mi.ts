import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeccionInteractiva } from '../seccion-interactiva/seccion-interactiva';

@Component({
  selector: 'app-sobre-mi',
  imports: [CommonModule, FormsModule, SeccionInteractiva],
  templateUrl: './sobre-mi.html',
  styleUrl: './sobre-mi.css',
})
export class SobreMi {
  tituloParaHijo: string = '🎨 Sección Interactiva (Componente Hijo)';
  colorParaHijo: string = '#000';

  mensajeDelHijo: string = '';
  mostrarMensajePadre: boolean = false;

  recibirSaludo(nombre: string) {
    this.mensajeDelHijo = `¡Hola ${nombre}! Este mensaje llegó desde el componente hijo 🎉`;
    this.mostrarMensajePadre = true; // mostrar el mensaje
  }

  cerrarMensaje() {
    this.mostrarMensajePadre = false; // ocultar el mensaje
  }
}
