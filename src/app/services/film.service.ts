import { computed, Injectable, signal } from '@angular/core';
import { INITIAL_FILMS } from '../data/films.data';
import type { Film } from '../models/film.model';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private readonly filmsSignal = signal<Film[]>(structuredClone(INITIAL_FILMS));

  readonly films = this.filmsSignal.asReadonly();

  readonly favorites = computed(() => this.filmsSignal().filter((f) => f.isFavorite));

  getById(id: number): Film | undefined {
    return this.filmsSignal().find((f) => f.id === id);
  }

  toggleFavorite(id: number): void {
    this.filmsSignal.update((list) =>
      list.map((f) => (f.id === id ? { ...f, isFavorite: !f.isFavorite } : f)),
    );
  }
}
