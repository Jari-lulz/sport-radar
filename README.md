# Sport Radar

Kleine private Web-App (PWA) für den Handy-Startbildschirm:
Top-Events aus **CS2 (nur Majors)**, **Fußball** (Top-Spiele aus den 5 großen Ligen + Champions League), **Boxen** und **MMA**,
mit Monatsübersicht, Countdown und allen Zeiten in **deutscher Zeit**.

- Daten: `data.js`
- Aktualisieren: nur auf Knopfdruck (Button in der App oder *Actions → Termine aktualisieren → Run workflow*).
  Dann recherchiert Claude **Sonnet** die Termine neu, speichert `data.js` und veröffentlicht die Seite.

## Einmalige Einrichtung
1. **Settings → Pages → Source: GitHub Actions**
2. **Settings → Secrets and variables → Actions → New repository secret**, eines von beiden:
   - `CLAUDE_CODE_OAUTH_TOKEN`: läuft über dein Claude-Abo, erzeugen mit `claude setup-token`
   - `ANTHROPIC_API_KEY`: API-Schlüssel von console.anthropic.com (wird pro Nutzung abgerechnet)
3. Für den Button in der App: einen **fine-grained Personal Access Token** anlegen
   (GitHub → Settings → Developer settings → Fine-grained tokens), nur für dieses Repository,
   Berechtigung **Actions: Read and write**. Beim ersten Tippen auf „Aktualisieren“ einfügen.
   Er wird nur auf dem Handy gespeichert.
