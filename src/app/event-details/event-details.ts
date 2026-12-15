import { Component, computed, input } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTS_DATA } from '../event-list/events.data';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  // Rempli par le paramètre :id de la route grâce à withComponentInputBinding()
  id = input.required<string>();

  event = computed(() => EVENTS_DATA.find((e) => e.id === Number(this.id())));
}
