# Backend (PocketBase)

Jede:r hat eine **eigene, lokale** PocketBase. Gemeinsam genutzt wird nur das
**Datenbankschema**: Es liegt als Migrationsdateien in `pb_migrations/` und kommt über Git zu allen.

## Einmalig: PocketBase herunterladen

Im Ordner `backend`:

- **Windows:** `powershell -ExecutionPolicy Bypass -File setup.ps1`
- **macOS / Linux:** `sh setup.sh`

> **Mac:** Falls PocketBase sich nicht öffnen lässt („Entwickler nicht verifiziert“):
> `xattr -d com.apple.quarantine pocketbase`

## Starten

- **Windows:** `.\pocketbase.exe serve`
- **macOS / Linux:** `./pocketbase serve`

Beim ersten Start öffnet sich der Browser, um ein Admin-Konto (Superuser) anzulegen.
Das Konto gilt nur bei dir lokal.

- Admin-Oberfläche: http://127.0.0.1:8090/_/
- API für das Frontend: http://127.0.0.1:8090/api/

## Wie das Schema geteilt wird

1. Du änderst in der Admin-Oberfläche eine Collection, z. B. ein neues Feld.
2. PocketBase legt dafür automatisch eine Datei in `pb_migrations/` an.
3. Du committest diese Datei und stellst einen Pull Request.
4. Die anderen pullen und starten PocketBase neu. Die Änderung wird automatisch übernommen.

**Wichtig:**
- Schemaänderungen bitte **einzeln und abgesprochen** machen. Sonst gibt es Konflikte.
- Migrationsdateien, die schon in `main` sind, nie nachträglich ändern oder löschen.
  Mach stattdessen eine neue Änderung.
- `pb_data/` enthält deine lokalen Daten und kommt **nicht** ins Repo.
  Wenn etwas kaputt ist: PocketBase stoppen, `pb_data/` löschen, neu starten.
