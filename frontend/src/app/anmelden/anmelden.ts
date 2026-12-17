import { Component, inject, signal } from '@angular/core';
import { PocketbaseService } from '../core/pocketbase.service';

@Component({
  selector: 'app-anmelden',
  templateUrl: './anmelden.html',
  styleUrl: './anmelden.css',
})
export class Anmelden {
  private readonly pb = inject(PocketbaseService).client;

  // Die Rollen entsprechen den Auth-Collections im Backend (backend/pb_migrations)
  protected readonly rollen = [
    { wert: 'studierende', text: 'Studierende' },
    { wert: 'mitarbeitende', text: 'Mitarbeitende' },
    { wert: 'lernende', text: 'Lernende' },
  ];

  protected readonly fehler = signal(false);
  protected readonly name = signal(this.pb.authStore.isValid ? (this.pb.authStore.record?.['email'] as string) : '');

  protected async anmelden(event: SubmitEvent) {
    event.preventDefault();
    const daten = new FormData(event.target as HTMLFormElement);
    this.fehler.set(false);
    try {
      const ergebnis = await this.pb
        .collection(String(daten.get('rolle')))
        .authWithPassword(String(daten.get('email')), String(daten.get('passwort')));
      this.name.set(ergebnis.record['email']);
    } catch {
      this.fehler.set(true);
    }
  }

  protected abmelden() {
    this.pb.authStore.clear();
    this.name.set('');
  }
}
