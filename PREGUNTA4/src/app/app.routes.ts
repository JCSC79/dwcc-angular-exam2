import { Routes } from '@angular/router';
import { GraficaComponent } from './grafica/grafica.component';

// ✅ ITEM 1: Definir rutas en app.routes.ts
// Definimos a ruta '/grafica' cun parámetro :x e :y na URL
// Cando se navega a /grafica/50/100, grafica pode ler x=50 e y=100
export const routes: Routes = [
  { path: 'grafica/:x/:y', component: GraficaComponent }
];
