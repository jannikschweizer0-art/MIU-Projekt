import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ICONS } from './core/icons';

// Rahmen der Website: Kopfzeile und Fußzeile sind auf allen Seiten gleich.
// Dazwischen (<router-outlet />) wird die jeweilige Seite angezeigt.
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly icons = ICONS;

  // Menüpunkte in der Kopfzeile
  protected readonly menue = [
    { text: 'Startseite', link: '/' },
    { text: 'Raumplan', link: '/raumplan' },
    { text: 'Ausstattung', link: '/ausstattung' },
    { text: 'Mitmachen', link: '/mitmachen' },
    { text: 'Projekte', link: '/projekte' },
  ];
}
