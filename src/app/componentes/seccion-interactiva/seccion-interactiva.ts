import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-seccion-interactiva',
  imports: [FormsModule, CommonModule],
  templateUrl: './seccion-interactiva.html',
  styleUrl: './seccion-interactiva.css',
})
export class SeccionInteractiva {
  // @Input: Recibe datos del componente PADRE
  @Input() titulo: string = '🎨 Sección Interactiva';
  @Input() colorInicial: string = '#333';

  // @Output: Envía eventos al componente PADRE
  @Output() saludoEnviado = new EventEmitter<string>();

  // Variables del componente
  nombreUsuario: string = '';
  cantidadCaracteres: number = 0;

  // Cuenta los caracteres del textarea
  contarCaracteres(event: Event) {
    const textarea = event.target as HTMLTextAreaElement;
    this.cantidadCaracteres = textarea.value.length;
  }

  // Envía el saludo al componente padre
  enviarSaludo() {
    if (this.nombreUsuario) {
      this.saludoEnviado.emit(this.nombreUsuario);
    } else {
      this.saludoEnviado.emit('Anónimo');
    }
  }
}
