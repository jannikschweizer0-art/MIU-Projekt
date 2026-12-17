import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BEREICHE, GERAETE } from '../core/beispieldaten';

@Component({
  selector: 'app-raumplan',
  imports: [RouterLink],
  templateUrl: './raumplan.html',
  styleUrl: './raumplan.css',
})
export class Raumplan {
  private readonly route = inject(ActivatedRoute);

  protected readonly bereiche = BEREICHE;

  // Welcher Bereich ist ausgewählt? Startwert aus der Adresse (?bereich=werkstatt), sonst Präsentation.
  protected readonly auswahl = signal(
    this.route.snapshot.queryParamMap.get('bereich') ?? 'praesentation',
  );

  // Der ausgewählte Bereich mit allen Angaben
  protected readonly bereich = computed(
    () => BEREICHE.find((b) => b.id === this.auswahl()) ?? BEREICHE[0],
  );

  // Alle Geräte, die in diesem Bereich stehen
  protected readonly geraete = computed(() =>
    GERAETE.filter((g) => g.bereich === this.bereich().id),
  );

  // Kleine Hilfe fürs Template: Bereich zu einer id holen
  protected zone(id: string) {
    return BEREICHE.find((b) => b.id === id)!;
  }
}
