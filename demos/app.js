(() => {
  "use strict";
  const { groups, cases } = globalThis.portfolioCases;
  const byId = new Map(cases.map(item => [item.id, item]));
  const view = document.querySelector("#view");
  const navigation = document.querySelector("#navigation");
  const filter = document.querySelector("#filter");
  const stage = document.querySelector("#arbeitsbereich");
  const normalize = value => value.toLocaleLowerCase("de").normalize("NFD").replace(/\p{Diacritic}/gu, "");
  let audioContext;
  let playing = [];

  function element(tag, value) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function link(item, current) {
    const anchor = element("a", item.title);
    anchor.href = "#" + item.id;
    if (item.id === current) anchor.setAttribute("aria-current", "page");
    return anchor;
  }

  function matches(search) {
    const query = normalize(search.trim());
    return cases.filter(item => normalize(item.title + " " + item.summary + " " + item.group).includes(query));
  }

  function renderNavigation(id) {
    const visible = matches(filter.value);
    navigation.replaceChildren();
    for (const group of groups) {
      const items = visible.filter(item => item.group === group);
      if (!items.length) continue;
      navigation.append(element("h2", group), ...items.map(item => link(item, id)));
    }
    if (!visible.length) navigation.append(element("p", "Keine passende Vorführung gefunden."));
  }

  function hero(title, description) {
    const intro = element("div");
    intro.className = "hero";
    intro.append(element("h1", title), element("p", description));
    return intro;
  }

  function overview() {
    const listings = element("div");
    listings.className = "overview";
    for (const group of groups) {
      const section = element("section");
      section.append(element("h2", group), ...cases.filter(item => item.group === group).map(item => link(item)));
      listings.append(section);
    }
    view.replaceChildren(hero("Werkzeuge ausprobieren", "Wähle eine Vorführung, gib eigene Testwerte ein oder lade ein erfundenes Beispiel. Jede Vorführung zeigt einen abgegrenzten Ablauf."), listings);
  }

  function field(def, index) {
    const wrapper = element("div");
    wrapper.className = "field";
    const label = element("label", def.label);
    const input = element(def.type === "select" ? "select" : def.type === "textarea" ? "textarea" : "input");
    input.id = "value-" + index;
    label.htmlFor = input.id;
    if (def.type === "select") {
      const placeholder = element("option", "Bitte auswählen");
      placeholder.value = "";
      input.append(placeholder, ...def.options.map(value => {
        const option = element("option", value);
        option.value = value;
        return option;
      }));
    }
    if (input.tagName === "INPUT") {
      input.type = def.type;
      if (def.type === "number") input.step = "any";
      else input.maxLength = 180;
    }
    if (input.tagName === "TEXTAREA") input.maxLength = 3000;
    input.required = true;
    wrapper.append(label, input);
    return { wrapper, input };
  }

  function stopAudio() {
    for (const oscillator of playing) oscillator.stop();
    playing = [];
  }

  async function playAudio(audio) {
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) throw Error("Dieser Browser unterstützt keine Audio-Ausgabe für die Demo.");
    audioContext ??= new Audio();
    await audioContext.resume();
    stopAudio();
    const now = audioContext.currentTime + 0.025;
    const beat = 60 / audio.tempo;
    const track = (notes, volume, type) => {
      notes.forEach((value, i) => {
        if (!value || volume <= 0) return;
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = now + i * beat;
        const end = start + Math.min(.25, beat * .8);
        oscillator.type = type;
        oscillator.frequency.value = value;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(volume * .09, start + .015);
        gain.gain.linearRampToValueAtTime(0, end);
        oscillator.connect(gain).connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(end + .008);
        playing.push(oscillator);
        oscillator.addEventListener("ended", () => {
          playing = playing.filter(node => node !== oscillator);
          oscillator.disconnect();
          gain.disconnect();
        }, { once: true });
      });
    };
    track(audio.notes, audio.second ? 1 - audio.mix : 1, "sine");
    if (audio.second) track(audio.second, audio.mix, "triangle");
  }

  function landscape({ seed, theme }) {
    const canvas = element("canvas");
    canvas.width = 480;
    canvas.height = 228;
    canvas.className = "landscape";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Schichtlandschaft mit einem Himmelskörper");
    const context = canvas.getContext("2d");
    if (!context) return element("p", "Die Vorschau benötigt Canvas-Unterstützung.");
    const palettes = {
      Abend: ["#6c4a68", "#eab277", "#6e506c", "#453452", "#2f2341"],
      Morgen: ["#d9b8a7", "#fff1bd", "#af8291", "#765e80", "#3e4561"],
      Mondnacht: ["#332a50", "#efdcbd", "#575080", "#413861", "#241c3d"],
    };
    const [sky, sun, ...peaks] = palettes[theme];
    context.fillStyle = sky;
    context.fillRect(0, 0, canvas.width, canvas.height);
    let state = Math.trunc(seed) >>> 0;
    const random = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
    context.beginPath();
    context.arc(275 + random() * 150, 57, 28, 0, 2 * Math.PI);
    context.fillStyle = sun;
    context.fill();
    peaks.forEach((color, i) => {
      context.beginPath();
      context.moveTo(0, 102 + i * 32);
      for (let x = 0; x <= 480; x += 40) context.lineTo(x, 97 + i * 38 + random() * 65);
      context.lineTo(480, 228);
      context.lineTo(0, 228);
      context.closePath();
      context.fillStyle = color;
      context.fill();
    });
    return canvas;
  }

  function display(result, output) {
    output.replaceChildren(element("p"));
    output.firstChild.append(element("strong", result.title));
    if (result.detail) output.append(element("p", result.detail));
    if (result.steps) {
      const steps = element("ol");
      steps.append(...result.steps.map(text => element("li", text)));
      output.append(steps);
    }
    if (result.landscape) output.append(landscape(result.landscape));
    if (result.audio) {
      const play = element("button", "Tonbeispiel abspielen");
      const message = element("p");
      play.addEventListener("click", async () => {
        try {
          await playAudio(result.audio);
          message.textContent = "Tonbeispiel gestartet.";
        } catch (error) {
          message.textContent = error.message;
        }
      });
      output.append(play, message);
    }
    if (result.slides) {
      let index = 0;
      const slide = element("p");
      const next = element("button", "Nächste Folie");
      const update = () => {
        const [title, body] = result.slides[index];
        slide.textContent = (index + 1) + "/" + result.slides.length + " · " + title + " — " + body;
      };
      next.addEventListener("click", () => {
        index = (index + 1) % result.slides.length;
        update();
      });
      update();
      output.append(slide, next);
    }
  }

  function practice(item, showHeading = true) {
    const columns = element("div");
    columns.className = "practice";
    const form = element("form");
    form.autocomplete = "off";
    const controls = item.fields.map(field);
    const actions = element("div");
    actions.className = "actions";
    const submit = element("button", item.action);
    submit.type = "submit";
    const example = element("button", "Beispiel laden");
    example.type = "button";
    const clear = element("button", "Leeren");
    clear.type = "reset";
    actions.append(submit, example);
    if (item.alternative) {
      const alternative = element("button", "Abweichenden Fall laden");
      alternative.type = "button";
      alternative.addEventListener("click", () => {
        controls.forEach(({ input }, index) => {
          input.value = item.alternative[index];
        });
        emptyResult("Abweichender Fall geladen. Starte die Auswertung.");
      });
      actions.append(alternative);
    }
    actions.append(clear);
    form.append(element("h2", "Eingaben"), ...controls.map(control => control.wrapper), actions);
    const result = element("section");
    result.className = "result";
    const output = element("div", "Fülle die Felder aus oder lade ein erfundenes Beispiel.");
    output.setAttribute("role", "status");
    result.append(element("h2", "Ergebnis"), output);
    const emptyResult = text => {
      stopAudio();
      output.textContent = text;
    };
    example.addEventListener("click", () => {
      controls.forEach(({ input }, index) => {
        input.value = item.fields[index].sample;
      });
      emptyResult("Beispieldaten geladen. Starte die Auswertung.");
    });
    form.addEventListener("reset", () => emptyResult("Eingaben geleert. Die Demo ist bereit für einen neuen Fall."));
    form.addEventListener("submit", event => {
      event.preventDefault();
      stopAudio();
      try {
        const values = controls.map(({ input }) => {
          if (!input.value.trim()) throw Error("Bitte fülle alle Felder aus.");
          return input.type === "number" ? input.valueAsNumber : input.value.trim();
        });
        if (values.some(Number.isNaN)) throw Error("Bitte gib gültige Zahlen ein.");
        display(item.run(values), output);
      } catch (error) {
        const note = element("p", error.message);
        note.className = "error";
        output.replaceChildren(note);
      }
    });
    columns.append(form, result);
    view.replaceChildren(...(showHeading ? [hero(item.title, item.summary)] : []), columns);
  }

  function route(focus = false) {
    stopAudio();
    const id = location.hash.slice(1);
    const item = byId.get(id);
    renderNavigation(id);
    if (item) practice(item);
    else overview();
    document.title = (item?.title ?? "Demo-Labor") + " · Erik Rusert-Beck";
    if (focus) stage.focus();
  }

  document.querySelector(".skip")?.addEventListener("click", event => {
    event.preventDefault();
    stage.focus();
  });
  filter?.addEventListener("input", () => renderNavigation(location.hash.slice(1)));
  const embedded = byId.get(document.body.dataset.demo);
  if (embedded) practice(embedded, false);
  else if (navigation) {
    addEventListener("hashchange", () => route(true));
    route();
  }
})();
