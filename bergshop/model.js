((root) => {
  "use strict";
  const products = {
    nordpfad: {
      sku: "DEMO-BS-028", name: "Nordpfad 28", category: "Tagesrucksack",
      facts: [["Volumen", "28 Liter"], ["Gewicht", "860 g"], ["Ausstattung", "Gepolsterter Hüftgurt"]],
      intro: "Der Nordpfad 28 ist ein Tagesrucksack mit 28 Litern Volumen. Er wiegt 860 g und verfügt über einen gepolsterten Hüftgurt."
    },
    fjelllicht: {
      sku: "DEMO-BS-014", name: "Fjelllicht Mini", category: "Campingleuchte",
      facts: [["Betriebsmodi", "3 Helligkeitsstufen"], ["Gewicht", "110 g"], ["Anschluss", "USB-C"]],
      intro: "Die Fjelllicht Mini ist eine Campingleuchte mit drei Helligkeitsstufen. Sie wiegt 110 g und besitzt einen USB-C-Anschluss."
    }
  };

  function start(product = "nordpfad", image = true) {
    if (!Object.hasOwn(products, product)) throw new Error("Unbekanntes Demoprodukt.");
    return { product, sheet: true, image, draft: "open", stage: "intake", ticket: false, events: [] };
  }

  function update(state, action) {
    const change = (patch, event) => ({ ...state, ...patch, events: [...state.events, event] });
    switch (action) {
      case "check":
        if (state.stage !== "intake") return state;
        if (!state.sheet || !state.image) return change({}, "Eingang blockiert. Eine Quelle fehlt.");
        return change({ stage: "ready" }, "Datenblatt und Foto geprüft. Auftrag bereit.");
      case "add-photo":
        if (state.stage !== "intake" || state.image) return state;
        return change({ image: true }, "Fiktive Fotoreferenz nachgereicht.");
      case "render-fail":
        if (state.stage !== "ready") return state;
        return change({ stage: "failed" }, "Inhaltserstellung abgebrochen. Auslieferung bleibt gesperrt.");
      case "retry":
        if (state.stage !== "failed") return state;
        return change({ stage: "ready" }, "Fehler behoben. Der Auftrag kann erneut verarbeitet werden.");
      case "generate":
        if (state.stage !== "ready") return state;
        return change({ stage: "review", draft: "open" }, "Text, Bildbriefing, Videoauftrag und Produktseitenentwurf erstellt.");
      case "reject":
        if (state.stage !== "review") return state;
        return change({ stage: "ready", draft: "rejected" }, "Redaktion gibt den Entwurf zur Überarbeitung zurück.");
      case "approve":
        if (state.stage !== "review") {
          if (state.stage === "published" || state.stage === "approved") return state;
          return change({}, "Freigabe abgewiesen. Es liegt kein fertiger Entwurf vor.");
        }
        return change({ stage: "approved" }, "Redaktion hat den Seitenentwurf freigegeben.");
      case "publish":
        if (state.stage !== "approved") return state;
        return change({ stage: "published" }, "Produktseite im Demo-Shop ausgeliefert.");
      case "ticket":
        if (state.stage !== "published" || state.ticket) return state;
        return change({ ticket: true }, "Offene Frage als fiktiven Servicefall erfasst.");
      default:
        return state;
    }
  }

  function answer(state, question) {
    if (state.stage !== "published") return { text: "Im Demo-Katalog ist noch kein Produkt für diesen Vorgang verfügbar.", handoff: false };
    const product = products[state.product];
    if (question === "facts") return { text: product.facts.map(([key, value]) => key + " · " + value).join(" / "), source: product.sku, handoff: false };
    if (question === "delivery") return { text: "Zu deiner Bestellung liegt im Demo-Katalog kein Lieferstatus vor. Der Service kann den Vorgang übernehmen.", handoff: true };
    return { text: "Das Datenblatt enthält dazu keine Angabe. Der Service kann die Frage prüfen.", handoff: true };
  }

  function compare(quantity, manual, pilot) {
    if (![quantity, manual, pilot].every(Number.isFinite) || quantity <= 0 || !Number.isInteger(quantity) || manual < 0 || pilot < 0) return null;
    return { manual: quantity * manual, pilot: quantity * pilot, difference: quantity * (manual - pilot) };
  }

  const statuses = {
    intake: "Eingang offen", ready: "Eingang geprüft", failed: "Inhaltserstellung unterbrochen",
    review: "Entwurf zur Prüfung", approved: "Redaktionell freigegeben", published: "Im Demo-Shop veröffentlicht"
  };
  const model = { products, statuses, start, update, answer, compare };
  if (typeof module !== "undefined" && module.exports) module.exports = model;
  else root.Bergshop = model;
})(globalThis);
