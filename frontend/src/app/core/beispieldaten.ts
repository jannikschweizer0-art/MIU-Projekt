/**
 * Beispielinhalte für den Prototyp.
 * Später werden Geräte und Projekte aus PocketBase geladen (z. B. Collection "materilien").
 * Bis dahin benutzen alle Seiten diese Listen, damit überall dasselbe steht.
 */

export interface Bereich {
  id: string; // kurzer Name ohne Leerzeichen, steht auch in der Adresse (?bereich=werkstatt)
  name: string;
  kurz: string; // Stichworte im Raumplan
  beschreibung: string;
}

export interface Geraet {
  name: string;
  kategorie: string;
  bereich: string; // id eines Bereichs
}

export interface Projekt {
  titel: string;
  text: string;
  tags: string[];
}

export const BEREICHE: Bereich[] = [
  {
    id: 'praesentation',
    name: 'Präsentation',
    kurz: 'Beamer, Dokumentenkamera',
    beschreibung: 'Vorn im Raum: Projektion und Präsentation mit einem Klick.',
  },
  {
    id: 'medienecke',
    name: 'Medienecke',
    kurz: 'Audio, Video, Greenscreen',
    beschreibung: 'Ruhige Ecke für Aufnahmen: Podcasts, Erklärvideos und Greenscreen.',
  },
  {
    id: 'arbeitszone',
    name: 'Arbeitszone',
    kurz: 'Gruppentische, Whiteboards, Steckdosen',
    beschreibung: 'Mobile Tische für Gruppenarbeit, mit Whiteboards und Strom an jedem Platz.',
  },
  {
    id: 'werkstatt',
    name: 'Werkstatt',
    kurz: '3D-Druck, Lasercut',
    beschreibung: 'Hier wird gebaut: 3D-Drucker und Lasercutter. Nutzung nur nach Einweisung.',
  },
  {
    id: 'stauraum',
    name: 'Stauraum',
    kurz: 'Verbrauchsmaterial',
    beschreibung: 'Material für eure Projekte. Bitte melden, wenn etwas leer ist.',
  },
];

export const GERAETE: Geraet[] = [
  { name: 'Beamer mit Leinwand', kategorie: 'Präsentation', bereich: 'praesentation' },
  { name: 'Dokumentenkamera', kategorie: 'Präsentation', bereich: 'praesentation' },
  { name: 'Großbildschirm', kategorie: 'Präsentation', bereich: 'praesentation' },
  { name: 'Audio-Aufnahmeset', kategorie: 'Audio & Video', bereich: 'medienecke' },
  { name: 'Greenscreen', kategorie: 'Audio & Video', bereich: 'medienecke' },
  { name: 'Kamerastativ', kategorie: 'Audio & Video', bereich: 'medienecke' },
  { name: 'Whiteboard-Wand', kategorie: 'Ausstattung', bereich: 'arbeitszone' },
  { name: 'Mobile Gruppentische', kategorie: 'Ausstattung', bereich: 'arbeitszone' },
  { name: 'Steckdosenleiste mit USB', kategorie: 'Ausstattung', bereich: 'arbeitszone' },
  { name: '3D-Drucker', kategorie: '3D-Druck', bereich: 'werkstatt' },
  { name: 'Lasercutter', kategorie: 'Fertigung', bereich: 'werkstatt' },
  { name: 'Filament (PLA)', kategorie: 'Verbrauch', bereich: 'stauraum' },
  { name: 'Marker und Papier', kategorie: 'Verbrauch', bereich: 'stauraum' },
];

export const PROJEKTE: Projekt[] = [
  {
    titel: 'Podcast zur Stadtgeschichte',
    text: 'Interviews aufgenommen, geschnitten und als Serie veröffentlicht.',
    tags: ['Audio & Video', 'Medienecke'],
  },
  {
    titel: 'Modell eines Hochhaus-Entwurfs',
    text: 'Entwurf im Modell gedruckt und im Seminar präsentiert.',
    tags: ['3D-Druck', 'Werkstatt'],
  },
  {
    titel: 'Präsentation mit Live-Umfrage',
    text: 'Publikum stimmt live ab, Ergebnisse direkt auf der Leinwand.',
    tags: ['Präsentation'],
  },
  {
    titel: 'Lernvideo mit Greenscreen',
    text: 'Erklärvideo mit eingeblendeten Grafiken für die Vorlesung.',
    tags: ['Audio & Video'],
  },
  {
    titel: 'Prototyp für ein Gehäuse',
    text: 'Mehrere Varianten gedruckt und in einer Woche getestet.',
    tags: ['3D-Druck'],
  },
  {
    titel: 'Gruppenarbeit am Whiteboard',
    text: 'Ideenfindung mit Post-its und Fotos der Ergebnisse.',
    tags: ['Ausstattung'],
  },
];

/** Liefert den Namen eines Bereichs zu seiner id, z. B. 'werkstatt' -> 'Werkstatt'. */
export function bereichName(id: string): string {
  return BEREICHE.find((b) => b.id === id)?.name ?? id;
}
