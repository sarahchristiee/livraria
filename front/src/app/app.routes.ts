import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AutoresPage } from './pages/authors/authors.components';
import { LivrosPage } from './pages/livros/livros';     
import { EditorasPage } from './pages/editoras/editoras';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', component: HomeComponent},
    {path: 'autores', component: AutoresPage},
    { path: 'livros', component: LivrosPage },
    { path: 'editoras', component: EditorasPage }
];
