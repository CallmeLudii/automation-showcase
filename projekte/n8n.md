[Portfolio](../README.md)

![n8n](../assets/n8n-banner.jpg)

# n8n-Automatisierung

<p><img src="../assets/badges/n8n.png" alt="n8n" height="26"> <img src="../assets/badges/slack.png" alt="Slack" height="26"> <img src="../assets/badges/json.png" alt="JSON" height="26"> <img src="../assets/badges/rag.png" alt="RAG" height="26"></p>

Drei Beispiele trennen Eingabedaten, automatische Auswertung und menschliche Entscheidungen.

## Belegprüfung und Klärfälle

Vision liest Felder aus einem Beispielbeleg. Wenn Angaben oder Lesbarkeit unklar sind, muss eine Person entscheiden. Der Prototyp verbindet strukturierte Daten und Slack-Klärfälle. Die Demo sendet keine Nachricht.

1. Einen lesbaren, plausiblen Beleg eingeben.
2. Den beschädigten Beleg laden. Die Ausgabe sollte einen Fehlerpfad statt einer Freigabe zeigen.

[Direkt zur Demo](https://callmeludii.github.io/automation-showcase/n8n/belege.html#demo)

## Vertragsaufnahme und Fristen

Ein getrennt laufender Fristenwächter macht fällige Vorgänge sichtbar und hält unklare Klauseln zur Prüfung zurück. Für eine Vorführung werden fiktive Fristen verwendet. Das Demo-Warnfenster ist eine selbst gewählte Einstellung.

1. Einen fiktiven Vertrag mit sechs Tagen bis zur Frist einordnen.
2. Die Eindeutigkeit der Frist auf Nein setzen und mit dem ersten Ergebnis vergleichen.

[Direkt zur Demo](https://callmeludii.github.io/automation-showcase/n8n/fristen.html#demo)

## RAG mit nachvollziehbaren Quellen

Ein Assistent kann bereitgestellte Textstellen nutzen und zeigt, aus welchem Dokumentabschnitt seine Antwort stammt. Die Vorführung arbeitet mit zwei vorbereiteten Passagen. Sprachmodell und Vektorspeicher des Originals sind privat.

1. Nach fehlenden Angaben fragen und auf die angezeigte Quelle achten.
2. Den abweichenden Fall mit einer Frage zum Lieferpreis laden. Diese Information liegt im Beispielhandbuch nicht vor.

[Direkt zur Demo](https://callmeludii.github.io/automation-showcase/n8n/quellen.html#demo)
