import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventCard } from '../event-card/event-card';
import { CATEGORIES, EVENTS_DATA, FAVORITES } from './events.data';

@Component({
  selector: 'app-event-list',
  imports: [EventCard, FormsModule],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  categories = CATEGORIES;

  events = signal(EVENTS_DATA);
  selectedCategory = signal('Tous');
  searchText = signal('');
  sortBy = signal('date');
  favorites = FAVORITES;

  favoritesCount = computed(() => this.favorites().length);

  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const text = this.searchText().trim().toLowerCase();
    return this.events()
      .filter((e) => category === 'Tous' || e.category === category)
      .filter((e) => e.title.toLowerCase().includes(text))
      .sort((a, b) =>
        this.sortBy() === 'price' ? a.price - b.price : a.date.localeCompare(b.date),
      );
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
