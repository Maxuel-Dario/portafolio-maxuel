import { Routes } from '@angular/router';
import { Inicio } from './componentes/inicio/inicio';
import { SobreMi } from './componentes/sobre-mi/sobre-mi';
import { MisCosasFavoritas } from './componentes/mis-cosas-favoritas/mis-cosas-favoritas';

export const routes: Routes = [
    {path: '', component: Inicio, title:'Inicio'},
    {path: 'sobre-mi', component: SobreMi, title:'Sobre Mi'},
    {path: 'mis-cosas-favoritas', component: MisCosasFavoritas, title:'Mis Cosas Favoritas'},
];