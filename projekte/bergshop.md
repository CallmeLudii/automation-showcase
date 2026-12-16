[Portfolio](../README.md) · [Bergshop online](https://callmeludii.github.io/automation-showcase/bergshop/) · [Live-Demo starten](https://callmeludii.github.io/automation-showcase/bergshop/eingang.html#demo)

![Bergshop](../assets/bergshop-banner.jpg)

# Bergshop · KI-Content-Pipeline für einen Outdoor-Shop

<p><img src="../assets/badges/n8n.png" alt="n8n" height="26"> <img src="../assets/badges/python.png" alt="Python" height="26"> <img src="../assets/badges/javascript.png" alt="JavaScript" height="26"> <img src="../assets/badges/remotion.png" alt="Remotion" height="26"> <img src="../assets/badges/rag.png" alt="RAG" height="26"></p>

Vom Produktdatenblatt zur freigegebenen Shopseite und zum Produktservice. Abschlussprojekt zum Digitalisierungsmanager KI bei Skill Sprinters.

## Ausgangslage und Umsetzung

Bergshop ist ein fiktiver Outdoor-Händler. Produkttexte, Bildmaterial, ein Videoauftrag und die Shopseite sollen auf denselben geprüften Merkmalen beruhen. Der Prototyp bündelt den Ablauf, hält den Freigabestand fest und nutzt die Produktdaten auch für Kundenfragen.

Drei n8n-Workflow-Stufen koordinieren den Produkteingang, die Content-Erstellung und die Auslieferung. Python bereitet Daten auf, HTML und JavaScript stellen die Produktseite dar, Remotion rendert das Kurzvideo. Anna bindet Katalogwissen ein und übergibt offene Fälle an den Service.

```mermaid
flowchart LR
    A["Datenblatt und Foto"] --> B["Auftrag prüfen"]
    B --> C["Entwürfe und Produktseite erstellen"]
    C --> D["Redaktionelle Prüfung"]
    D -->|Überarbeiten| C
    D -->|Freigeben| E["Produktseite ausliefern"]
    E --> F["Anna bindet den Katalog ein"]
    F --> G["Auskunft oder Service-Übergabe"]
```

## Mein Beitrag

Ich habe die Strecke für den fiktiven Outdoor-Händler konzipiert und als Abschlussprojekt umgesetzt. Dazu gehören die n8n-Stufen vom Produkteingang bis zur Auslieferung, die redaktionelle Freigabe und Annas Service-Übergabe. In der Testreihe habe ich erfolgreiche Durchläufe und definierte Fehlerfälle dokumentiert.

## Einblick in die Live-Demo

| Redaktionelle Freigabe | Ausgelieferte Demo-Produktseite |
| --- | --- |
| [![Redaktion prüft den Entwurf und entscheidet über Freigabe oder Rückgabe](../bergshop/bilder/bergshop-freigabe.jpg)](https://callmeludii.github.io/automation-showcase/bergshop/freigabe.html#demo) | [![Veröffentlichte Produktseite mit fiktiven Daten für den Nordpfad 28](../bergshop/bilder/bergshop-produktseite.jpg)](https://callmeludii.github.io/automation-showcase/bergshop/freigabe.html#demo) |

Die Aufnahmen zeigen denselben fiktiven Artikel vor und nach der Freigabe. Die öffentliche Oberfläche simuliert die Arbeitsschritte im Browser.

## Live-Demo durchspielen

1. Mit einem fiktiven Artikel im Produkteingang starten und die Unterlagen freigeben.
2. Die Entwürfe erstellen und den Seitenstand vor der Auslieferung redaktionell prüfen.
3. Die veröffentlichte Seite öffnen und Anna befragen. Den Vorgang anschließend im Ablaufprotokoll prüfen oder exportieren.

Für einen Fehlerlauf kannst du das Foto weglassen, eine Störung bei der Erstellung auslösen oder eine Freigabe vor Fertigstellung versuchen.

| Kapitel | Was du dort siehst | Direkt ausprobieren |
| --- | --- | --- |
| [Produktdaten übernehmen](../bergshop/eingang.md) | Geprüfter Auftrag mit Produktmerkmalen und dokumentiertem Status. | [Live-Demo](https://callmeludii.github.io/automation-showcase/bergshop/eingang.html#demo) |
| [Produktinhalte vorbereiten](../bergshop/content.md) | Produkttext, Bildbriefing, Videoauftrag und Produktseitenentwurf. | [Live-Demo](https://callmeludii.github.io/automation-showcase/bergshop/content.html#demo) |
| [Freigabe und Auslieferung](../bergshop/freigabe.md) | Freigegebener Seitenstand und sichtbare Produktseite im Demo-Shop. | [Live-Demo](https://callmeludii.github.io/automation-showcase/bergshop/freigabe.html#demo) |
| [Anna und die Service-Übergabe](../bergshop/anna.md) | Katalogantwort mit Quellenkennung oder der Demo-Servicefall DEMO-01. | [Live-Demo](https://callmeludii.github.io/automation-showcase/bergshop/anna.html#demo) |
| [Tests und Fehlerwege](../bergshop/tests.md) | Chronologisches Ablaufprotokoll und exportierbare JSON-Datei. | [Live-Demo](https://callmeludii.github.io/automation-showcase/bergshop/tests.html#demo) |
| [Nutzen und Pilotannahmen](../bergshop/wert.md) | Monatsaufwand je Variante und die Differenz in Minuten. | [Live-Demo](https://callmeludii.github.io/automation-showcase/bergshop/wert.html#demo) |

## Dokumentierte Testergebnisse

Die Werte stammen aus den Tests des Kursprototyps vom 8. Dezember 2026 mit fiktiven Daten. Die Stichproben belegen die beobachteten Testfälle. Für eine Aussage zum betrieblichen Nutzen wären eigene Pilotmessungen nötig.

| Test | Ergebnis | Kontext |
| --- | --- | --- |
| Pipeline | 30 von 30 Testprodukte erfolgreich | Drei Workflow-Stufen. Median 92 Sekunden, Spanne 78–117 Sekunden. |
| Vorzeitige Freigabe | 3 von 3 wie vorgesehen abgewiesen | Geprüft wurde die Freigabe bei einer noch unfertigen Seite. |
| Anna v2 | 27 von 27 Frage-Läufe mit erwartetem Ergebnis | Normale Antworten dauerten im Mittel 3,8 Sekunden. |
| Service-Übergabe | 6 von 6 Testanfragen angenommen | Das eingerichtete Stundenlimit begrenzte den Testumfang. |

## Umfang und Pilot

Die Browser-Demo nutzt fiktive Daten und läuft lokal. Ihr Zustand bleibt in diesem Browser gespeichert. Die produktive n8n-Instanz, Zugänge, Originaldaten und vollständige Workflows gehören zur privaten Projektfassung. Es werden keine echten Shopseiten, Antworten oder Service-Tickets erzeugt. Die Webseite verwendet simulierte Regelpfade und ruft dabei weder n8n noch ein Sprachmodell auf.

Für einen Pilot bieten sich eine feste Produktgruppe, Zeitmessung pro Artikel, Qualitätsprüfungen der Inhalte und ein Vergleich der Nacharbeit an. Der [Pilotrechner](https://callmeludii.github.io/automation-showcase/bergshop/wert.html#demo) macht die Auswirkungen frei wählbarer Zeitannahmen sichtbar.
