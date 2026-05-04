import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';
import { FilmCardComponent } from '../../components/film-card/film-card.component';
import { AutofocusDirective } from '../../directives/autofocus.directive';
import type { BreadcrumbItem } from '../../models/breadcrumb.model';
import { FilmService } from '../../services/film.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AutofocusDirective, BreadcrumbsComponent, FilmCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly filmService = inject(FilmService);
  private readonly router = inject(Router);

  protected readonly breadcrumbItems: BreadcrumbItem[] = [{ label: 'Home' }];

  protected readonly searchQuery = signal('');

  protected readonly filteredFilms = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const list = this.filmService.films();
    if (q.length === 0) {
      return list;
    }
    return list.filter((f) => f.title.toLowerCase().includes(q));
  });

  protected onSearchInput(event: Event): void {
    const el = event.target as HTMLInputElement;
    this.searchQuery.set(el.value);
  }

  protected onToggleFavorite(id: number): void {
    this.filmService.toggleFavorite(id);
  }

  protected onOpenDetails(id: number): void {
    void this.router.navigate(['/film', id]);
  }
}
