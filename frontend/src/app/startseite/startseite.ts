import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ICONS } from '../core/icons';

@Component({
  selector: 'app-startseite',
  imports: [RouterLink],
  templateUrl: './startseite.html',
  styleUrl: './startseite.css',
})
export class Startseite {
  private readonly router = inject(Router);
  protected readonly icons = ICONS;

  // Knöpfe unter der Suche. "kategorie" muss es auf der Seite Ausstattung geben.
  protected readonly schnellsuche = [
    { text: '3D-Druck', kategorie: '3D-Druck' },
    { text: 'Audio & Video', kategorie: 'Audio & Video' },
    { text: 'Präsentation', kategorie: 'Präsentation' },
    { text: 'Verbrauchsmaterial', kategorie: 'Verbrauch' },
  ];

  protected readonly bereiche = [
    {
      titel: 'Raumplan',
      text: 'Wo stehen Beamer, Werkstatt und Gruppentische?',
      mehr: 'Zum Raumplan',
      link: '/raumplan',
      icon: ICONS.stern,
    },
    {
      titel: 'Ausstattung',
      text: 'Alle Geräte und Materialien in einer Liste.',
      mehr: 'Zur Ausstattung',
      link: '/ausstattung',
      icon: ICONS.tablet,
    },
    {
      titel: 'Mitmachen',
      text: 'Kaufantrag, Mangelmeldung oder Gerät anmelden.',
      mehr: 'Zu Mitmachen',
      link: '/mitmachen',
      icon: ICONS.wagen,
    },
    {
      titel: 'Projekte',
      text: 'Was hier schon umgesetzt wurde, zum Nachmachen.',
      mehr: 'Zu den Projekten',
      link: '/projekte',
      icon: ICONS.warnung,
    },
  ];

  // Wörter, die direkt zu einer Seite führen (zum einfachen Navigieren)
  private readonly seiten: { woerter: string[]; link: string }[] = [
    { woerter: ['raumplan', 'raum', 'plan', 'orientierung', 'karte'], link: '/raumplan' },
    { woerter: ['mitmachen', 'idee', 'kaufantrag', 'mangel', 'melden', 'kaputt'], link: '/mitmachen' },
    { woerter: ['projekte', 'projekt', 'galerie'], link: '/projekte' },
    { woerter: ['anmelden', 'login'], link: '/anmelden' },
    { woerter: ['impressum'], link: '/impressum' },
    { woerter: ['datenschutz'], link: '/datenschutz' },
  ];

  // Enter in der Suche:
  // 1. Ist es der Name einer Seite (z. B. "Raumplan"), geht es direkt dorthin.
  // 2. Sonst wird die Ausstattung mit dem Suchtext geöffnet.
  //    Später, wenn das Backend angebunden ist, sucht die Ausstattung in der Datenbank.
  protected suchen(event: Event, suche: string) {
    event.preventDefault();
    const text = suche.trim().toLowerCase();

    const seite = this.seiten.find((s) => s.woerter.includes(text));
    if (seite) {
      this.router.navigateByUrl(seite.link);
      return;
    }

    this.router.navigate(['/ausstattung'], { queryParams: text ? { suche: suche.trim() } : {} });
  }
}
