(() => {
  "use strict";
  const { groups, cases } = globalThis.portfolioCases;
  const text = (label, sample) => ({ label, sample, type: "text" });
  const num = (label, sample) => ({ label, sample, type: "number" });
  const select = (label, sample, options) => ({ label, sample, type: "select", options });
  const nf = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
  const add = (id, title, action, fields, alternative, run) => cases.push({
    group: groups[0], id, title, action, fields, alternative, run,
  });
  const options = ["Vorhanden", "Fehlt"];
  add("bergshop-eingang", "Produktdaten übernehmen", "Eingang prüfen", [
    select("Fiktives Produkt", "Nordpfad 28", ["Nordpfad 28","Fjelllicht Mini"]),
    select("Datenblatt", "Vorhanden", options), select("Produktfotografie", "Vorhanden", options),
  ], ["Nordpfad 28", "Vorhanden", "Fehlt"], ([name, spec, photo]) => {
    const missing = [];
    if (spec === "Fehlt") missing.push("Datenblatt");
    if (photo === "Fehlt") missing.push("Produktfoto");
    return missing.length ? { title: "Klärfall für " + name, steps: missing.map(x => x + " nachfordern.") }
      : { title: name + " ist vollständig", steps: ["Produktauftrag vormerken.", "Produktdaten und Foto an die Inhaltserstellung übergeben."] };
  });
  add("bergshop-content", "Produktinhalte vorbereiten", "Entwurf erzeugen", [
    select("Fiktives Produkt", "Nordpfad 28", ["Nordpfad 28","Fjelllicht Mini"]),
    select("Ausgabe", "Produktseite", ["Produktseite","Kurzvideo","Bildbriefing"]),
  ], ["Fjelllicht Mini", "Kurzvideo"], ([name, type]) => {
    const p = name === "Nordpfad 28"
      ? { detail: "Tagesrucksack mit 28 Litern und seitlichen Taschen", shot: "Rucksack von vorn, Detail der Taschen, Größenvergleich" }
      : { detail: "Kompakte Camping-Leuchte mit drei Helligkeitsstufen", shot: "Leuchte bei Tageslicht, Wechsel der Stufen, Zelt-Szene" };
    const outputs = {
      Produktseite: ["Überschrift: " + name, "Kurztext: " + p.detail + ".", "Vor Veröffentlichung: Fakten mit dem Beispiel-Datenblatt abgleichen."],
      Kurzvideo: ["Storyboard: " + p.shot + ".", "Einblendung: " + p.detail + ".", "Der Videoauftrag wartet auf die redaktionelle Prüfung."],
      Bildbriefing: ["Motiv: " + p.shot.split(",")[0] + ".", "Bildlegende: " + p.detail + ".", "Vor Freigabe: Produktmerkmale sichtbar und korrekt darstellen."],
    };
    return { title: type + " · " + name, steps: outputs[type] };
  });
  add("bergshop-freigabe", "Freigabe und Auslieferung", "Veröffentlichung prüfen", [
    select("Seitenstand", "Fertig", ["In Arbeit","Fertig"]),
    select("Redaktionelle Entscheidung", "Freigegeben", ["Offen","Freigegeben","Abgelehnt"]),
  ], ["In Arbeit", "Freigegeben"], ([state, review]) => {
    if (state !== "Fertig") return { title: "Auslieferung gesperrt", detail: "Die Produktseite ist noch in Arbeit. Eine voreilige Freigabe reicht in diesem Demo-Ablauf nicht aus." };
    if (review === "Offen") return { title: "Prüfung ausstehend", detail: "Die Seite ist fertig. Sie bleibt bis zur redaktionellen Entscheidung im Entwurfsstatus." };
    if (review === "Abgelehnt") return { title: "Überarbeitung nötig", detail: "Die Redaktion hat den Entwurf abgelehnt. Die Seite bleibt gesperrt und geht zurück zur Überarbeitung." };
    return { title: "Auslieferung zulässig", detail: "Die Seite ist fertig und freigegeben. Die Demo zeigt den Statuswechsel, ohne etwas zu veröffentlichen." };
  });
  add("bergshop-anna", "Anna beantwortet Produktfragen", "Antwort anzeigen", [
    select("Produkt", "Nordpfad 28", ["Nordpfad 28","Fjelllicht Mini"]),
    select("Frage", "Welche Größe oder Stufen hat das Produkt?", [
      "Welche Größe oder Stufen hat das Produkt?", "Wie wird es eingesetzt?", "Wann kommt meine Bestellung?",
    ]),
  ], ["Fjelllicht Mini", "Wann kommt meine Bestellung?"], ([name, question]) => {
    if (question === "Wann kommt meine Bestellung?") return { title: "Übergabe an den Service", steps: ["Im öffentlichen Demo-Katalog gibt es keine Bestelldaten.", "Anna bietet eine Übergabe an. Die Vorführung erstellt kein Ticket."] };
    const index = question.startsWith("Welche") ? 0 : 1;
    const source = {
      "Nordpfad 28": ["Im Demo-Katalog ist ein Volumen von 28 Litern angegeben.", "Der Demo-Katalog führt den Rucksack als Tagesrucksack."],
      "Fjelllicht Mini": ["Im Demo-Katalog stehen drei Helligkeitsstufen.", "Der Demo-Katalog beschreibt die Leuchte als Camping-Licht."],
    };
    return { title: "Antwort aus dem Demo-Katalog", steps: [source[name][index], "Quelle: fiktiver Katalogeintrag „" + name + "“."] };
  });
  add("bergshop-lauf", "Betriebs- und Fehlerwege", "Testfall durchspielen", [
    select("Testfall", "Erfolgreicher Lauf", ["Erfolgreicher Lauf","Inhaltserstellung fehlgeschlagen","Serviceanfrage fehlt Kontext"]),
  ], ["Inhaltserstellung fehlgeschlagen"], ([scenario]) => ({
    title: scenario,
    steps: ({
      "Erfolgreicher Lauf": ["Auftrag verarbeitet.", "Produktseite und Freigabezustand dokumentiert.", "Gemessene Laufzeit getrennt vom Geschäftsnutzen erfassen."],
      "Inhaltserstellung fehlgeschlagen": ["Verarbeitung unterbrochen.", "Fehler zur Prüfung vormerken.", "Inhalte und Auslieferung bleiben bis zur Klärung stehen."],
      "Serviceanfrage fehlt Kontext": ["Antwort anhand der verfügbaren Katalogdaten prüfen.", "Weitere Angaben erfragen.", "Servicefälle separat auswerten."],
    })[scenario],
  }));
  add("bergshop-szenario", "Zeitaufwand vergleichen", "Szenario berechnen", [
    num("Artikel pro Monat", 150), num("Manueller Aufwand pro Artikel (Minuten)", 12),
    num("Aufwand mit Prototyp inklusive Prüfung (Minuten)", 6),
  ], [150, 6, 8], ([count, baseline, pilot]) => {
    if (count < 1 || !Number.isInteger(count) || baseline < 0 || pilot < 0) throw Error("Gib eine positive ganze Artikelzahl und nichtnegative Zeiten ein.");
    const hours = count * (baseline - pilot) / 60;
    const result = hours === 0 ? "Kein Zeitunterschied" : nf.format(Math.abs(hours)) + " Stunden " + (hours > 0 ? "weniger" : "mehr") + " Aufwand im Monat";
    return { title: result, steps: ["Rechnung: Artikel × Unterschied je Artikel ÷ 60.", "Reine Szenariorechnung. Die Eingaben sind Annahmen und kein gemessener ROI."] };
  });
  add("n8n-fristen", "Vertragsfristen prüfen", "Frist einordnen", [
    text("Fiktiver Vertrag", "Wartung Musterhalle"), num("Tage bis zur Frist", 6),
    select("Frist eindeutig?", "Ja", ["Ja","Nein"]),
  ], ["Wartung Musterhalle", 6, "Nein"], ([name, days, clarity]) => ({
    title: name, detail: clarity === "Nein" ? "Vertragsklausel zur Prüfung vorlegen."
      : days < 0 ? "Frist überschritten. Zuständige Stelle informieren."
      : days <= 7 ? "Wiedervorlage fällig. Erinnerung vorbereiten."
      : "Frist liegt außerhalb des Beispiel-Warnfensters von sieben Tagen.",
  }));
  add("n8n-rag", "Antworten mit Quellen", "Antwort prüfen", [
    select("Frage zum Musterhandbuch", "Wer prüft fehlende Angaben?", [
      "Wer prüft fehlende Angaben?", "Wann wird exportiert?", "Was kostet die Lieferung?",
    ]),
  ], ["Was kostet die Lieferung?"], ([question]) => {
    const snippets = {
      "Wer prüft fehlende Angaben?": ["Die zuständige Fachstelle prüft fehlende Angaben.", "Musterhandbuch · Abschnitt 2: Klärfälle."],
      "Wann wird exportiert?": ["Erst nach Prüfung und Freigabe wird ein Export vorbereitet.", "Musterhandbuch · Abschnitt 4: Freigabe."],
    };
    return snippets[question] ? { title: "Belegte Antwort", steps: snippets[question] }
      : { title: "Keine passende Quelle", detail: "Das Musterhandbuch enthält keinen Lieferpreis. Der Demo-Ablauf hält die Frage offen." };
  });
  cases.find(item => item.id === "n8n").alternative = ["Quittung Musterbüro", "Beschädigt", "Nein"];
})();
