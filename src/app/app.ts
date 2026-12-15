import { Component, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { FAVORITES } from './event-list/events.data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    // Enregistre les favoris dans le navigateur à chaque modification
    effect(() => {
      localStorage.setItem('favorites', JSON.stringify(FAVORITES()));
    });
  }
}
