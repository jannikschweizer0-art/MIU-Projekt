import { Injectable } from '@angular/core';
import PocketBase from 'pocketbase';

/** Adresse des lokal laufenden PocketBase-Servers (siehe backend/README.md). */
export const POCKETBASE_URL = 'http://127.0.0.1:8090';

/**
 * Zentraler Zugang zu PocketBase.
 * In einer Komponente benutzen mit:  private pb = inject(PocketbaseService).client;
 *
 * Beispiele:
 *   const liste = await this.pb.collection('rezepte').getFullList();
 *   await this.pb.collection('rezepte').create({ titel: 'Pfannkuchen' });
 */
@Injectable({ providedIn: 'root' })
export class PocketbaseService {
  readonly client = new PocketBase(POCKETBASE_URL);
}
