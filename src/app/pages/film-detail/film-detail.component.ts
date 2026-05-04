import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';
import type { BreadcrumbItem } from '../../models/breadcrumb.model';
import { DurationPipe } from '../../pipes/duration.pipe';
import { FilmService } from '../../services/film.service';

@Component({
  selector: 'app-film-detail',
  standalone: true,
  imports: [BreadcrumbsComponent, DurationPipe, RouterLink],
  templateUrl: './film-detail.component.html',
  styleUrl: './film-detail.component.scss',
})
export class FilmDetailComponent {
  private readonly filmService = inject(FilmService);

  /** Route param `film/:id` → input via `withComponentInputBinding` */
  readonly id = input(0, { transform: numberAttribute });

  protected readonly film = computed(() => {
    const id = this.id();
    if (id == null || Number.isNaN(id) || id <= 0) {
      return undefined;
    }
    return this.filmService.getById(id);
  });

  protected readonly breadcrumbItems = computed<BreadcrumbItem[]>(() => {
    const f = this.film();
    if (!f) {
      return [{ label: 'Home', path: '/' }, { label: 'Not found' }];
    }
    return [{ label: 'Home', path: '/' }, { label: f.title }];
  });
}
