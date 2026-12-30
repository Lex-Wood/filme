# Filme App – Schnittstelle für externe Aufrufer

Basisadresse: `https://lex-wood.github.io/filme/`

Die Schnittstelle kennt nur drei Parameter: `titel`, `jahr` und
`kategorie`. Alle Werte URL-kodieren (Leerzeichen als `+` oder
`%20`). Unbekannte Zusatzparameter werden ignoriert. Gespeichert
wird nie allein durch den Aufruf: Der Benutzer bestätigt in der
App, und jeder neue Film muss die zentrale Filmprüfung bestehen.

## Film öffnen

`?titel=<Filmtitel>&jahr=<Jahr>&kategorie=<Kategorie>`

Beispiele:

- `https://lex-wood.github.io/filme/?titel=Dune&jahr=2021`
- `https://lex-wood.github.io/filme/?titel=Dune&jahr=2021&kategorie=wunsch`
- `https://lex-wood.github.io/filme/?titel=The+West+and+Ruthless`

- `titel`: erforderlich.
- `jahr`: optional, aber empfohlen; vierstellig, 1900 bis
  nächstes Jahr. Ungültige Jahre werden ignoriert. Auch ohne
  Jahr öffnet ein eindeutig identifizierbarer Film direkt.
- `kategorie=wunsch|verfuegbar|gesehen`: optionaler
  Kategorie-Vorschlag, falls der Film noch nicht gespeichert
  ist. Bei gespeichertem Film bleibt dessen Kategorie
  maßgeblich.

Verhalten:

- Eindeutig identifizierbarer Film (bereits gespeichert oder
  zentrale TMDB-Filmprüfung bestanden; TMDB ist die einzige
  Prüfquelle): direkt die Detailseite,
  mit dem Kategorie-Vorschlag umrandet, sofern angegeben.
  Speichern bzw. Verschieben per Kategorie-Klick in der App.
- Nicht eindeutig, nicht gefunden oder abweichend: Das
  übergebene Jahr wird intern verworfen und die Seite
  „Film suchen“ öffnet nur mit dem Titel vorausgefüllt
  (kein Jahr-Filter); der Benutzer wählt dort selbst.
  Es gibt keine leere Detailseite. Ohne TMDB-Schlüssel oder
  ohne bestandene TMDB-Prüfung wird kein neuer Film direkt
  geöffnet oder gespeichert; gespeicherte Filme bleiben
  sichtbar und verschiebbar. Beispiel:
  `?titel=es+war+einmal&jahr=2017` sucht nur nach
  „es war einmal“, ohne das Jahr 2017 als Filter.

## Kategorie öffnen

`?kategorie=<Kategorie>`

Beispiel: `https://lex-wood.github.io/filme/?kategorie=gesehen`

Ohne `titel` öffnet nur die Hauptliste in dieser Kategorie.

## Parameterübersicht

| Parameter | Werte | Bedeutung |
|---|---|---|
| `titel` | Text | Filmtitel, URL-kodiert |
| `jahr` | `1900` bis nächstes Jahr | Erscheinungsjahr, optional |
| `kategorie` | `wunsch`, `verfuegbar`, `gesehen` | Kategorie-Vorschlag bzw. zu öffnende Kategorie, optional |
