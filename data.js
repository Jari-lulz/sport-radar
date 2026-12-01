// Event-Daten. Zeiten immer mit Zeitzone angeben (z. B. "+01:00" = MEZ).
// time: false  -> Uhrzeit noch nicht bekannt (nur Datum wird angezeigt)
// approx: true -> Uhrzeit ist nur ungefähr ("ca.")
// free: { name, url } -> Free-TV / YouTube / Twitch. Fehlt "free", wird "Alternative Medien" angezeigt.
window.SPORT_DATA_UPDATED = "2026-12-01";

const PGL = { name: "Twitch: PGL (kostenlos)", url: "https://www.twitch.tv/pgl" };
const PGL_YT = { name: "YouTube: PGL", url: "https://www.youtube.com/results?search_query=PGL+Major+Singapore+live" };
const LP = "https://liquipedia.net/counterstrike/PGL/2026/Singapore";

window.SPORT_EVENTS = [
  // ---------- Counter-Strike 2: PGL Major Singapore 2026 ----------
  { cat: "cs", start: "2026-12-02T12:00:00+01:00", time: false, title: "PGL Major Singapore: Stage 3",
    sub: "16 Teams im Swiss-System, die besten 8 kommen in die Playoffs (bis ca. 6.12.)", free: PGL, free2: PGL_YT, info: LP },
  { cat: "cs", start: "2026-12-10T12:00:00+01:00", time: false, title: "PGL Major: Viertelfinale (Tag 1)",
    sub: "Singapore Indoor Stadium, Bo3, Singapur ist 7 Std. voraus: meist nachts/vormittags deutscher Zeit", free: PGL, free2: PGL_YT, info: LP },
  { cat: "cs", start: "2026-12-11T12:00:00+01:00", time: false, title: "PGL Major: Viertelfinale (Tag 2)",
    sub: "Singapore Indoor Stadium, Bo3", free: PGL, free2: PGL_YT, info: LP },
  { cat: "cs", start: "2026-12-12T12:00:00+01:00", time: false, title: "PGL Major: Halbfinale",
    sub: "Singapore Indoor Stadium, Bo3", free: PGL, free2: PGL_YT, info: LP },
  { cat: "cs", start: "2026-12-13T12:00:00+01:00", time: false, title: "PGL Major: Grand Final 🏆",
    sub: "Spiel um Platz 3 (Bo3) + Grand Final (Bo5), 1,25 Mio. $ Preisgeld", free: PGL, free2: PGL_YT, info: LP, top: true },

  // ---------- Fußball ----------
  { cat: "fb", start: "2026-12-02T21:00:00+01:00", time: false, title: "FC Barcelona – Atlético Madrid", sub: "LaLiga" },
  { cat: "fb", start: "2026-12-05T13:30:00+01:00", title: "FC Chelsea – FC Liverpool", sub: "Premier League (Termin nicht ganz sicher: Sa oder So)" },
  { cat: "fb", start: "2026-12-06T17:30:00+01:00", title: "Tottenham – Arsenal", sub: "Premier League · North London Derby", top: true },
  { cat: "fb", start: "2026-12-06T21:00:00+01:00", time: false, title: "Athletic Bilbao – Real Madrid", sub: "LaLiga" },
  { cat: "fb", start: "2026-12-08T21:00:00+01:00", title: "FC Barcelona – Manchester City", sub: "Champions League · 6. Spieltag", top: true },
  { cat: "fb", start: "2026-12-08T21:00:00+01:00", title: "Aston Villa – Paris Saint-Germain", sub: "Champions League · 6. Spieltag" },
  { cat: "fb", start: "2026-12-09T21:00:00+01:00", title: "FC Arsenal – Real Madrid", sub: "Champions League · 6. Spieltag", top: true },
  { cat: "fb", start: "2026-12-09T21:00:00+01:00", title: "Borussia Dortmund – Inter Mailand", sub: "Champions League · 6. Spieltag" },
  { cat: "fb", start: "2026-12-12T18:30:00+01:00", title: "Manchester City – FC Chelsea", sub: "Premier League" },
  { cat: "fb", start: "2026-12-13T20:45:00+01:00", time: false, title: "SSC Neapel – AC Mailand", sub: "Serie A" },
  { cat: "fb", start: "2026-12-13T20:45:00+01:00", time: false, title: "Lazio Rom – AS Rom", sub: "Serie A · Derby della Capitale" },
  { cat: "fb", start: "2026-12-13T20:45:00+01:00", time: false, title: "Olympique Lyon – Olympique Marseille", sub: "Ligue 1" },
  { cat: "fb", start: "2026-12-19T18:30:00+01:00", title: "FC Liverpool – Tottenham", sub: "Premier League" },
  { cat: "fb", start: "2026-12-19T18:30:00+01:00", time: false, title: "RB Leipzig – Borussia Dortmund", sub: "Bundesliga · Topspiel" },
  { cat: "fb", start: "2026-12-19T20:45:00+01:00", time: false, title: "AS Rom – Juventus Turin", sub: "Serie A" },
  { cat: "fb", start: "2026-12-20T17:30:00+01:00", title: "FC Arsenal – Manchester United", sub: "Premier League", top: true },
  { cat: "fb", start: "2027-02-14T20:45:00+01:00", time: false, title: "AC Mailand – Inter Mailand", sub: "Serie A · Derby della Madonnina", top: true },
  { cat: "fb", start: "2027-05-09T21:00:00+02:00", time: false, title: "Real Madrid – FC Barcelona", sub: "LaLiga · El Clásico", top: true },

  // ---------- Boxen ----------
  { cat: "box", start: "2026-12-06T05:00:00+01:00", approx: true, title: "David Benavidez vs. Michał Cieślak", sub: "Glendale (USA) · Hauptkampf in der Nacht Sa → So" },
  { cat: "box", start: "2026-12-12T02:00:00+01:00", approx: true, title: "Tyson Fury vs. Anthony Joshua", sub: "Cardiff, Principality Stadium · Ringwalk ca. 1–2 Uhr in der Nacht Fr → Sa (bei Netflix)", top: true },
  { cat: "box", start: "2026-12-12T23:00:00+01:00", time: false, title: "Dmitry Bivol vs. Callum Smith", sub: "Halbschwergewicht, Vereinigungskampf (WBA, IBF, WBO)" },
  { cat: "box", start: "2026-12-20T05:00:00+01:00", approx: true, title: "Devin Haney vs. Liam Paro", sub: "San Francisco (USA) · Nacht Sa → So" },
  { cat: "box", start: "2026-12-24T21:00:00+01:00", time: false, title: "Jake Paul vs. Cédric Doumbé", sub: "Dubai" },
  { cat: "box", start: "2027-01-30T23:00:00+01:00", approx: true, title: "Daniel Dubois vs. Joseph Parker", sub: "Manchester · WBO-Titel im Schwergewicht" },

  // ---------- MMA ----------
  { cat: "mma", start: "2026-12-05T19:00:00+01:00", approx: true, title: "UFC Fight Night: Adesanya vs. Magomedov", sub: "Riad · dazu Ian Machado Garry vs. Yaroslav Amosov" },
  { cat: "mma", start: "2026-12-13T03:00:00+01:00", title: "UFC 335: Oliveira vs. Lopes", sub: "Las Vegas · BMF-Titel, dazu Pereira vs. Pavlovich · Main Card in der Nacht Sa → So", top: true },
  { cat: "mma", start: "2027-01-31T03:00:00+01:00", title: "UFC 336: Van vs. Kape", sub: "Toronto · Flyweight-Titel, dazu Prates vs. Morales · Nacht Sa → So" },
];
