import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: 'inicio',
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
    },
    {
        path: '**',
        pathMatch: 'full',
        redirectTo: 'inicio'
    }

]