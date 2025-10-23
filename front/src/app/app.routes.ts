import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AutoresPage } from './pages/authors/authors.components';
import { LivrosPage } from './pages/livros/livros';     
import { EditorasPage } from './pages/editoras/editoras';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './auth.guard';
import { FiltroComponent } from './pages/filtro/filtro.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'login', component: LoginComponent},
    {path: 'home', component: HomeComponent},
    {path: 'autores', component: AutoresPage},
    {path: 'livros', component: LivrosPage },
    {path: 'editoras', component: EditorasPage },
    {path: 'filtro', component: FiltroComponent },
    {path: 'pesquisas', component: LivrosPage, canActivate: [authGuard]},
];
