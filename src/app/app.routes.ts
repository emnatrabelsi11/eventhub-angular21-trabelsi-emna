import { Routes } from '@angular/router';
import { EventList } from './event-list/event-list';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList },
  { path: '**', component: NotFound },
];
