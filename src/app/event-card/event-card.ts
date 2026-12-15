import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EventEntry } from '../event-list/events.data';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  event = input.required<EventEntry>();
  isFavorite = input(false);
  toggleFavorite = output<number>();

  onToggleFavorite() {
    this.toggleFavorite.emit(this.event().id);
  }
}
