import { Routes } from '@angular/router';
import { UsuarioList } from './usuario-list/usuario-list';
import { UsuarioDetailComponent } from './usuario-detail-component/usuario-detail-component';

export const routes: Routes = [
    {path: '', component: UsuarioList, pathMatch: 'full'},
    {path: 'lista-usuarios', component: UsuarioList},
    {path: 'detalle-usuario/:id', component: UsuarioDetailComponent}
];
