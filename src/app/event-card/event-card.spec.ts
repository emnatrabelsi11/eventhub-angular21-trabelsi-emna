import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EventCard } from './event-card';
import { EVENTS_DATA } from '../event-list/events.data';

describe('EventCard', () => {
  let component: EventCard;
  let fixture: ComponentFixture<EventCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventCard);
    fixture.componentRef.setInput('event', EVENTS_DATA[0]);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the event id when the favorite button is clicked', () => {
    let emittedId = 0;
    component.toggleFavorite.subscribe((id) => (emittedId = id));
    fixture.nativeElement.querySelector('button').click();
    expect(emittedId).toBe(1);
  });
});
