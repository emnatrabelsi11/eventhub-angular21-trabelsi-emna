import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EventList } from './event-list';

describe('EventList', () => {
  let component: EventList;
  let fixture: ComponentFixture<EventList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventList],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter events by category', () => {
    component.onCategoryChange('Sport');
    expect(component.filteredEvents().length).toBe(2);
  });

  it('should display a message when the list is empty', async () => {
    component.onCategoryChange('Rencontre');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Aucun événement disponible');
  });

  it('should add then remove a favorite', () => {
    component.onFavoriteToggle(1);
    expect(component.favoritesCount()).toBe(1);
    component.onFavoriteToggle(1);
    expect(component.favoritesCount()).toBe(0);
  });

  it('should search events by title', () => {
    component.searchText.set('football');
    expect(component.filteredEvents().map((e) => e.id)).toEqual([5]);
  });

  it('should sort events by price', () => {
    component.sortBy.set('price');
    expect(component.filteredEvents().map((e) => e.price)).toEqual([0, 0, 5, 10, 15, 20]);
  });

  it('should display only the favorites', () => {
    component.onFavoriteToggle(3);
    component.toggleOnlyFavorites();
    expect(component.filteredEvents().map((e) => e.id)).toEqual([3]);
    component.onFavoriteToggle(3);
  });
});
