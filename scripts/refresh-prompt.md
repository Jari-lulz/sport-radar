Du aktualisierst die Datei `data.js` dieser kleinen Sport-Übersicht (Web-App "Sport Radar").
Heute ist: __TODAY__ (deutsche Zeit).

## Aufgabe
Recherchiere mit WebSearch/WebFetch die kommenden Top-Events und schreibe `data.js` neu.
Behalte exakt das bestehende Format (window.SPORT_DATA_UPDATED, die Konstanten oben, window.SPORT_EVENTS mit den Feldern cat/start/time/approx/title/sub/free/free2/info/top).
Setze `window.SPORT_DATA_UPDATED` auf das heutige Datum.

## Was rein soll (nur Top-Events!)
- `cs`: Nur Counter-Strike-2-**Majors** (aktuelles oder nächstes Major). Quelle bevorzugt Liquipedia
  (https://liquipedia.net/counterstrike/Majors). Stages + Playoff-Tage, bei Playoffs gern konkrete Paarungen und Uhrzeiten.
- `fb`: Nur Spiele, in denen **zwei Top-Mannschaften** gegeneinander spielen, aus Premier League, Bundesliga, LaLiga,
  Serie A, Ligue 1 sowie Champions-League-Spiele zwischen Top-Clubs dieser Ligen. Große Derbys/Clásicos immer.
  Top-Clubs sind z. B.: Bayern, Dortmund, Leverkusen, Leipzig | Real Madrid, Barcelona, Atlético | Man City, Arsenal,
  Liverpool, Chelsea, Man United, Tottenham | Inter, Milan, Juventus, Napoli, Roma | PSG, Marseille, Monaco, Lyon.
  Ein Spiel nur aufnehmen, wenn beide Teams aktuell oben mitspielen oder es ein Derby/Klassiker ist.
- `box`: Nur Kämpfe mit echten Topstars bzw. WM-Vereinigungskämpfen / großen Schwergewichtskämpfen.
- `mma`: Nur nummerierte UFC-Events (UFC 3xx) und Fight Nights mit echten Stars als Hauptkampf.

Zeitraum: ab heute bis ca. 8 Wochen in die Zukunft. Zusätzlich darfst du einzelne sehr große, bereits feststehende
Events weiter in der Zukunft behalten (z. B. El Clásico, Derby della Madonnina). Entferne Events, die vor heute liegen.

## Zeiten
- `start` immer als ISO-Zeit **in deutscher Zeit mit Offset**: `+01:00` (Winterzeit) bzw. `+02:00` (Sommerzeit).
  Rechne Ortszeiten um (z. B. 21:00 ET = 03:00 MEZ am Folgetag; Singapur = MEZ + 7 Std.).
- Uhrzeit unbekannt: `time: false` (dann ein plausibler Platzhalter für die Uhrzeit, wird nicht angezeigt).
- Uhrzeit nur ungefähr (z. B. Ringwalk): `approx: true`.
- Bei Kämpfen ist die Startzeit = erwarteter Hauptkampf/Ringwalk bzw. Main-Card-Beginn bei der UFC.

## Übertragung (aus Sicht Deutschland)
- Nur wenn ein Event **kostenlos** zu sehen ist (Free-TV wie ARD, ZDF, RTL, Sat.1, ProSieben, Sport1, ServusTV,
  oder kostenlos auf YouTube/Twitch), ein Feld `free: { name, url }` setzen, mit direktem Link zum Stream/Sender.
  Ein zweiter Gratis-Stream optional als `free2`.
- Sonst **kein** `free`-Feld (die App zeigt dann "Alternative Medien"). Pay-TV/Streaming-Abos (Sky, DAZN, Prime,
  Netflix, Paramount+, PPV) zählen NICHT als frei.
- CS-Majors laufen kostenlos auf https://www.twitch.tv/pgl (bzw. dem Kanal des jeweiligen Veranstalters) und YouTube.

## Sonstiges
- `top: true` nur für die absoluten Highlights (max. ca. 1 pro Woche und Kategorie).
- `sub`: kurz, Deutsch: Wettbewerb, Ort, wichtige Zusatzinfo.
- Nichts erfinden. Wenn du dir bei Datum/Uhrzeit nicht sicher bist, `time: false` oder einen Hinweis in `sub`.
- Ändere ausschließlich `data.js`. Prüfe am Ende, dass die Datei gültiges JavaScript ist (`node --check data.js`).
