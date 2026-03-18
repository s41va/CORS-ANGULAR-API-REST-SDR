import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Login } from './features/login/login';
import { Regions } from './features/regions/regions';
import { Forbidden } from './features/forbidden/forbidden';
import { Error404 } from './features/error404/error404';
import { authGuard } from './core/guards/auth-guard';
import { RegionDetailComponent } from './features/region-detail/region-detail';
import { RegionCreateComponent } from './features/region-create/region-create';
import { RegionEditComponent } from './features/region-edit/region-edit';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',           // evita que '' capture todo
    component: Home, // Ruta inicial
  },
  {
    path: 'login',
    component: Login, // Página de inicio de sesión
  },
  {
    path: 'regions',
    component: Regions, // Página protegida (si luego añades guard)
    canActivate: [authGuard],
    },
    {
        path: 'regions/new',
        component: RegionCreateComponent,
        canActivate: [authGuard]
    },
    {
        path:'regions/:id',
        component:RegionDetailComponent,
        canActivate: [authGuard]
    },
    {
        path: 'region/:id/edit',
        component: RegionEditComponent,
        canActivate:[authGuard]
    },
  {
    path: 'forbidden',
    component: Forbidden, // Página 403
  },
  {
    path: '**',
    component: Error404, // Ruta comodín 404
  },
];

