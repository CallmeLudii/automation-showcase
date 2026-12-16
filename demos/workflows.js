(() => {
  "use strict";
  const groups = ["Prozesse und Projekte", "Daten und Betrieb", "Kreativtechnik", "Vorlagen und Skills"];
  const f = (label, sample, type = "text", options = []) => ({ label, sample, type, options });
  const n = (label, sample) => f(label, sample, "number");
  const s = (label, sample, options) => f(label, sample, "select", options);
  const a = (label, sample) => f(label, sample, "textarea");
  const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
  const fmt = value => number.format(value);
  const lines = value => value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const asRatio = (part, all) => all > 0 ? Math.round(part / all * 100) : null;
  const cases = [];
  const add = (group, id, title, summary, fields, run, action = "Auswerten") =>
    cases.push({ group: groups[group], id, title, summary, fields, run, action });

  add(0, "wertstrom-werkstatt-bpmn", "Wertstrom-Werkstatt", "Entwirf den Ablauf eines einfachen Prozesses mit einem Rückfragepfad.", [
    f("Prozessschritt nach dem Eingang", "Angebot prüfen"), f("Entscheidung", "Sind alle Angaben vorhanden?"),
    f("Schritt bei Ja", "An Freigabe übergeben"), f("Schritt bei Nein", "Fehlende Angaben anfragen"),
  ], ([first, question, yes, no]) => ({
    title: "Prozessskizze", steps: ["Vorgang geht ein", first, question, "Ja → " + yes, "Nein → " + no],
  }), "Prozess darstellen");

  add(0, "taktwerk-wertstrom", "Taktwerk", "Berechne den Kundentakt und prüfe, ob ein Prozessschritt hinter dem Bedarf zurückbleibt.", [
    n("Verfügbare Zeit je Schicht (Minuten)", 420), n("Bedarf je Schicht (Stück)", 70),
    n("Bearbeitungszeit pro Stück (Minuten)", 7),
  ], ([time, demand, cycle]) => {
    if (time <= 0 || demand <= 0 || cycle <= 0) throw Error("Zeit, Bedarf und Bearbeitungszeit müssen größer als null sein.");
    const takt = time / demand;
    return { title: "Kundentakt " + fmt(takt) + " Minuten", detail: cycle > takt
      ? "Die Bearbeitung überschreitet den Kundentakt um " + fmt(cycle - takt) + " Minuten pro Stück."
      : "Die Bearbeitung liegt im Kundentakt. Rechnerisch sind " + Math.floor(time / cycle) + " Stück je Schicht möglich." };
  });

  add(0, "reifegrad-matrix", "Reifegrad-Matrix", "Vergleiche drei Dimensionen anhand einer vereinfachten Reifegrad-Skala von 1 bis 5.", [
    s("Prozessdokumentation", "3", ["1","2","3","4","5"]), s("Datenqualität", "2", ["1","2","3","4","5"]),
    s("Kompetenz im Team", "4", ["1","2","3","4","5"]),
  ], values => {
    const scores = values.map(Number);
    const weakest = ["Prozessdokumentation", "Datenqualität", "Kompetenz im Team"].filter((_, i) => scores[i] === Math.min(...scores));
    return { title: "Durchschnitt " + fmt(scores.reduce((sum, value) => sum + value, 0) / scores.length) + " von 5",
      detail: "Niedrigste Bewertung: " + weakest.join(", ") + ". Diese Bereiche zuerst anhand konkreter Beobachtungen besprechen." };
  });

  add(0, "kpi-steckbriefe", "KPI-Steckbriefe", "Definiere eine Kennzahl und vergleiche den erreichten Anteil mit dem Zielwert.", [
    f("Name der Kennzahl", "Pünktlich erledigte Aufträge"), n("Erreichte Fälle", 42), n("Alle Fälle", 50),
    n("Ziel in Prozent", 90), f("Datenquelle", "Fiktiver Wochenexport"),
  ], ([label, part, all, goal, source]) => {
    if (all <= 0 || part < 0 || part > all || goal < 0 || goal > 100) throw Error("Prüfe Fallzahlen und Zielwert. Der Zielwert liegt zwischen 0 und 100.");
    const actual = part / all * 100;
    return { title: label + " · " + fmt(actual) + " %", steps: [
      "Berechnung: " + part + " ÷ " + all + " × 100", "Datenquelle: " + source,
      actual >= goal ? "Ziel erreicht." : "Unter dem Zielwert um " + fmt(goal - actual) + " Prozentpunkte.",
    ] };
  });

  add(0, "mueller-angebots-tracker", "Müller Angebots-Tracker", "Entscheide anhand des Alters und Status, wann ein fiktives Angebot Aufmerksamkeit braucht.", [
    f("Angebot", "Musterregal"), n("Tage seit Versand", 16),
    s("Status", "Offen", ["Offen", "Angenommen", "Abgelehnt"]),
  ], ([name, days, status]) => {
    if (days < 0 || !Number.isInteger(days)) throw Error("Gib eine ganze, nicht negative Anzahl an Tagen ein.");
    return { title: name, detail: status !== "Offen" ? "Abgeschlossen: " + status + "."
      : days >= 30 ? "30 Tage oder älter. Status im Vertrieb klären."
      : days >= 14 ? "Nachfassen ist fällig." : "Nachfassen ab Tag 14." };
  });

  add(0, "projekt-planer", "Projekt-Planer", "Plane ein Arbeitspaket mit Verantwortlichkeit und einem überprüfbaren Ergebnis.", [
    f("Arbeitspaket", "Prototyp mit Beispieldaten"), f("Verantwortliche Rolle", "Projektleitung"),
    f("Ergebnis für die Abnahme", "Drei Testfälle bis zum Ende vorführen"),
    s("Status", "In Arbeit", ["Geplant", "In Arbeit", "Blockiert", "Erledigt"]),
  ], ([name, owner, done, status]) => ({
    title: name, steps: ["Status: " + status, "Verantwortung: " + owner, "Abnahme: " + done,
      status === "Blockiert" ? "Nächster Schritt: Hindernis und Entscheidungsbedarf festhalten." : "Nächster Schritt: Abnahmekriterium beim nächsten Review prüfen."],
  }), "Arbeitspaket erstellen");

  add(0, "change-kompass", "Change-Kompass", "Wähle die Projektphase und erhalte eine passende Frage für den nächsten Workshop.", [
    f("Vorhaben", "Digitale Bearbeitung von Testbelegen"),
    s("Phase", "Pilot", ["Vorbereitung", "Pilot", "Einführung", "Verankerung"]),
  ], ([project, phase]) => ({
    title: project + " · " + phase,
    detail: ({
      Vorbereitung: "Stakeholder-Analyse: Welche Teams ändern ihren Ablauf und wer entscheidet über Ausnahmen?",
      Pilot: "Feedback-Schleife: Welche drei Rückmeldungen sammelt das Team, bevor der Pilot ausgeweitet wird?",
      Einführung: "Kommunikationsplan: Wer muss wissen, ab wann der neue Ablauf gilt und wo Hilfe zu bekommen ist?",
      Verankerung: "Review: Welche Kennzahl und welche Rückmeldungen zeigen, ob der Ablauf im Alltag angenommen wird?",
    })[phase],
  }), "Workshop-Frage finden");

  add(0, "visionhub", "VisionHub", "Prüfe zwei Abhängigkeiten eines Vorhabens und leite den nächsten Schritt ab.", [
    f("Vorhaben", "Terminplanung als kleiner Pilot"),
    s("Entscheidung zum Pilot", "Freigegeben", ["Offen","Freigegeben"]),
    s("Demo-Daten", "Fehlen", ["Fehlen","Vorbereitet"]),
  ], ([name, approval, data]) => ({
    title: name, steps: [
      approval === "Freigegeben" ? "Pilotumfang freigegeben." : "Pilotumfang mit der Projektleitung klären.",
      data === "Vorbereitet" ? "Demo-Daten vorbereitet." : "Fiktive Demo-Daten vorbereiten.",
      approval === "Freigegeben" && data === "Vorbereitet" ? "Vorführung kann geplant werden." : "Vorführung nach den offenen Voraussetzungen planen.",
    ],
  }));

  add(0, "auftragswerk", "Auftragswerk", "Verfolge eine Anfrage bis zur Terminplanung. Der Demo-Ablauf bleibt in dieser Ansicht.", [
    f("Auftragstitel", "Montage eines Musterregals"),
    s("Angaben vollständig?", "Nein", ["Nein","Ja"]),
    s("Termin vorhanden?", "Nein", ["Nein","Ja"]),
  ], ([name, complete, slot]) => ({
    title: name, steps: ["Anfrage aufgenommen.",
      complete === "Ja" ? "Angaben vollständig." : "Klärfall: Fehlende Angaben einholen.",
      complete === "Nein" ? "Terminauswahl zurückstellen." : slot === "Ja" ? "Termin zur Bestätigung vorlegen." : "Neuen Terminvorschlag erstellen."],
  }));

  add(0, "bergshop", "Bergshop", "Simuliere die Übergabe vom Produktdatenblatt bis zur Freigabe. Die Ausgabe basiert auf festen Regeln.", [
    f("Fiktives Produkt", "Wanderrucksack Nordpfad"),
    s("Datenblatt und Foto", "Vollständig", ["Unvollständig","Vollständig"]),
    s("Redaktionelle Freigabe", "Offen", ["Offen","Erteilt"]),
  ], ([title, input, review]) => ({
    title, steps: input === "Vollständig"
      ? ["Produktinformationen angenommen.", "Produkttext, Bildauftrag und Seitenentwurf zur Prüfung vorgesehen.",
        review === "Erteilt" ? "Freigabe erteilt. Veröffentlichung kann veranlasst werden." : "Freigabe offen. Auslieferung bleibt gesperrt."]
      : ["Eingang geprüft.", "Datenblatt und Foto vervollständigen.", "Der Auftrag wartet auf die fehlenden Angaben."],
  }), "Pipeline simulieren");

  add(0, "n8n", "n8n · Beleg-Klärfall", "Erprobe eine vereinfachte Entscheidung für einen fiktiven Beleg. Die Demo löst keine externen Aktionen aus.", [
    f("Belegname", "Quittung Musterbüro"), s("Lesbarkeit", "Unklar", ["Lesbar","Unklar","Beschädigt"]),
    s("Beträge plausibel?", "Nein", ["Ja","Nein"]),
  ], ([file, readable, amounts]) => ({
    title: file,
    detail: readable === "Beschädigt" ? "Fehlerpfad: Neue Datei anfragen."
      : readable === "Unklar" || amounts === "Nein" ? "Klärfall: Zur menschlichen Prüfung vorlegen."
      : "Regulärer Pfad: Strukturierte Belegdaten für die fachliche Freigabe bereitstellen.",
  }), "Beleg einordnen");

  add(1, "modell-entscheider", "Modell-Entscheider", "Leite aus Aufgabe und Datenort Kriterien für einen Modellvergleich ab.", [
    s("Aufgabe", "Klassifikation", ["Klassifikation","Zusammenfassung","Dokumentenfragen","Bildanalyse"]),
    s("Datenort", "Lokal", ["Lokal","Freigegebener Dienst"]),
    s("Budgetrahmen", "Niedrig", ["Niedrig","Flexibel"]),
  ], ([job, location, budget]) => ({
    title: "Prüfplan für " + job, steps: [
      location === "Lokal" ? "Nur Modelle für lokale Ausführung vergleichen." : "Freigegebene Dienste und deren Verarbeitungsvorgaben vergleichen.",
      job === "Bildanalyse" ? "Ein visuelles Modell mit repräsentativen Bildern testen." : "Mit einem festen Satz fiktiver Texte testen.",
      budget === "Niedrig" ? "Qualität und Aufwand zuerst mit einem kleinen Modell prüfen." : "Ausgabequalität, Laufzeit und Kosten pro Fall gemeinsam messen.",
    ],
  }));

  add(1, "ki-recht-radar", "KI-Recht-Radar", "Sammle für ein fiktives Vorhaben offene Fragen für die zuständige Fachstelle.", [
    f("KI-Anwendung", "Interner Textassistent"),
    s("Verarbeitet das Beispiel personenbezogene Daten?", "Ungeklärt", ["Nein","Ja","Ungeklärt"]),
    s("Beeinflusst die Ausgabe eine Entscheidung über Personen?", "Nein", ["Nein","Ja","Ungeklärt"]),
  ], ([name, personal, effect]) => ({
    title: name + " · Gesprächsgrundlage", steps: [
      personal === "Nein" ? "Datenannahme und Beispielquellen dokumentieren." : "Datenkategorien und Zuständigkeit zur Prüfung vorlegen.",
      effect === "Nein" ? "Vorgesehenen Einsatz und Grenzen schriftlich festhalten." : "Einfluss auf Entscheidungen mit der Fachstelle untersuchen.",
      "Offene Fragen im Review besprechen. Die Demo nimmt keine rechtliche Einstufung vor.",
    ],
  }));

  add(1, "dsfa-betriebscheck", "DSFA-Betriebscheck", "Verfolge eine Schutzmaßnahme und die Wiedervorlage in einem fiktiven Projekt.", [
    f("Schutzmaßnahme", "Wiederherstellung testen"), s("Prüfstatus", "Getestet", ["Offen","Umgesetzt","Getestet"]),
    s("Wiedervorlage", "Überfällig", ["Aktuell","Überfällig"]),
  ], ([measure, test, due]) => ({
    title: measure,
    detail: test === "Getestet" && due === "Aktuell" ? "Prüfnachweis dokumentieren. Eine neue Wiedervorlage vereinbaren."
      : "Offener Prüfpunkt: " + (test !== "Getestet" ? "Umsetzung und Test nachvollziehen." : "Wiederholungstest durchführen und dokumentieren.")
      + " Die Freigabe entscheidet die zuständige Person.",
  }));

  add(1, "sicherheits-selbstcheck", "Sicherheits-Selbstcheck", "Sammle offene Nachweise vor dem Start eines fiktiven Projekts.", [
    s("Zuständigkeiten dokumentiert?", "Ja", ["Ja","Offen"]),
    s("Zugriffsrollen geprüft?", "Offen", ["Ja","Offen"]),
    s("Wiederherstellung geprüft?", "Offen", ["Ja","Offen"]),
  ], values => {
    const items = ["Zuständigkeit festlegen.", "Zugriffsrollen mit einem Testkonto prüfen.", "Wiederherstellung testen und Ergebnis dokumentieren."];
    const pending = items.filter((_, i) => values[i] === "Offen");
    return pending.length ? { title: pending.length + " offene Prüfaufgaben", steps: pending }
      : { title: "Alle drei Punkte erfasst", detail: "Nachweise im Review durchgehen. Die Übersicht bescheinigt keinen Sicherheitsstatus." };
  });

  add(1, "sql-werkstatt", "SQL-Werkstatt", "Berechne eine kleine SQL-artige Aggregation auf frei eingebbaren Mengen. Die Demo verbindet sich mit keiner Datenbank.", [
    a("Datensatz: Kategorie,Menge pro Zeile", "Offen,3\nErledigt,2\nOffen,4"),
    s("Abfrage", "SUM je Kategorie", ["SUM je Kategorie","COUNT je Kategorie","SUM gesamt"]),
  ], ([records, mode]) => {
    const parsed = lines(records).map(line => line.split(",").map(value => value.trim()));
    if (!parsed.length || parsed.some(row => row.length !== 2 || !row[0] || !row[1] || !Number.isFinite(Number(row[1]))))
      throw Error("Verwende pro Zeile genau Kategorie,Menge. Beispiel: Offen,3.");
    const results = new Map();
    for (const [label, value] of parsed) {
      const key = mode === "SUM gesamt" ? "Gesamt" : label;
      results.set(key, (results.get(key) || 0) + (mode === "COUNT je Kategorie" ? 1 : Number(value)));
    }
    const query = mode === "SUM gesamt" ? "SELECT SUM(menge) FROM demo"
      : "SELECT kategorie, " + (mode === "COUNT je Kategorie" ? "COUNT(*)" : "SUM(menge)") + " FROM demo GROUP BY kategorie";
    return { title: mode, detail: query, steps: [...results].map(([key, value]) => key + " · " + fmt(value)) };
  }, "Aggregation berechnen");

  add(1, "metabase-light", "Metabase-Light", "Berechne eine Kennzahl aus selbst eingegebenen Summen für ein kleines Reporting.", [
    n("Aufträge insgesamt", 18), n("Erledigte Aufträge", 12), n("Umsatz im Beispiel (Euro)", 2400),
  ], ([all, done, sales]) => {
    if (all <= 0 || done < 0 || done > all || sales < 0) throw Error("Prüfe die Eingaben. Erledigte Aufträge dürfen die Gesamtzahl nicht übersteigen.");
    return { title: "Berichtsübersicht", steps: [
      "Erledigungsquote: " + asRatio(done, all) + " %", "Noch offen: " + (all - done),
      "Umsatz je Auftrag: " + fmt(sales / all) + " €",
    ] };
  });

  add(1, "opendesk", "OpenDesk", "Erstelle eine Ticketvorschau und entscheide, wohin sie weitergeleitet würde.", [
    f("Fiktive Anfrage", "Produktinformationen fehlen"),
    s("Kategorie", "Produktfrage", ["Produktfrage","Technischer Fehler","Allgemeine Anfrage"]),
    s("Priorität", "Normal", ["Niedrig","Normal","Hoch"]),
  ], ([title, category, priority]) => ({
    title: "Demo-Ticket · " + title, steps: [
      "Status: Neu", "Priorität: " + priority,
      "Team: " + ({ Produktfrage:"Fachservice", "Technischer Fehler":"IT-Support", "Allgemeine Anfrage":"Service-Eingang" })[category],
      "Das Ticket wurde nur für diese Ansicht erzeugt.",
    ],
  }), "Ticketvorschau erzeugen");

  add(1, "erik-hub", "Erik HUB", "Führe eine fiktive Notiz, einen Termin und eine Nachricht zu einem Tagesbriefing zusammen.", [
    f("Notiz", "Demo-Prototyp vorbereiten"), f("Termin", "10:00 Pilotbesprechung"), f("Nachricht", "Beispieldaten stehen bereit"),
  ], ([note, meeting, mail]) => ({
    title: "Tagesbriefing", steps: ["Termin · " + meeting, "Nachricht · " + mail, "Nächste Aufgabe · " + note],
  }), "Briefing erstellen");

  add(2, "papercut-ui", "Papercut-UI", "Erstelle eine Mini-Präsentation aus einer Überschrift, einem Ziel und einem Ergebnis.", [
    f("Überschrift", "Pilot im Einkauf"), f("Ziel", "Weniger Rückfragen zu Standardbestellungen"),
    f("Beispielergebnis", "3 von 4 Testanfragen vollständig"),
  ], ([title, target, result]) => ({
    title: "Mini-Präsentation", slides: [[title, "Das Vorhaben"], ["Ziel", target], ["Ergebnis", result]],
  }), "Folien erzeugen");

  add(2, "papercut-generator", "Papercut-Generator", "Erzeuge eine kleine geschichtete Landschaft aus einem Seed und einem gewählten Motiv.", [
    n("Seed", 27), s("Motiv", "Abend", ["Abend","Morgen","Mondnacht"]),
  ], ([seed, theme]) => ({
    title: theme + " · Seed " + seed, landscape: { seed, theme },
    detail: "Derselbe Seed mit demselben Motiv ergibt dieselbe Komposition.",
  }), "Landschaft erzeugen");

  add(2, "dj-lernpult", "DJ-Lernpult", "Erzeuge einen kurzen Rhythmus zum Nachklatschen. Die Töne werden im Browser synthetisiert.", [
    n("Tempo in BPM", 90), s("Rhythmus", "Jeder zweite Schlag", ["Jeder Schlag","Jeder zweite Schlag","Abwechselnd hoch und tief"]),
  ], ([tempo, group]) => {
    validTempo(tempo);
    const notes = group === "Jeder Schlag" ? [440,440,440,440]
      : group === "Jeder zweite Schlag" ? [440,0,440,0] : [440,660,440,660];
    return { title: group, audio: { tempo, notes }, detail: "Höre den Rhythmus und klatsche zu den hörbaren Schlägen." };
  });

  add(2, "mix-station", "Mix-Station", "Mische zwei synthetische Signalfolgen anhand einer Crossfader-Position.", [
    n("Tempo in BPM", 112), n("Crossfader (0 = A, 100 = B)", 35),
  ], ([tempo, position]) => {
    validTempo(tempo);
    if (position < 0 || position > 100) throw Error("Setze den Crossfader auf einen Wert zwischen 0 und 100.");
    return { title: "Crossfader-Vorschau", audio: { tempo, notes: [196,0,196,0], second: [0,330,0,392], mix: position / 100 },
      detail: "Deck A " + fmt(100 - position) + " %, Deck B " + fmt(position) + " %. Gleiche Lautstärke der Quellsignale angenommen." };
  });

  add(2, "dj-nachbau", "DJ-Nachbau", "Simuliere ein Eingabeereignis eines Controllers. Ein echtes Gerät wird nicht angesprochen.", [
    s("Bedienelement", "Lautstärke", ["Lautstärke","Crossfader","Tempo"]), n("Rohwert (0–127)", 96),
  ], ([control, value]) => {
    if (value < 0 || value > 127 || !Number.isInteger(value)) throw Error("Gib einen ganzzahligen Rohwert von 0 bis 127 ein.");
    const percent = value / 127;
    const mapped = control === "Tempo" ? fmt((percent - .5) * 32) + " % Tempo"
      : control === "Crossfader" ? fmt(percent * 100) + " % Richtung Deck B" : fmt(percent * 100) + " % Pegel";
    return { title: control + " · " + mapped, steps: ["Eingabe: " + value, "Normiert: " + fmt(percent), "Abgebildet: " + mapped] };
  });

  add(2, "studio-nachbau", "Studio-Nachbau", "Programmiere eine kurze Tonfolge aus acht Schritten. Der Browser erzeugt die Töne.", [
    n("Tempo in BPM", 116), f("Acht Notenstufen (0 = Pause, 1 bis 5 = Ton)", "1 0 3 0 4 5 3 0"),
  ], ([tempo, pattern]) => {
    validTempo(tempo);
    const steps = pattern.split(/\s+/);
    if (steps.length !== 8 || steps.some(step => !/^[0-5]$/.test(step))) throw Error("Gib acht durch Leerzeichen getrennte Ziffern von 0 bis 5 ein.");
    const scale = [0, 262, 294, 330, 392, 440];
    return { title: "Acht-Schritt-Sequenz", detail: steps.join(" · "), audio: { tempo: tempo * 2, notes: steps.map(step => scale[Number(step)]) } };
  });

  add(2, "gartenkueche", "Gartenküche", "Erhalte eine vegetarische Kochidee anhand von Kochzeit und Haushaltsgröße.", [
    n("Personen", 3), n("Verfügbare Zeit in Minuten", 25),
    s("Wunsch", "Warm", ["Warm","Kalt"]),
  ], ([people, time, style]) => {
    if (people < 1 || !Number.isInteger(people) || time < 5) throw Error("Gib mindestens eine Person und fünf Minuten an.");
    const idea = time < 15 ? (style === "Warm" ? "Warmer Bohnen-Toast" : "Gurkenbrot mit Joghurt")
      : style === "Warm" ? "Gemüse-Couscous" : "Kichererbsensalat";
    return { title: idea, detail: "Idee für " + people + " Personen bei " + time + " Minuten verfügbarer Zeit." };
  });

  add(2, "gluecks-galaxy", "Glücks Galaxy", "Baue eine kurze Kundenreise und mache einen offenen Übergabepunkt sichtbar.", [
    f("Erster Kontaktpunkt", "Kontaktformular"), f("Nächster Kontaktpunkt", "Beratung"),
    f("Offene Frage bei der Übergabe", "Wer übernimmt die Rückmeldung?"),
  ], ([first, next, question]) => ({
    title: "Kundenreise", steps: [first, "Übergabe prüfen: " + question, next],
  }), "Kundenreise darstellen");

  add(3, "skill-geruest", "Skill-Gerüst", "Formuliere, wann ein Skill aktiv wird und was am Ende vorliegen soll.", [
    f("Name", "projektstatus"), f("Auslöser", "Wenn eine Statuszusammenfassung angefragt wird"),
    f("Ergebnis", "Fortschritt, Risiken und Entscheidung in drei Punkten"),
  ], ([name, trigger, output]) => ({
    title: "Entwurf · " + name, steps: ["Einsatz: " + trigger, "Ergebnis: " + output,
      "Prüffall: Eine passende und eine unpassende Anfrage mit dem Entwurf testen."],
  }), "Skill-Entwurf erzeugen");

  add(3, "arbeitsstil-export", "Arbeitsstil-Export", "Prüfe, wie sich zwei frei formulierte Arbeitsregeln als neutrales Beispiel bündeln lassen.", [
    f("Wie soll eine Antwort aufgebaut sein?", "Zuerst Ergebnis nennen"),
    f("Wie sollen Unsicherheiten gekennzeichnet sein?", "Offene Annahmen ausdrücklich benennen"),
  ], ([priority, uncertainty]) => ({
    title: "Übertragbare Arbeitsregeln", steps: [priority, uncertainty,
      "Prüffrage: Liefert dieselbe fiktive Aufgabe bei diesen Regeln ein nachvollziehbarer aufgebautes Ergebnis?"],
  }), "Regeln bündeln");

  add(3, "n8n-notizzettel", "n8n-Notizzettel", "Erstelle eine Dokumentationsnotiz für einen frei erfundenen Workflow-Schritt.", [
    f("Node-Name", "Pflichtfelder prüfen"), f("Eingabe", "Fiktiver Auftrag"),
    f("Verarbeitung", "Vorhandensein der Artikelnummer prüfen"), f("Ausgabe", "Vollständig oder Klärfall"),
  ], ([node, input, task, output]) => ({
    title: "Sticky Note · " + node, steps: ["Eingabe: " + input, "Verarbeitung: " + task, "Ausgabe: " + output],
  }), "Notizzettel erstellen");

  function validTempo(tempo) {
    if (tempo < 40 || tempo > 200) throw Error("Verwende ein Tempo zwischen 40 und 200 BPM.");
  }

  globalThis.portfolioCases = { groups, cases };
})();
