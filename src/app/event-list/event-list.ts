import { Component, computed, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { CATEGORIES, EVENTS_DATA, FAVORITES } from './events.data';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  categories = CATEGORIES;

  events = signal(EVENTS_DATA);
  selectedCategory = signal('Tous');
  favorites = FAVORITES;

  favoritesCount = computed(() => this.favorites().length);

  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'Tous'
      ? this.events()
      : this.events().filter((e) => e.category === category);
  });

  onCategoryChange(category: string) {
    this.selectedCategory.set(category);
  }

  isFavorite(id: number) {
    return this.favorites().includes(id);
  }

  onFavoriteToggle(id: number) {
    this.favorites.update((list) =>
      list.includes(id) ? list.filter((f) => f !== id) : [...list, id],
    );
  }
}
