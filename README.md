# Sport Radar

Kleine private Web-App (PWA) für den Handy-Startbildschirm:
Top-Events aus **CS2 (nur Majors)**, **Fußball** (Top-Spiele aus den 5 großen Ligen + Champions League), **Boxen** und **MMA**,
mit Monatsübersicht, Countdown und allen Zeiten in **deutscher Zeit**.

- Daten: `data.js`
- Aktualisieren: nur auf Knopfdruck über die Claude-Aufgabe **„Sport Radar aktualisieren“** (Claude-App → Run now,
  oder Claude schreiben: „Aktualisiere Sport Radar“). Claude **Sonnet** recherchiert die Termine neu, speichert `data.js`
  und pusht; der Push veröffentlicht die Seite automatisch. Läuft über das Claude-Abo, kein API-Key nötig.

## Optional: Aktualisieren per GitHub Actions
Der Workflow `.github/workflows/refresh.yml` ist eine Alternative (Actions → Termine aktualisieren → Run workflow).
Dafür braucht er ein Repository-Secret `CLAUDE_CODE_OAUTH_TOKEN` (erzeugen mit `claude setup-token`).
