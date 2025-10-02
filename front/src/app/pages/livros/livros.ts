import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LivrosService } from '../../services/livros.services';
import { Livro } from '../../models/livros';
import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-livros',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './livros.html',
  styleUrl: './livros.css'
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
        console.log(data)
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