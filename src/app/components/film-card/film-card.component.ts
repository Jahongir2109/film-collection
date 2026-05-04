import { Component, input, output } from '@angular/core';
import type { Film } from '../../models/film.model';

@Component({
  selector: 'app-film-card',
  standalone: true,
  templateUrl: './film-card.component.html',
  styleUrl: './film-card.component.scss',
})
export class FilmCardComponent {
  readonly film = input.required<Film>();

  readonly favoriteToggled = output<number>();
  readonly openDetails = output<number>();

  protected onCardClick(): void {
    this.openDetails.emit(this.film().id);
  }

  protected onFavoriteClick(event: Event): void {
    event.stopPropagation();
    this.favoriteToggled.emit(this.film().id);
  }
}
