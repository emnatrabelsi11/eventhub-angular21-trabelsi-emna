import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EventDetails } from './event-details';

describe('EventDetails', () => {
  let component: EventDetails;
  let fixture: ComponentFixture<EventDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetails],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventDetails);
    fixture.componentRef.setInput('id', '1');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display a message when the id does not exist', async () => {
    fixture.componentRef.setInput('id', '99');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Événement introuvable');
  });

  it('should add then remove the event from favorites', () => {
    component.onFavoriteToggle(1);
    expect(component.isFavorite()).toBe(true);
    component.onFavoriteToggle(1);
    expect(component.isFavorite()).toBe(false);
  });
});
