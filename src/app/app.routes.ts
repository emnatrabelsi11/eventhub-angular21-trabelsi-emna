import { Routes } from '@angular/router';
import { EventList } from './event-list/event-list';
import { EventDetails } from './event-details/event-details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList, title: 'Événements | EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Détails | EventHub' },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((c) => c.About),
    title: 'À propos | EventHub',
  },
  { path: '**', component: NotFound, title: 'Page introuvable | EventHub' },
];
