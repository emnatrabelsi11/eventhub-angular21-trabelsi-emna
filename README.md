# EventHub

Mini-projet Angular 21 : catalogue des événements d'une association étudiante (ateliers, conférences, sport). L'application permet de consulter les événements, de les filtrer par catégorie, d'afficher leurs détails et de gérer une sélection de favoris. Les données sont définies dans le code TypeScript : il n'y a ni API, ni base de données, ni authentification.

## Versions utilisées

| Outil       | Version |
| ----------- | ------- |
| Angular     | 21.2    |
| Angular CLI | 21.2.30 |
| TypeScript  | 5.9     |
| Bootstrap   | 4.6.2   |
| Node.js     | 22.23.5 |
| npm         | 12.2.2  |

## Installation et lancement

```bash
npm install
npx ng serve
```

Ouvrir ensuite <http://localhost:4200>.

Autres commandes : `npx ng build` (compilation de production) et `npx ng test` (tests unitaires).

## Structure des composants

```
src/app/
├── app.ts, app.html         composant racine : Header + router-outlet
├── app.routes.ts            routes de l'application
├── app.config.ts            configuration du routeur et de la langue
├── header/
├── event-list/
│   └── events.data.ts       événements, catégories et Signal des favoris
├── event-card/
├── event-details/
├── about/
└── not-found/
```

- **Header** : affiche le titre de l'application et le menu de navigation. Le lien de la page active est mis en évidence avec `routerLinkActive`.
- **EventList** : composant parent de la page `/events`. Il contient la liste, le filtre et les favoris, et affiche une `EventCard` par événement.
- **EventCard** : reçoit un événement avec `input()` et l'affiche sous forme de carte. Il signale au parent le clic sur le bouton des favoris avec `output()`.
- **EventDetails** : récupère l'identifiant présent dans l'URL et affiche l'événement correspondant, ou un message si l'identifiant n'existe pas.
- **About** : page de présentation, chargée en lazy loading.
- **NotFound** : page 404 affichée pour toute URL inconnue.

## Routes

| URL           | Page                                    |
| ------------- | --------------------------------------- |
| `/`           | redirection vers `/events`              |
| `/events`     | `EventList`                             |
| `/events/:id` | `EventDetails`                          |
| `/about`      | `About`, chargée avec `loadComponent()` |
| `**`          | `NotFound`                              |

## Fonctionnalités réalisées

- Liste de 6 événements, dont 2 gratuits, affichée avec `@for` et `track event.id`.
- Filtre par catégorie mémorisé dans un Signal. La catégorie « Rencontre » n'a pas encore d'événement et montre le message « Aucun événement disponible » (`@empty`).
- Recherche par titre avec `[(ngModel)]` (two-way binding).
- Tri par date ou par prix.
- Ajout et retrait des favoris avec compteur. Un clic sur le compteur affiche uniquement les favoris. Les favoris sont enregistrés dans le navigateur (`localStorage`) et conservés après un rechargement.
- Pipes `date`, `currency` et `uppercase`, avec un affichage en français.
- Page de détail avec bouton des favoris, message pour un identifiant inexistant et page 404.
- Interface adaptée à l'ordinateur et au téléphone.

## Captures d'écran

### Liste des événements

![Liste des événements avec deux favoris](docs/captures/liste.png)

### Détail d'un événement

![Détail de l'atelier TypeScript](docs/captures/detail.png)

### Page À propos

![Page À propos](docs/captures/a-propos.png)

### Version téléphone

![Liste des événements sur téléphone](docs/captures/mobile.png)
