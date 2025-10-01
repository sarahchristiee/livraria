import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AutoresService } from '../../services/autores.services';
import { Autor } from '../../models/autor';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="max-w-[900px] mx-auto p-4 sm:p-6 lg:p-8">
      <h1 class="text-3xl sm:text-4xl font-bold mb-6 text-purple-700">Autores</h1>

      @if (carregando()) {
        <p class="text-center text-gray-500">Carregando...</p>
      } @else if (erro()) {
        <p class="text-center text-red-600 font-medium">{{ erro() }}</p>
      } @else {
        <ul class="list-disc pl-5 space-y-4">
          @for (a of autores(); track a.id) {
            <li class="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
              <div class="flex flex-col sm:flex-row sm:items-baseline sm:gap-2 mb-1">
                <strong class="text-xl font-semibold text-gray-800">{{ a.nome }} {{ a.sobrenome }}</strong>
                @if (a.nacion) {
                  <em class="text-sm text-gray-500">• {{ a.nacion }}</em>
                }
                @if (a.data_nasc) {
                  <span class="text-sm text-gray-500 whitespace-nowrap">({{ a.data_nasc }})</span>
                }
              </div>
              @if (a.biogra) {
                <p class="text-gray-600 text-sm mt-2 leading-relaxed">{{ a.biogra }}</p>
              }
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
export class AutoresPage {
  private svc = inject(AutoresService);
  private auth = inject(AuthService);
  autores = signal<Autor[]>([]);
  carregando = signal(true);
  erro = signal<string | null>(null);

  constructor() {
    console.log("Token de acesso: ", this.auth.token());

    this.svc.listar().subscribe({
      next: (data) => {
        this.autores.set(data);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Falha ao carregar autores');
        this.carregando.set(false);
      }
    });
  }
}