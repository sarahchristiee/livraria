import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-filtro',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './filtro.component.html',
  styleUrls: ['./filtro.component.css']
})
export class FiltroComponent {
  filtrosLivros = { id: '', titulo: '', autor: '' };
  filtrosAutores = { nome: '', nacion: '' };

  resultadosLivros: any[] = [];
  resultadosAutores: any[] = [];

  carregandoLivros = false;
  carregandoAutores = false;

  constructor(private http: HttpClient) {}

  aplicarFiltroLivros() {
    this.carregandoLivros = true;
    let params = new HttpParams();

    Object.entries(this.filtrosLivros).forEach(([key, value]) => {
      if (value) params = params.set(key, value);
    });

    this.http.get<any[]>('/api/livros', { params }).subscribe({
      next: (data) => {
        this.resultadosLivros = data;
        this.carregandoLivros = false;
      },
      error: (err) => {
        console.error('Erro ao buscar livros:', err);
        this.carregandoLivros = false;
      }
    });
  }

  limparFiltroLivros() {
    this.filtrosLivros = { id: '', titulo: '', autor: '' };
    this.resultadosLivros = [];
  }

  aplicarFiltroAutores() {
    this.carregandoAutores = true;
    let params = new HttpParams();

    Object.entries(this.filtrosAutores).forEach(([key, value]) => {
      if (value) params = params.set(key, value);
    });

    this.http.get<any[]>('/api/autores', { params }).subscribe({
      next: (data) => {
        this.resultadosAutores = data;
        this.carregandoAutores = false;
      },
      error: (err) => {
        console.error('Erro ao buscar autores:', err);
        this.carregandoAutores = false;
      }
    });
  }

  limparFiltroAutores() {
    this.filtrosAutores = { nome: '', nacion: '' };
    this.resultadosAutores = [];
  }
}
