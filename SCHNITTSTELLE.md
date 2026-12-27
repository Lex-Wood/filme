# Filme App – Schnittstelle für externe Aufrufer

Basisadresse: `https://lex-wood.github.io/filme/`

Alle Werte URL-kodieren (Leerzeichen als `+` oder `%20`). Unbekannte Zusatzparameter werden ignoriert. Gespeichert wird nie allein durch den Aufruf: Der Benutzer bestätigt in der App, und jeder neue Film muss die zentrale Filmprüfung bestehen.

## 1. In Filme-App öffnen (Detailseite)

`?info=1&titel=<Filmtitel>&jahr=<Jahr>`

Beispiel: `https://lex-wood.github.io/filme/?info=1&titel=Dune&jahr=2021`

- `info=1`: Detailseite öffnen.
- `titel`: erforderlich.
- `jahr`: empfohlen; vierstellig, 1900 bis nächstes Jahr. Ungültige Jahre werden ignoriert.
- `kategorie=wunsch|verfuegbar|gesehen`: optionaler Kategorie-Vorschlag, falls der Film noch nicht gespeichert ist. Bei gespeichertem Film bleibt dessen Kategorie maßgeblich.

## 2. Film übernehmen

`?uebernahme=1&titel=<Filmtitel>&jahr=<Jahr>&kategorie=<Kategorie>`

Beispiel: `https://lex-wood.github.io/filme/?uebernahme=1&titel=Dune&jahr=2021&kategorie=wunsch`

- `uebernahme=1`: Übernahme starten. Alter Alias `prime=1` bleibt gültig, neue Aufrufer verwenden `uebernahme=1`.
- `titel`: erforderlich.
- `jahr`: empfohlen.
- `kategorie=wunsch|verfuegbar|gesehen`: Kategorie-Vorschlag; ohne oder bei ungültigem Wert `verfuegbar`.
- Eindeutig identifizierbarer Film: direkt Detailseite mit Kategorie-Vorschlag.
- Nicht eindeutig: `nichtEindeutig=anlegen` (Standard) öffnet „Film übernehmen“ vorausgefüllt; `nichtEindeutig=suchen` öffnet „Film suchen“ mit Titel und gegebenenfalls Jahr-Filter.

Beispiel Suche: `https://lex-wood.github.io/filme/?uebernahme=1&titel=Dune&jahr=2021&kategorie=wunsch&nichtEindeutig=suchen`

## 3. Kategorie öffnen und Film hervorheben

`?kategorie=<Kategorie>&titel=<Filmtitel>&jahr=<Jahr>`

Beispiel: `https://lex-wood.github.io/filme/?kategorie=gesehen&titel=Dune&jahr=2021`

- `kategorie=wunsch|verfuegbar|gesehen`: erforderlich.
- `titel`, `jahr`: optional. Sicherer Treffer in dieser Kategorie wird angesprungen und hervorgehoben; sonst öffnet nur die Kategorie.
- `info=1` und `uebernahme=1` haben Vorrang vor dieser Funktion.

## Parameterübersicht

| Parameter | Werte | Bedeutung |
|---|---|---|
| `info` | `1` | Detailseite öffnen |
| `uebernahme` | `1` | Film übernehmen |
| `prime` | `1` | alter Alias für `uebernahme=1` |
| `titel` | Text | Filmtitel, URL-kodiert |
| `jahr` | `1900` bis nächstes Jahr | Erscheinungsjahr |
| `kategorie` | `wunsch`, `verfuegbar`, `gesehen` | Kategorie-Vorschlag bzw. zu öffnende Kategorie |
| `nichtEindeutig` | `anlegen`, `suchen` | Ziel bei nicht eindeutiger Übernahme; Standard `anlegen` |
