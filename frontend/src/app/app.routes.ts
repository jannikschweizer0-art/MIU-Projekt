import { Routes } from '@angular/router';
import { Startseite } from './startseite/startseite';
import { Raumplan } from './raumplan/raumplan';
import { Ausstattung } from './ausstattung/ausstattung';
import { Mitmachen } from './mitmachen/mitmachen';
import { Projekte } from './projekte/projekte';
import { Anmelden } from './anmelden/anmelden';
import { Impressum } from './impressum/impressum';
import { Datenschutz } from './datenschutz/datenschutz';

// Welche Adresse zeigt welche Seite? "title" steht im Browser-Tab.
export const routes: Routes = [
  { path: '', component: Startseite, title: 'Klassenraum der Zukunft' },
  { path: 'raumplan', component: Raumplan, title: 'Raumplan · Klassenraum der Zukunft' },
  { path: 'ausstattung', component: Ausstattung, title: 'Ausstattung · Klassenraum der Zukunft' },
  { path: 'mitmachen', component: Mitmachen, title: 'Mitmachen · Klassenraum der Zukunft' },
  { path: 'projekte', component: Projekte, title: 'Projekte · Klassenraum der Zukunft' },
  { path: 'anmelden', component: Anmelden, title: 'Anmelden · Klassenraum der Zukunft' },
  { path: 'impressum', component: Impressum, title: 'Impressum · Klassenraum der Zukunft' },
  { path: 'datenschutz', component: Datenschutz, title: 'Datenschutz · Klassenraum der Zukunft' },
  // Unbekannte Adresse: zurück zur Startseite
  { path: '**', redirectTo: '' },
];
