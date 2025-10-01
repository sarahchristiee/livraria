// src/app/models/livro.ts
import { Autor } from './autor';
import { Editora } from './editoras';

export interface Livro {
  id: number;
  titulo: string;
  subtitulo?: string;
  autor: Autor;       // Django retorna objeto ou ID dependendo do serializer
  editora: Editora;   // idem
  isbn?: string;
  descricao?: string;
  idioma?: string;
  ano?: number;
  paginas?: number;
  preco?: number;
  estoque?: number;
  desconto?: number;
  disponivel?: boolean;
  dimensoes?: string;
  peso?: number;
}
