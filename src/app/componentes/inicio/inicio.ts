import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  cargando: boolean = true;

  // Función que simula una operación asincrónica con Promise
  cargarDatosAsync(): Promise<void> {
    return new Promise((resolve) => {
      console.log("Simulando carga de datos...");
      setTimeout(() => {
        console.log("Datos cargados correctamente");
        resolve();
      }, 2000); // Simula 2 segundos de espera
    });
  }

  // Uso de async/await para esperar la carga
  async ngOnInit() {
    await this.cargarDatosAsync();
    this.cargando = false; // Una vez que termina la promesa
  }
}
