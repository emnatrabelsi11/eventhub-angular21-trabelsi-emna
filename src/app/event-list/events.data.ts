import { signal } from '@angular/core';

export interface EventEntry {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS_DATA: EventEntry[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-16',
    place: 'Campus, salle B12',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'Découverte de TypeScript : types, interfaces, classes et génériques, avec des exercices pratiques. Apportez votre ordinateur.',
  },
  {
    id: 2,
    title: 'Atelier Photographie',
    category: 'Atelier',
    date: '2027-01-30',
    place: 'Maison des associations',
    price: 15,
    imageUrl: 'assets/photo.svg',
    description:
      'Apprenez à régler la lumière, la vitesse et la profondeur de champ, puis mettez la théorie en pratique lors d’une sortie.',
  },
  {
    id: 3,
    title: 'Conférence Intelligence Artificielle',
    category: 'Conférence',
    date: '2027-02-10',
    place: 'Grand amphithéâtre',
    price: 0,
    imageUrl: 'assets/ia.svg',
    description:
      'Des intervenants présentent les usages actuels de l’intelligence artificielle, ses limites et les métiers associés.',
  },
  {
    id: 4,
    title: 'Conférence Cybersécurité',
    category: 'Conférence',
    date: '2027-02-24',
    place: 'Amphithéâtre A',
    price: 10,
    imageUrl: 'assets/securite.svg',
    description:
      'Comprendre les attaques les plus courantes et adopter les bons réflexes pour protéger ses comptes et ses données.',
  },
  {
    id: 5,
    title: 'Tournoi de football',
    category: 'Sport',
    date: '2027-03-06',
    place: 'Stade universitaire',
    price: 5,
    imageUrl: 'assets/football.svg',
    description:
      'Tournoi à sept ouvert à tous les niveaux. Constituez votre équipe ou inscrivez-vous seul pour rejoindre un groupe.',
  },
  {
    id: 6,
    title: 'Course solidaire 5 km',
    category: 'Sport',
    date: '2027-03-21',
    place: 'Parc de la ville',
    price: 20,
    imageUrl: 'assets/course.svg',
    description:
      'Une course conviviale de 5 km. Les bénéfices des inscriptions sont reversés à une action solidaire de l’association.',
  },
];

// « Rencontre » n'a pas encore d'événement : ce filtre permet de voir le cas @empty
export const CATEGORIES = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre'];

// Identifiants des favoris. Le Signal est déclaré ici, et non dans EventList,
// pour que les favoris soient conservés quand on change de page.
export const FAVORITES = signal<number[]>(
  JSON.parse(localStorage.getItem('favorites') ?? '[]'),
);
