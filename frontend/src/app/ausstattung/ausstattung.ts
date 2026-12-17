import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GERAETE, bereichName } from '../core/beispieldaten';

@Component({
  selector: 'app-ausstattung',
  imports: [RouterLink],
  templateUrl: './ausstattung.html',
  styleUrl: './ausstattung.css',
})
export class Ausstattung {
  private readonly route = inject(ActivatedRoute);

  protected readonly bereichName = bereichName;

  // Alle Kategorien, die in der Liste vorkommen (ohne doppelte)
  protected readonly kategorien = [...new Set(GERAETE.map((g) => g.kategorie))];

  // Startwerte kommen aus der Adresse, z. B. /ausstattung?kategorie=3D-Druck oder ?suche=Beamer
  protected readonly suche = signal(this.route.snapshot.queryParamMap.get('suche') ?? '');
  protected readonly kategorie = signal(this.route.snapshot.queryParamMap.get('kategorie') ?? 'Alle');

  // Die gefilterte Liste wird automatisch neu berechnet, wenn sich suche oder kategorie ändern.
  // Später: Daten aus PocketBase laden statt GERAETE (siehe core/pocketbase.service.ts).
  protected readonly liste = computed(() => {
    const text = this.suche().trim().toLowerCase();
    return GERAETE.filter((g) => {
      const passtKategorie = this.kategorie() === 'Alle' || g.kategorie === this.kategorie();
      const passtText = [g.name, g.kategorie, bereichName(g.bereich)].some((wert) =>
        wert.toLowerCase().includes(text),
      );
      return passtKategorie && passtText;
    });
  });

  protected zuruecksetzen() {
    this.suche.set('');
    this.kategorie.set('Alle');
  }
}
