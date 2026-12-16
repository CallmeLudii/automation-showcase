[Portfolio](../README.md)

![Bergshop](../assets/bergshop-banner.jpg)

# Bergshop · KI-Content-Pipeline für einen Outdoor-Shop

<p><img src="../assets/badges/n8n.png" alt="n8n" height="26"> <img src="../assets/badges/python.png" alt="Python" height="26"> <img src="../assets/badges/javascript.png" alt="JavaScript" height="26"> <img src="../assets/badges/remotion.png" alt="Remotion" height="26"> <img src="../assets/badges/rag.png" alt="RAG" height="26"></p>

Wie aus einem Produktdatenblatt und einem Foto eine geprüfte Produktseite wird. Abschlussprojekt zum Digitalisierungsmanager KI bei Skill Sprinters.

Fiktiver Outdoor-Händler. Produktdaten und Fotos gehen in eine mehrstufige Content-Pipeline. Daraus entstehen Texte, Bildmaterial, ein Videoauftrag und eine Produktseite.

Eine redaktionelle Freigabe steuert die Auslieferung. Anna beantwortet Fragen mit Produktinformationen und übergibt offene Fälle an den Service.

## Schritt für Schritt

| Schritt | Entscheidung oder Ergebnis | Vorführung |
| --- | --- | --- |
| [Produktdaten übernehmen](../bergshop/eingang.md) | Datenblatt und Foto bilden den Eingang. Ein Vorgang wird erst weitergegeben, wenn die für den Beispielablauf benötigten Informationen vorliegen. | [Zum Demo-Schritt](https://callmeludii.github.io/automation-showcase/bergshop/eingang.html#demo) |
| [Produktinhalte vorbereiten](../bergshop/content.md) | Aus denselben Produktdaten entstehen unterschiedliche Entwürfe. Der jeweilige Ausgabekanal bestimmt, welche Informationen das Team prüfen muss. | [Zum Demo-Schritt](https://callmeludii.github.io/automation-showcase/bergshop/content.html#demo) |
| [Freigabe und Auslieferung](../bergshop/freigabe.md) | Die technische Fertigstellung und die redaktionelle Freigabe sind zwei getrennte Voraussetzungen für die Auslieferung. | [Zum Demo-Schritt](https://callmeludii.github.io/automation-showcase/bergshop/freigabe.html#demo) |
| [Anna: Produktfrage und Übergabe](../bergshop/anna.md) | Bei Produktfragen zählt eine Antwort, die sich auf belegte Informationen aus dem Katalog stützt. Für offene Fälle braucht der Ablauf einen sichtbaren Übergang an den Service. | [Zum Demo-Schritt](https://callmeludii.github.io/automation-showcase/bergshop/anna.html#demo) |
| [Tests und Fehlerwege](../bergshop/tests.md) | Ein Praxistest braucht erfolgreiche Durchläufe und kontrollierte Abweichungen. Die Projektmessung beschreibt, welche Fälle tatsächlich ausgeführt wurden. | [Zum Demo-Schritt](https://callmeludii.github.io/automation-showcase/bergshop/tests.html#demo) |
| [Nutzen und Pilotannahmen](../bergshop/wert.md) | Die technische Laufzeit beschreibt, wie lange eine Pipeline läuft. Der betriebliche Nutzen hängt zusätzlich von Prüfung, Korrekturen und dem heutigen manuellen Aufwand ab. | [Zum Demo-Schritt](https://callmeludii.github.io/automation-showcase/bergshop/wert.html#demo) |

## Dokumentierte Testergebnisse

| Test | Ergebnis | Umfang |
| --- | --- | --- |
| Pipeline | 30 von 30 Testprodukte erfolgreich | Drei Workflow-Stufen, 92 Sekunden Median und 78–117 Sekunden Spanne. |
| Vorzeitige Freigabe | 3 von 3 wie vorgesehen abgewiesen | Eigenständige Testfälle für Freigabe bei unfertiger Seite. |
| Anna v2 | 27 von 27 Frage-Läufe mit erwartetem Ergebnis | Normale Antworten dauerten im Mittel 3,8 Sekunden. |
| Service-Übergabe | 6 von 6 Testanfragen angenommen | Der Umfang war durch das eingerichtete Stundenlimit begrenzt. |

Messung vom 8. Dezember 2026. Sie bezieht sich auf den getesteten Kursprototyp mit fiktiven Daten.

## Umsetzung und Entscheidungen

Drei Stufen koordinieren Produktdaten, Content und Auslieferung. Die redaktionelle Freigabe ist ein eigener Prozessschritt. Anna nutzt einen Produktkatalog und hat einen Übergabepfad für offene Fragen.

[Übersicht im Browser](https://callmeludii.github.io/automation-showcase/bergshop/index.html) · [Test- und Fehlerwege](https://callmeludii.github.io/automation-showcase/bergshop/tests.html) · [Zeit-Szenario](https://callmeludii.github.io/automation-showcase/bergshop/wert.html)
