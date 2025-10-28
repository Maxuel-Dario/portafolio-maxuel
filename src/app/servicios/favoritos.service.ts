import { Injectable } from '@angular/core';
import { Favorito } from '../modelos/favorito';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {
  
  obtenerFavoritos(): Favorito[] {
    return [
      {
        emoji: '🍲',
        titulo: 'Comida Favorita',
        descripcion: 'Mi comida favorita es el Pollo a la plancha, un plato que me encanta por su sabor único.',
        destacado: false
      },
      {
        emoji: '⚽',
        titulo: 'Actividad',
        descripcion: 'Me gusta mucho jugar Clash Royale, un juego de estrategia y también aprender sobre nuevas tecnologías.',
        destacado: false
      },
      {
        emoji: '🎯',
        titulo: 'Pasatiempos',
        descripcion: '',
        destacado: false,
        pasatiempos: [
          '🎶 Escuchar música',
          '🎮 Jugar videojuegos',
          '📘 Leer y aprender cómo facilitar la forma de programar',
          '🔌 Practicar el programar con ayuda de la IA'
        ]
      },
      {
        emoji: '🚀',
        titulo: 'Metas',
        descripcion: 'Mis metas son seguir creciendo en el área de programación e ingeniería, pasar el curso con el queridísimo ING Ivan (no me jale profe 🙏).',
        destacado: true
      }
    ];
  }
}
