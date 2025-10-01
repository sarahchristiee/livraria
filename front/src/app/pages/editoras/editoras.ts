// src/app/pages/editoras/editoras.component.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EditorasService } from '../../services/editoras.services';
import { Editora } from '../../models/editoras';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-editoras',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="max-w-[900px] mx-auto p-4 sm:p-6 lg:p-8">
      <h1 class="text-3xl sm:text-4xl font-bold mb-6 text-purple-700">Editoras</h1>

      @if (carregando()) {
        <p class="text-center text-gray-500">Carregando...</p>
      } @else if (erro()) {
        <p class="text-center text-red-600 font-medium">{{ erro() }}</p>
      } @else {
        <ul class="list-disc pl-5 space-y-4">
          @for (e of editoras(); track e.id) {
            <li class="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
              <strong class="text-xl font-semibold text-gray-800">{{ e.editora }}</strong>
              <p class="text-sm text-gray-600">CNPJ: {{ e.cnpj }}</p>
              <p class="text-sm text-gray-600">Endereço: {{ e.endereco }}</p>
              <p class="text-sm text-gray-600">Telefone: {{ e.telefone }}</p>
              <p class="text-sm text-gray-600">Email: {{ e.email }}</p>
              <p class="text-sm text-gray-600">Site: {{ e.site }}</p>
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
export class EditorasPage {
  private svc = inject(EditorasService);
  private auth = inject(AuthService);
  editoras = signal<Editora[]>([]);
  carregando = signal(true);
  erro = signal<string | null>(null);

  constructor() {
    console.log("Token de acesso: ", this.auth.token());

    this.svc.listar().subscribe({
      next: (data) => {
        this.editoras.set(data);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Falha ao carregar editoras');
        this.carregando.set(false);
      }
    });
  }
}
