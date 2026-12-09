# MIU-Projekt

Webanwendung mit **Angular** (Frontend) und **PocketBase** (Backend).

```
frontend/   Angular-App (läuft mit Node, http://localhost:4200)
backend/    PocketBase: Download-Skripte und Datenbankschema (pb_migrations)
            (läuft eigenständig, http://127.0.0.1:8090)
```

**Node.js** führt JavaScript außerhalb des Browsers aus. Wir brauchen es für die
Entwicklungswerkzeuge von Angular. **npm** kommt mit Node und installiert die Bibliotheken
aus `frontend/package.json`. PocketBase braucht kein Node.

## Voraussetzungen

- [Git](https://git-scm.com)
- [VS Code](https://code.visualstudio.com) mit der Erweiterung **Angular Language Service**
- [Node.js](https://nodejs.org) (LTS-Version)
  - **Windows:** `winget install OpenJS.NodeJS.LTS`
  - **Mac:** den `.pkg`-Installer von nodejs.org herunterladen und installieren
  - Danach **VS Code komplett schließen und neu öffnen** (Mac: Cmd+Q), dann mit `node -v` prüfen.

## Erstes Setup

```sh
git clone https://github.com/jannikschweizer0-art/MIU-Projekt.git
cd MIU-Projekt
```

**1. Backend** (Terminal 1), siehe auch [backend/README.md](backend/README.md):

| | Windows | Mac |
|---|---|---|
| | `cd backend` | `cd backend` |
| Einmalig herunterladen | `powershell -ExecutionPolicy Bypass -File setup.ps1` | `sh setup.sh` |
| Starten | `.\pocketbase.exe serve` | `./pocketbase serve` |

Beim ersten Start ein lokales Admin-Konto anlegen. Admin-Oberfläche: http://127.0.0.1:8090/_/

**2. Frontend** (Terminal 2, in VS Code über das **+** im Terminalbereich):

```sh
cd frontend
npm install
npm start
```

Dann im Browser http://localhost:4200 öffnen.

**Beide Terminals müssen offen bleiben**, solange du arbeitest.

## Täglicher Ablauf

```
git pull                              ← IMMER zuerst

Terminal 1:  cd backend
             Windows:  .\pocketbase.exe serve
             Mac:      ./pocketbase serve

Terminal 2:  cd frontend
             npm start

... arbeiten ...

git add -A
git commit -m "Was ich gemacht habe"
git pull                              ← vor dem Push nochmal
git push
```

Nach einem `git pull` gilt:
- Hat sich `frontend/package.json` geändert? Dann im Ordner `frontend` `npm install` ausführen.
- Gibt es neue Dateien in `backend/pb_migrations/`? Dann PocketBase neu starten.

### Unsere Regeln

1. Vor dem Arbeiten **immer** `git pull` ausführen.
2. **Klein und oft** committen und pushen, nicht alles nach einer Woche.
3. Schemaänderungen (Collections in PocketBase) **vorher in der Gruppe ankündigen**,
   immer nur eine Person zur Zeit.
4. Jede:r arbeitet möglichst an **eigenen Seiten**, damit es wenig Konflikte gibt.

### Merge-Konflikt beim Pull

VS Code markiert die Stellen. Meist ist **„Accept Both Changes“** richtig, z. B. wenn zwei
Leute je eine Route hinzugefügt haben. Danach:

```sh
git add -A
git commit -m "Konflikt geloest"
git push
```

Wenn du unsicher bist: in der Gruppe fragen, **nicht** den Ordner löschen.

## Eine neue Seite anlegen

```sh
cd frontend
npx ng generate component pages/<name>
```

Dann:
1. In `src/app/app.routes.ts` eine Route hinzufügen, z. B. `{ path: 'name', component: Name },`
2. In `src/app/app.html` einen Link hinzufügen: `<a routerLink="/name">Name</a>`
3. Als Vorlage für das Laden und Speichern von Daten die Seite `pages/liste` nehmen (wird im Seminar angelegt).

Die Verbindung zu PocketBase steckt in `src/app/core/pocketbase.service.ts`.

## Wenn etwas nicht klappt

| Problem | Lösung |
|---|---|
| `node` / `npm` nicht gefunden | VS Code nach der Node-Installation komplett neu starten |
| Windows: „Ausführung von Skripten ist deaktiviert“ | einmalig `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` |
| Mac: PocketBase „kann nicht geöffnet werden“ | im Ordner `backend`: `xattr -d com.apple.quarantine pocketbase` |
| Mac: `npm install` meldet `EACCES` | **kein** `sudo` verwenden, in der Gruppe nachfragen |
| „Laden fehlgeschlagen“ / `Failed to fetch` | PocketBase läuft nicht. Terminal 1 prüfen. |
| Fehler 403 oder leere Liste trotz Daten | Die API-Regeln der Collection sind noch gesperrt (Admin-Oberfläche → Collection → API Rules). |
| Fehler 404 „Missing collection“ | `git pull` ausführen und PocketBase neu starten |
| `Cannot find module …` | im Ordner `frontend`: `npm install` |
| Port 4200 oder 8090 belegt | Ein altes Terminal läuft noch. Dort Strg+C drücken (auch auf dem Mac Ctrl, nicht Cmd) oder es schließen. |
| Lokale Datenbank kaputt | PocketBase stoppen, Ordner `backend/pb_data` löschen, neu starten, Admin-Konto neu anlegen |

Die Entwicklerwerkzeuge im Browser helfen bei der Fehlersuche: Windows **F12**, Mac **Cmd+Option+I**.
Unter **Console** stehen Fehler, unter **Network** die Anfragen an PocketBase.
