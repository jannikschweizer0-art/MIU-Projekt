import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ICONS } from '../core/icons';
import { GERAETE } from '../core/beispieldaten';
import { PocketbaseService } from '../core/pocketbase.service';

// Ein Eintrag pro Formular. Die Texte bestimmen, was im Formular steht.
interface Formular {
  typ: string;
  titel: string;
  text: string;
  mehr: string;
  icon: string;
  feld1: string; // Beschriftung des ersten Eingabefelds
  feld1Beispiel: string;
  feld2: string; // Beschriftung des großen Textfelds
  feld2Beispiel: string;
}

@Component({
  selector: 'app-mitmachen',
  templateUrl: './mitmachen.html',
  styleUrl: './mitmachen.css',
})
export class Mitmachen {
  private readonly pb = inject(PocketbaseService).client;
  private readonly route = inject(ActivatedRoute);
  private readonly formularBereich = viewChild<ElementRef<HTMLElement>>('formularBereich');

  protected readonly geraete = GERAETE;

  protected readonly formulare: Formular[] = [
    {
      typ: 'projekt',
      titel: 'Projekt planen',
      text: 'Idee eintragen und Werkzeuge für Seminar oder Präsentation finden.',
      mehr: 'Planer öffnen',
      icon: ICONS.stern,
      feld1: 'Name des Projekts',
      feld1Beispiel: 'z. B. Podcast zur Stadtgeschichte',
      feld2: 'Worum geht es, und was brauchst du dafür?',
      feld2Beispiel: 'z. B. Interviews aufnehmen, dafür Audio-Aufnahmeset und Medienecke',
    },
    {
      typ: 'kaufantrag',
      titel: 'Kaufantrag stellen',
      text: 'Fehlt etwas im Raum? Schlage eine Anschaffung vor.',
      mehr: 'Antrag starten',
      icon: ICONS.wagen,
      feld1: 'Was soll angeschafft werden?',
      feld1Beispiel: 'z. B. zweites Mikrofon',
      feld2: 'Wofür wird es gebraucht? (gern mit Link und Preis)',
      feld2Beispiel: 'z. B. für Interviews mit zwei Personen im Seminar …',
    },
    {
      typ: 'mangel',
      titel: 'Mangel melden',
      text: 'Ein Gerät funktioniert nicht? Kurz beschreiben, wir kümmern uns.',
      mehr: 'Meldung schreiben',
      icon: ICONS.warnung,
      feld1: 'Welches Gerät?',
      feld1Beispiel: 'z. B. Beamer mit Leinwand',
      feld2: 'Was ist das Problem?',
      feld2Beispiel: 'z. B. Bild flackert nach ein paar Minuten',
    },
    {
      typ: 'geraet',
      titel: 'Gerät anmelden',
      text: 'Eigenes Gerät im Raum nutzen? Melde die Nutzung kurz an.',
      mehr: 'Anmelden',
      icon: ICONS.tablet,
      feld1: 'Welches Gerät bringst du mit?',
      feld1Beispiel: 'z. B. eigener Laptop mit HDMI',
      feld2: 'Wann und wofür?',
      feld2Beispiel: 'z. B. Dienstag, 14 Uhr, Präsentation im Seminar',
    },
  ];

  protected readonly schritte = [
    { titel: 'Bedarf melden', text: 'Du beschreibst, was fehlt oder kaputt ist.' },
    { titel: 'Prüfung', text: 'Die Verantwortlichen prüfen den Vorschlag und das Budget.' },
    { titel: 'Umsetzung', text: 'Nach Freigabe wird bestellt oder repariert, und du wirst informiert.' },
  ];

  // Welches Formular ist offen? Startwert aus der Adresse, z. B. /mitmachen?formular=kaufantrag
  protected readonly offen = signal(this.route.snapshot.queryParamMap.get('formular'));
  protected readonly formular = computed(() => this.formulare.find((f) => f.typ === this.offen()));

  protected readonly status = signal<'bereit' | 'sendet' | 'gesendet' | 'fehler'>('bereit');

  constructor() {
    // Kommt man über "Idee einreichen", direkt zum Formular scrollen
    if (this.offen()) {
      setTimeout(() => this.zumFormular(), 100);
    }
  }

  protected oeffnen(typ: string) {
    this.offen.set(typ);
    this.status.set('bereit');
    setTimeout(() => this.zumFormular());
  }

  private zumFormular() {
    this.formularBereich()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Speichert die Eingaben in der PocketBase-Collection "meldungen".
  // Diese Collection muss es im Backend geben (siehe README: Rechte in PocketBase).
  protected async absenden(event: SubmitEvent) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const daten = Object.fromEntries(new FormData(form));

    this.status.set('sendet');
    try {
      await this.pb.collection('meldungen').create({ typ: this.offen(), ...daten });
      this.status.set('gesendet');
      form.reset();
    } catch (fehler) {
      console.error(fehler);
      this.status.set('fehler');
    }
  }
}
