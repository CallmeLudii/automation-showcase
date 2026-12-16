(() => {
  "use strict";
  const { products, statuses, start, update, answer, compare } = window.Bergshop;
  const app = document.querySelector("#bergshop-demo");
  if (!app) return;
  const page = app.dataset.page;
  const key = "bergshop-portfolio-v1";
  const empty = start();
  let state = empty;
  let storageAvailable = true;
  let question = "facts";
  let response = null;
  let feedback = "";
  const escape = (value) => String(value).replace(/[&<>"']/g, (char) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
  ));
  const button = (action, text) => '<button type="button" data-action="' + action + '">' + text + '</button>';
  const link = (href, text) => '<a class="button" href="' + href + '#demo">' + text + '</a>';
  const actions = (...items) => '<div class="berg-actions">' + items.join("") + '</div>';
  const product = () => products[state.product];
  const facts = () => '<dl class="berg-facts">' + product().facts.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join("") + '</dl>';
  const source = () => '<p class="berg-meta">Datenblatt ' + product().sku + ' · ' + product().category + '</p>';
  const section = (title, body) => '<section class="berg-panel"><h3>' + title + '</h3>' + body + '</section>';
  const waiting = (reason, href, label) => '<p>' + reason + '</p>' + actions(link(href, label));

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (saved && Object.hasOwn(products, saved.product) && Object.hasOwn(statuses, saved.stage) && Array.isArray(saved.events)) return saved;
    } catch {
      storageAvailable = false;
    }
    return empty;
  }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); }
    catch { storageAvailable = false; }
  }

  function intake() {
    const options = Object.entries(products).map(([id, value]) => '<option value="' + id + '"' + (id === state.product ? ' selected' : '') + '>' + value.name + '</option>').join("");
    const form = '<form data-form="start"><label>Demoprodukt<select name="product">' + options
      + '</select></label><label>Unterlagen<select name="sources"><option value="complete">Datenblatt und Foto</option><option value="missing"'
      + (state.image ? '' : ' selected') + '>Datenblatt ohne Foto</option></select></label>'
      + '<button type="submit">Neuen Vorgang starten</button></form>';
    let controls = actions(link("content.html", "Zu den Produktinhalten"));
    if (state.stage === "intake") {
      controls = actions(button("check", "Unterlagen prüfen"), state.image ? "" : button("add-photo", "Fotoreferenz nachreichen"));
    }
    return section("Ausgangsdaten wählen", form + '<p class="berg-meta">Ein neuer Vorgang ersetzt den bisherigen Demo-Durchlauf.</p>')
      + section("Unterlagen im aktuellen Vorgang", source() + facts() + '<p>Fotoreferenz · '
      + (state.image ? "vorhanden (simulierte Referenz)" : "fehlt, Foto nachreichen") + '</p>' + controls);
  }

  function content() {
    if (state.stage === "intake") return section("Auftrag wartet auf Unterlagen", waiting("Prüfe zuerst Datenblatt und Foto.", "eingang.html", "Zum Produkteingang"));
    if (state.stage === "failed") return section("Erstellung gestoppt", '<p>Der simulierte Rendering-Dienst war nicht erreichbar. Starte die Verarbeitung neu, sobald die Störung behoben ist.</p>'
      + actions(button("retry", "Störung beheben"), link("tests.html", "Zum Protokoll")));
    if (state.stage === "ready") return section(state.draft === "rejected" ? "Entwurf überarbeiten" : "Inhalte vorbereiten", source() + facts()
      + '<p>Aus dem Datenblatt entstehen vier zusammengehörige Entwürfe. Du kannst hier auch einen Fehler bei der Erstellung auslösen.</p>'
      + actions(button("generate", state.draft === "rejected" ? "Entwurf überarbeiten" : "Entwürfe erzeugen"), button("render-fail", "Erstellungsfehler auslösen")));
    return section("Vier Artefakte zur Prüfung", source() + '<details open><summary>Produkttext</summary><p>' + product().intro + '</p></details>'
      + '<details><summary>Bildbriefing</summary><p>Hauptaufnahme der Kategorie ' + product().category + ' mit neutralem Hintergrund. Merkmale des Referenzprodukts unverändert übernehmen.</p></details>'
      + '<details><summary>Videoauftrag</summary><ol><li>Produkt und Kategorie einblenden.</li><li>' + product().facts[0][1] + ' als belegtes Merkmal zeigen.</li><li>Mit Produktname und Verweis auf die Detailseite abschließen.</li></ol></details>'
      + '<details><summary>Produktseitenentwurf</summary><p>' + product().intro + '</p>' + facts() + '</details>'
      + actions(link("freigabe.html", "Zur redaktionellen Freigabe")));
  }

  function release() {
    if (state.stage === "published") return section("Veröffentlichte Produktseite", '<article class="berg-product"><p class="berg-meta">Bergshop · Demo-Katalog</p><h4>'
      + product().name + '</h4><p>' + product().intro + '</p>' + facts() + '</article>' + actions(link("anna.html", "Anna zum Produkt befragen")));
    if (state.stage === "approved") return section("Freigabe erteilt", '<p>Die Produktseite ist fertig. Liefere den freigegebenen Stand im Demo-Shop aus.</p>'
      + actions(button("publish", "Im Demo-Shop veröffentlichen")));
    if (state.stage === "review") return section("Redaktionelle Prüfung", '<p>Stimmen die Merkmale mit dem Datenblatt überein? Ist die Formulierung für den Shop geeignet?</p><blockquote>'
      + product().intro + '</blockquote>' + facts() + actions(button("approve", "Entwurf freigeben"), button("reject", "Zur Überarbeitung zurückgeben")));
    return section("Auslieferung gesperrt", '<p>Ein prüfbarer Seitenentwurf fehlt. Du kannst ausprobieren, wie der Prozess einen zu frühen Freigabeversuch protokolliert.</p>'
      + actions(button("approve", "Vorzeitige Freigabe testen"), link("content.html", "Zum Entwurf")));
  }

  function chat() {
    if (state.stage !== "published") return section("Demo-Katalog wartet auf Auslieferung", waiting("Veröffentliche zuerst ein freigegebenes Produkt.", "freigabe.html", "Zur Auslieferung"));
    const questions = { facts: "Welche Merkmale hat das Produkt?", delivery: "Wo ist meine Bestellung?", material: "Welche Materialprüfung liegt vor?" };
    const options = Object.entries(questions).map(([id, label]) => '<option value="' + id + '"' + (id === question ? ' selected' : '') + '>' + label + '</option>').join("");
    const form = '<form data-form="question"><label>Frage an Anna<select name="question">' + options + '</select></label>'
      + '<button type="submit">Antwort anzeigen</button></form>';
    const output = response ? '<div class="berg-answer"><p>' + response.text + '</p>'
      + (response.source ? '<p class="berg-meta">Quelle · Datenblatt ' + response.source + '</p>' : '') + '</div>' : '';
    const ticket = state.ticket ? '<p><strong>Servicefall DEMO-01</strong> · für die Übergabe vorgemerkt</p>'
      : response?.handoff ? actions(button("ticket", "Fiktiven Servicefall erfassen")) : '';
    return section("Anna zum Produkt befragen", source() + form + output + ticket + actions(link("tests.html", "Zum Ablaufprotokoll")));
  }

  function tests() {
    const journal = state.events.length ? '<ol class="berg-log">' + state.events.map((event) => '<li>' + escape(event) + '</li>').join("") + '</ol>'
      : '<p>Sobald du Unterlagen prüfst, erscheint hier der erste Eintrag.</p>';
    return section("Ablaufprotokoll des aktuellen Vorgangs", journal + actions(button("download", "Vorgang als JSON herunterladen"), link("wert.html", "Zum Pilotvergleich")));
  }

  const fmt = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
  const minutes = (value) => fmt.format(value) + " Minuten";
  function value() {
    const form = '<form data-form="compare"><label>Artikel pro Monat<input name="quantity" type="number" min="1" max="100000" required value="30"></label>'
      + '<label>Bisherige manuelle Minuten je Artikel<input name="manual" type="number" min="0" max="10000" step="0.1" required value="18"></label>'
      + '<label>Aktive Pilot-Minuten je Artikel<input name="pilot" type="number" min="0" max="10000" step="0.1" required value="11"></label>'
      + '<button type="submit">Szenario berechnen</button></form>';
    return section("Zeitannahmen vergleichen", '<p>Beispielwerte für die aktive Arbeitszeit. Berücksichtige Prüfung und Nacharbeit in der Pilot-Zeit.</p>'
      + form + '<div data-comparison aria-live="polite"></div>');
  }

  const views = { eingang: intake, content, freigabe: release, anna: chat, tests, wert: value };
  function render(focus = false) {
    app.innerHTML = '<div class="berg-state"><strong>' + product().name + '</strong><span>' + statuses[state.stage]
      + '</span></div><p class="berg-feedback" tabindex="-1" role="status">' + escape(feedback) + '</p>'
      + (!storageAvailable ? '<p>Der Browser speichert diesen Stand nicht seitenübergreifend. Öffne die Online-Demo für den vollständigen Durchlauf.</p>' : '')
      + '<div class="berg-panels">' + views[page]() + '</div>';
    if (focus) app.querySelector(".berg-feedback").focus();
  }

  function download() {
    const data = JSON.stringify({ demo: true, sku: product().sku, status: statuses[state.stage], events: state.events }, null, 2);
    const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "bergshop-demo-vorgang.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  app.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (!action) return;
    if (action === "download") { download(); return; }
    const updated = update(state, action);
    feedback = updated === state ? "Der Vorgang ist bereits auf diesem Stand." : updated.events.at(-1);
    state = updated;
    save();
    render(true);
  });

  app.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(event.target);
    switch (event.target.dataset.form) {
      case "start":
        state = start(fields.get("product"), fields.get("sources") === "complete");
        save();
        feedback = "Neuer Vorgang angelegt. Prüfe jetzt die Unterlagen.";
        render(true);
        break;
      case "question":
        question = fields.get("question");
        response = answer(state, question);
        feedback = "Anna hat geantwortet.";
        render(true);
        break;
      case "compare": {
        const result = compare(...["quantity", "manual", "pilot"].map((name) => Number(fields.get(name))));
        if (!result) return;
        app.querySelector("[data-comparison]").textContent = "Pro Monat · bisher " + minutes(result.manual) + ", im Pilot "
          + minutes(result.pilot) + ". " + (result.difference === 0 ? "Beide Szenarien ergeben den gleichen Zeitaufwand."
            : minutes(Math.abs(result.difference)) + (result.difference > 0 ? " weniger Aufwand im Pilot." : " mehr Aufwand im Pilot."));
        break;
      }
    }
  });
  window.addEventListener("pageshow", () => { state = read(); render(); });
})();
