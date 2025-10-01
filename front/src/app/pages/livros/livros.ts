import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LivrosService } from '../../services/livros.services';
import { Livro } from '../../models/livros';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-livros',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="max-w-[900px] mx-auto p-4 sm:p-6 lg:p-8">
    <h1 class="text-3xl sm:text-4xl font-bold mb-6 text-purple-700">Livros</h1>

    @if (carregando()) {
      <p class="text-center text-gray-500">Carregando...</p>
    } @else if (erro()) {
      <p class="text-center text-red-600 font-medium">{{ erro() }}</p>
    } @else {
      <ul class="list-disc pl-5 space-y-4">
        @for (l of livros(); track l.id) {
          <li class="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
            <strong class="text-xl font-semibold text-gray-800">{{ l.titulo }}</strong>
            @if (l.subtitulo) {
              <p class="text-sm text-gray-600 italic">{{ l.subtitulo }}</p>
            }
            <p class="text-sm text-gray-600">Autor: {{ l.autor.nome }}</p>
            <p class="text-sm text-gray-600">Editora: {{ l.editora.editora }}</p>
            @if (l.ano) {
              <span class="text-sm text-gray-500">({{ l.ano }})</span>
            }
            <p class="text-sm text-gray-600">Idioma: {{ l.idioma }}</p>
            <p class="text-sm text-gray-600">Preço: R$ {{ l.preco }}</p>
          </li>
        }
      </ul>
    }

    <nav class="mt-8 text-center">
      <a routerLink="/" class="text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-200">
        ← Voltar ao início
      </a>
    </nav>
  </section>

  `
})
export class LivrosPage {
  private svc = inject(LivrosService);
  private auth = inject(AuthService);
  livros = signal<Livro[]>([]);
  carregando = signal(true);
  erro = signal<string | null>(null);

  constructor() {
    console.log("Token de acesso: ", this.auth.token());

    this.svc.listar().subscribe({
      next: (data) => {
        this.livros.set(data);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Falha ao carregar livros');
        this.carregando.set(false);
      }
    });
  }
}