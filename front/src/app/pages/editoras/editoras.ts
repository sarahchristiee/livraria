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
  templateUrl: './editoras.html',
  styleUrl: './editoras.css'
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
