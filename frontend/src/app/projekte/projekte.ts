import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJEKTE } from '../core/beispieldaten';
import { ICONS } from '../core/icons';

@Component({
  selector: 'app-projekte',
  imports: [RouterLink],
  templateUrl: './projekte.html',
  styleUrl: './projekte.css',
})
export class Projekte {
  protected readonly icons = ICONS;

  // Alle Schlagworte, die bei den Projekten vorkommen (ohne doppelte)
  protected readonly tags = [...new Set(PROJEKTE.flatMap((p) => p.tags))];

  protected readonly filter = signal('Alle');

  protected readonly liste = computed(() =>
    PROJEKTE.filter((p) => this.filter() === 'Alle' || p.tags.includes(this.filter())),
  );
}
