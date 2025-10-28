import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Favorito } from '../../modelos/favorito';
import { FavoritosService } from '../../servicios/favoritos.service';
import { MayusculasPipe } from '../../pipes/mayusculas-pipe';

@Component({
  selector: 'app-mis-cosas-favoritas',
  imports: [CommonModule, FormsModule, MayusculasPipe],
  templateUrl: './mis-cosas-favoritas.html',
  styleUrl: './mis-cosas-favoritas.css',
})
export class MisCosasFavoritas {
  favoritos: Favorito[] = [];
  mostrarContenido: boolean = true;

  constructor(private favoritosService: FavoritosService) {
    this.favoritos = this.favoritosService.obtenerFavoritos();
  }

  toggleContenido() {
    this.mostrarContenido = !this.mostrarContenido;
  }
}
