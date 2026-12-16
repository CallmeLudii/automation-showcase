[Bergshop-Fallstudie](../projekte/bergshop.md) · [Live-Demo zu diesem Schritt](https://callmeludii.github.io/automation-showcase/bergshop/tests.html#demo)

# Tests und Fehlerwege

Das Protokoll hält Entscheidungen und Korrekturen im aktuellen Demo-Vorgang fest.

| Rolle im Prozess | Beschreibung |
| --- | --- |
| Eingang | Aktionen aus Produkteingang, Inhaltserstellung, Freigabe und Service. |
| Entscheidung | Ein blockierter Schritt hinterlässt einen Eintrag. Der Vorgang wird erst nach einer gültigen Korrektur fortgesetzt. |
| Ergebnis | Chronologisches Ablaufprotokoll und exportierbare JSON-Datei. |

## Umsetzung im Abschlussprojekt

Die Messwerte unten stammen aus dem dokumentierten Prototypentest vom 8. Dezember 2026. Das Live-Protokoll erfasst ausschließlich die Aktionen deines Browserdurchlaufs.

## Anleitung für die Live-Demo

1. Führe einen Lauf mit fehlendem Foto oder simulierter Erstellungsstörung aus und behebe den Fehler.
2. Vergleiche die Reihenfolge im Protokoll. Lade die JSON-Datei als Beispiel für die Übergabe an eine Auswertung herunter.

Sperre und Korrektur stehen in der Reihenfolge der Aktionen im Protokoll. Der Export enthält Produktkennung, Status und Ereignisse.

## Dokumentierte Testergebnisse

Die Werte stammen aus den Tests des Kursprototyps vom 8. Dezember 2026 mit fiktiven Daten. Die Stichproben belegen die beobachteten Testfälle. Für eine Aussage zum betrieblichen Nutzen wären eigene Pilotmessungen nötig.

| Test | Ergebnis | Kontext |
| --- | --- | --- |
| Pipeline | 30 von 30 Testprodukte erfolgreich | Drei Workflow-Stufen. Median 92 Sekunden, Spanne 78–117 Sekunden. |
| Vorzeitige Freigabe | 3 von 3 wie vorgesehen abgewiesen | Geprüft wurde die Freigabe bei einer noch unfertigen Seite. |
| Anna v2 | 27 von 27 Frage-Läufe mit erwartetem Ergebnis | Normale Antworten dauerten im Mittel 3,8 Sekunden. |
| Service-Übergabe | 6 von 6 Testanfragen angenommen | Das eingerichtete Stundenlimit begrenzte den Testumfang. |

## Weiterentwicklung

Im Betrieb wäre eine Auswertung nach Fehlerursache, Wiederholungsversuchen und fachlicher Nacharbeit sinnvoll.

[Zurück zu Anna](anna.md) · [Weiter zu Nutzen und Pilot](wert.md)
