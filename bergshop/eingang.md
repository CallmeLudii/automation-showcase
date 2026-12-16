[Bergshop-Fallstudie](../projekte/bergshop.md) · [Live-Demo zu diesem Schritt](https://callmeludii.github.io/automation-showcase/bergshop/eingang.html#demo)

# Produktdaten übernehmen

Datenblatt und Foto bilden den Auftrag für die Content-Produktion.

| Rolle im Prozess | Beschreibung |
| --- | --- |
| Eingang | Produktkennung, Produktdatenblatt und eine zugeordnete Fotoreferenz. |
| Entscheidung | Für den Beispielvorgang müssen beide Referenzen vorliegen. Fehlt das Foto, bleibt der Auftrag im Eingang. |
| Ergebnis | Geprüfter Auftrag mit Produktmerkmalen und dokumentiertem Status. |

## Umsetzung im Abschlussprojekt

Im Original koordiniert n8n den Eingang. Das Produktdatenblatt liefert die fachlichen Merkmale, das Originalfoto dient der visuellen Referenz. Die Demo zeigt diese Übergabe anhand von zwei festen Datensätzen.

## Anleitung für die Live-Demo

1. Wähle Nordpfad 28 und starte einen Vorgang mit vollständigen Unterlagen. Prüfe die Unterlagen.
2. Starte danach einen zweiten Vorgang ohne Foto. Prüfe ihn, reiche die Fotoreferenz nach und prüfe erneut.

Mit vollständigen Unterlagen erscheint „Eingang geprüft“. Der andere Fall wird zuerst blockiert und nach der Korrektur weitergegeben.

## Weiterentwicklung

Im Pilot wären unvollständige Pflichtfelder und fehlende Referenzen nach Ursache und Bearbeitungszeit zu erfassen.

[Zurück zu Übersicht](../projekte/bergshop.md) · [Weiter zu Produktinhalte](content.md)
