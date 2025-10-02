import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AutoresService } from '../../services/autores.services';
import { Autor } from '../../models/autor';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './authors.components.html',
  styleUrl: './authors.css'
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