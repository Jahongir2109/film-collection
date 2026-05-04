import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { FilmDetailComponent } from './pages/film-detail/film-detail.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'film/:id', component: FilmDetailComponent },
  { path: '**', redirectTo: '' },
];
