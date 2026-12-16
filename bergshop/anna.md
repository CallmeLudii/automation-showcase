[Bergshop-Fallstudie](../projekte/bergshop.md) · [Live-Demo zu diesem Schritt](https://callmeludii.github.io/automation-showcase/bergshop/anna.html#demo)

# Anna und die Service-Übergabe

Produktfragen führen zu einer belegbaren Auskunft oder einem Vorgang für den Service.

| Rolle im Prozess | Beschreibung |
| --- | --- |
| Eingang | Veröffentlichter Demo-Katalogeintrag und eine ausgewählte Beispielanfrage. |
| Entscheidung | Bei belegten Produktmerkmalen nennt Anna das Datenblatt. Bei fehlenden Angaben kann der Besucher einen fiktiven Servicefall erfassen. |
| Ergebnis | Katalogantwort mit Quellenkennung oder der Demo-Servicefall DEMO-01. |

## Umsetzung im Abschlussprojekt

Für Anna entstand zusätzlich eine Variante mit Retrieval-Augmented Generation (RAG). Sie bindet Kataloginformationen in die Antwort ein. Die öffentliche Vorführung verwendet drei feste Fragepfade und eine lokale Service-Vormerkung.

## Anleitung für die Live-Demo

1. Frage nach den Produktmerkmalen und prüfe die Quellenkennung.
2. Frage anschließend nach der Lieferung oder der Materialprüfung. Erfasse den angebotenen Servicefall und öffne das Ablaufprotokoll.

Die Merkmalsfrage nutzt den veröffentlichten Artikel. Bei einer offenen Frage zeigt die Demo die Übergabe an. Das Protokoll erfasst sie einmal pro Vorgang.

## Weiterentwicklung

Ein Pilot sollte Katalogantworten, korrekt erkannte Wissenslücken und die tatsächlich bearbeiteten Servicefälle getrennt bewerten.

[Zurück zu Freigabe](freigabe.md) · [Weiter zu Tests und Fehler](tests.md)
