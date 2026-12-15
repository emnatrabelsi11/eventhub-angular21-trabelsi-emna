import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [{ path: '**', component: NotFound }];
