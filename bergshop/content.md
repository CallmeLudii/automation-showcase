[Bergshop-Fallstudie](../projekte/bergshop.md) · [Live-Demo zu diesem Schritt](https://callmeludii.github.io/automation-showcase/bergshop/content.html#demo)

# Produktinhalte vorbereiten

Ein geprüfter Datensatz liefert die Grundlage für vier redaktionelle Artefakte.

| Rolle im Prozess | Beschreibung |
| --- | --- |
| Eingang | Geprüfter Auftrag aus dem Produkteingang. |
| Entscheidung | Produktmerkmale stammen aus der Quelle. Redaktionelle Vorschläge und Produktionsanweisungen bleiben als Entwürfe gekennzeichnet. |
| Ergebnis | Produkttext, Bildbriefing, Videoauftrag und Produktseitenentwurf. |

## Umsetzung im Abschlussprojekt

Im Prototyp verteilt n8n die Schritte auf die Produktionsstrecke. Python bereitet Daten auf, Sprachmodelle unterstützen die Inhaltserstellung, HTML und JavaScript bilden die Produktseite ab und Remotion rendert das Kurzvideo. Die öffentliche Demo erzeugt fest definierte Textentwürfe und Briefings.

## Anleitung für die Live-Demo

1. Erzeuge Entwürfe und öffne alle vier Artefakte. Gleiche die Angaben mit dem Datenblatt ab.
2. Für die Fehlerprobe löse vor dem Erzeugen einen Erstellungsfehler aus. Behebe die Störung und erzeuge die Entwürfe erneut.

Ein erfolgreicher Lauf erzeugt einen prüfbaren Entwurf. Nach dem Fehler bleibt die Auslieferung gesperrt, bis der Auftrag erneut verarbeitet wurde.

## Weiterentwicklung

Im Pilot wären Korrekturbedarf pro Ausgabekanal und Abweichungen von den geprüften Merkmalen zu messen.

[Zurück zu Produkteingang](eingang.md) · [Weiter zu Freigabe](freigabe.md)
