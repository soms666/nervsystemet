window.mountPractice = ({ focusInView, shuffle, openRegion }) => {
  const { regions, systems, glossary, practice } = window.NERVDATA;
  const horse = window.HORSE_SVG;
  const $ = (id) => document.getElementById(id);
  const regionById = Object.fromEntries(regions.map((region) => [region.id, region]));
  const colorBySystem = Object.fromEntries(systems.map(({ id, color }) => [id, color]));
  const findHost = $("findExercise");
  const signalHost = $("signalExercise");
  const flashHost = $("flashcardExercise");
  const compareHost = $("comparisonExercise");

  function mapFor(id) {
    return horse.mapWithSpot(id, colorBySystem[regionById[id].system]);
  }

  function progress(label, index, total) {
    return `<div class="progress-row">
      <progress aria-label="${label}" max="${total}" value="${index}"></progress>
      <span>${index + 1} av ${total}</span>
    </div>`;
  }

  function result(score, total, unit, action) {
    return `<div class="quiz-result">
      <h3 id="${action}Result" tabindex="-1">Omgång klar</h3>
      <p class="big-score">${score} av ${total}</p>
      <p>${unit}</p>
    </div>
    <div class="quiz-actions"><button type="button" class="btn btn-primary" data-action="${action}">Kör igen</button></div>`;
  }

  /* Hitta på hästen */
  let findRound;

  function startFind() {
    findRound = { ids: shuffle(regions.map(({ id }) => id)).slice(0, 6), index: 0, correct: 0 };
    nextFind();
  }

  function nextFind() {
    const target = findRound.ids[findRound.index];
    const crop = practice.crops.find((item) => item.regions.includes(target));
    const minimum = crop.viewBox[2] * 0.15;
    function apart(first, second) {
      const a = horse.hotspots[first];
      const b = horse.hotspots[second];
      return Math.hypot(a.x - b.x, a.y - b.y) >= minimum;
    }
    const candidates = shuffle(crop.regions.filter((id) => apart(target, id)));
    for (const first of candidates) {
      const second = candidates.find((id) => apart(first, id));
      if (second) {
        findRound.choices = shuffle([target, first, second]);
        break;
      }
    }
    findRound.crop = crop;
    findRound.answer = null;
    renderFind();
  }

  function renderFind() {
    const { ids, index, choices, crop, answer } = findRound;
    const region = regionById[ids[index]];
    const [left, top, width, height] = crop.viewBox;
    const graded = answer !== null;
    const correct = answer === region.id;
    const letter = (i) => "ABC"[i];

    findHost.innerHTML = `${progress("Område i kartövningen", index, ids.length)}
      <h3 id="findPrompt" tabindex="-1">${region.name}</h3>
      <p class="quiz-hint">${graded ? crop.label : "Tryck på punkten som visar området."}</p>
      <div class="find-map map-frame" style="--crop-ratio:${width} / ${height}; --crop-width:${Math.round(320 * width / height)}px">
        <svg viewBox="${crop.viewBox.join(" ")}" role="img" aria-label="Närbild av hästens ${crop.label.toLocaleLowerCase("sv")}">
          ${horse.silhouette()}
          ${graded ? horse.pathwaysMarkup(region.id, colorBySystem[region.system]) : ""}
        </svg>
        ${choices.map((id, i) => {
          const point = horse.hotspots[id];
          const mark = graded && (id === region.id || id === answer);
          const x = (point.x - left) / width * 100;
          const y = (point.y - top) / height * 100;
          return `<button type="button" class="find-dot${mark ? (id === region.id ? " is-correct" : " is-wrong") : ""}"
            style="--point-x:${x}%; --point-y:${y}%" data-find="${id}" tabindex="-1"
            aria-label="Punkt ${letter(i)} på bilden" ${graded ? "disabled" : ""}>${letter(i)}</button>`;
        }).join("")}
      </div>
      ${graded ? `
        <div class="explain${correct ? "" : " is-wrong"}">
          <h4 id="findFeedback" tabindex="-1">${correct ? "Rätt!" : "Inte riktigt"} · punkt ${letter(choices.indexOf(region.id))}</h4>
          <p>${region.location}</p>
          <p>${region.pathways}</p>
        </div>
        <details class="practice-disclosure">
          <summary>Visa hela banan på hästen</summary>
          <div class="tour-map-mini">${mapFor(region.id)}</div>
        </details>
        <div class="quiz-actions">
          <button type="button" class="btn btn-primary" data-action="findNext">${index === ids.length - 1 ? "Se resultat" : "Nästa område"}</button>
        </div>` : `
        <div class="find-answers" role="group" aria-label="Svarspunkter">
          ${choices.map((id, i) => `<button type="button" class="btn btn-ghost" data-find="${id}">Punkt ${letter(i)}</button>`).join("")}
        </div>`}`;
  }

  findHost.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.find && findRound.answer === null) {
      findRound.answer = button.dataset.find;
      if (findRound.answer === findRound.ids[findRound.index]) findRound.correct++;
      renderFind();
      focusInView($("findFeedback"));
    } else if (button.dataset.action === "findNext") {
      findRound.index++;
      if (findRound.index === findRound.ids.length) {
        findHost.innerHTML = result(findRound.correct, findRound.ids.length, "områden rätt", "findRestart");
        focusInView($("findRestartResult"));
      } else {
        nextFind();
        focusInView($("findPrompt"));
      }
    } else if (button.dataset.action === "findRestart") {
      startFind();
      focusInView($("findPrompt"));
    }
  });

  /* Följ signalen */
  let signalRound;
  function startSignals() {
    signalRound = { index: 0, correct: 0 };
    nextSignal();
  }

  function nextSignal() {
    const { steps } = practice.signals[signalRound.index];
    const options = shuffle(steps.map((_, index) => index));
    if (options.every((value, index) => value === index)) options.push(options.shift());
    Object.assign(signalRound, { options, selected: [], graded: false });
    renderSignal();
  }

  function renderSignal() {
    const { index, options, selected, graded } = signalRound;
    const signal = practice.signals[index];
    const { steps } = signal;
    const correct = selected.every((value, i) => value === i);
    signalHost.innerHTML = `${progress("Övning i Följ signalen", index, practice.signals.length)}
      <h3 id="signalPrompt" tabindex="-1">${signal.title}</h3>
      <p class="quiz-hint">${signal.prompt}</p>
      ${graded ? `
        <div class="explain${correct ? "" : " is-wrong"}">
          <h4 id="signalFeedback" tabindex="-1">${correct ? "Rätt ordning!" : "Rätt ordning visas här"}</h4>
          <ol class="signal-order">${steps.map((step) => `<li>${step}</li>`).join("")}</ol>
          <p>${signal.explain}</p>
        </div>
        <figure class="practice-figure">
          <div class="tour-map-mini">${mapFor(signal.region)}</div>
          <figcaption>${signal.mapNote}</figcaption>
        </figure>
        <div class="quiz-actions">
          <button type="button" class="btn btn-primary" data-action="signalNext">${index === practice.signals.length - 1 ? "Se resultat" : "Nästa signal"}</button>
        </div>` : `
        <div class="signal-selection">
          <p id="signalSteps" tabindex="-1">Din ordning · ${selected.length} av ${steps.length} steg</p>
          ${selected.length ? `<ol class="signal-order">${selected.map((value) => `<li>${steps[value]}</li>`).join("")}</ol>` : "<p>Tryck på stegen nedan i den ordning signalen går.</p>"}
        </div>
        <div class="option-list" role="group" aria-label="Tillgängliga steg">
          ${options.filter((value) => !selected.includes(value)).map((value) =>
            `<button type="button" class="option signal-option" data-step="${value}">${steps[value]}</button>`
          ).join("")}
        </div>
        <div class="practice-actions">
          <button type="button" class="btn btn-ghost" data-action="signalUndo" ${selected.length ? "" : "disabled"}>Ångra sista</button>
          <button type="button" class="btn btn-primary" data-action="signalCheck" ${selected.length === steps.length ? "" : "disabled"}>Kontrollera</button>
        </div>`}`;
  }

  signalHost.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.step !== undefined) {
      const wasKeyboard = event.detail === 0;
      signalRound.selected.push(Number(button.dataset.step));
      renderSignal();
      const next = signalHost.querySelector("[data-step]");
      if (wasKeyboard) focusInView(next || signalHost.querySelector('[data-action="signalCheck"]'));
    } else if (button.dataset.action === "signalUndo") {
      signalRound.selected.pop();
      renderSignal();
      focusInView(signalHost.querySelector("[data-step]"));
    } else if (button.dataset.action === "signalCheck") {
      signalRound.graded = true;
      if (signalRound.selected.every((value, i) => value === i)) signalRound.correct++;
      renderSignal();
      focusInView($("signalFeedback"));
    } else if (button.dataset.action === "signalNext") {
      signalRound.index++;
      if (signalRound.index === practice.signals.length) {
        signalHost.innerHTML = result(signalRound.correct, practice.signals.length, "signaler i rätt ordning", "signalRestart");
        focusInView($("signalRestartResult"));
      } else {
        nextSignal();
        focusInView($("signalPrompt"));
      }
    } else if (button.dataset.action === "signalRestart") {
      startSignals();
      focusInView($("signalPrompt"));
    }
  });

  /* Minneskort */
  const cards = [
    ...regions.flatMap((region) => [
      { id: `plats/${region.id}`, group: "map", name: region.name, prompt: "Var på hästen finns området?", answer: region.location },
      { id: `funktion/${region.id}`, group: "map", name: region.name, prompt: "Vilken funktion har området?", answer: region.function },
    ]),
    ...glossary.map(({ term, def }) =>
      ({ id: `ord/${term}`, group: "words", name: term, prompt: "Vad betyder begreppet?", answer: def })
    ),
  ];
  const storagePrefix = "hov-hjarna.flashcards.v1/";
  const intervals = [1, 3, 7, 14, 30];
  const day = 86_400_000;
  const schedule = {};
  function readCard(id) {
    try {
      const entry = JSON.parse(localStorage.getItem(storagePrefix + id));
      if (Number.isInteger(entry?.level) && entry.level >= 0 && entry.level <= intervals.length &&
          Number.isFinite(entry.due) && entry.due >= 0) return entry;
    } catch {
      // The current page can use the cards when browser storage is unavailable.
    }
    return null;
  }
  for (const { id } of cards) {
    const entry = readCard(id);
    if (entry) schedule[id] = entry;
  }
  let flashGroup = "all";
  let flashRound;

  function cardsInGroup() {
    return cards.filter(({ group }) => flashGroup === "all" || flashGroup === group);
  }

  function renderFlashHome() {
    const now = Date.now();
    const available = cardsInGroup();
    const due = available.filter(({ id }) => (schedule[id]?.due ?? 0) <= now).length;
    flashHost.innerHTML = `
      <label class="practice-label" for="flashGroup">Välj kort</label>
      <select class="practice-select" id="flashGroup">
        <option value="all">Alla kort</option>
        <option value="map">Placering och funktion</option>
        <option value="words">Begrepp från ordlistan</option>
      </select>
      <p class="practice-note" role="status">${due ? `${due} kort redo att öva. Upp till åtta olika kort per pass.` : "Inga kort behöver repeteras just nu."}</p>
      <div class="quiz-actions"><button type="button" class="btn btn-primary" data-action="${due ? "flashStart" : "flashEarly"}">${due ? "Starta ett pass" : "Öva ändå"}</button></div>`;
    $("flashGroup").value = flashGroup;
  }

  function startFlash(early) {
    const now = Date.now();
    const queue = shuffle(cardsInGroup())
      .sort((a, b) => (schedule[a.id]?.due ?? now) - (schedule[b.id]?.due ?? now))
      .filter(({ id }) => early || (schedule[id]?.due ?? 0) <= now)
      .slice(0, 8);
    if (!queue.length) {
      renderFlashHome();
      focusInView($("flashGroup"));
      return;
    }
    flashRound = { queue, size: queue.length, index: 0, revealed: false, retried: new Set(), known: new Set() };
    renderFlash();
    focusInView($("flashPrompt"));
  }

  function renderFlash() {
    const { queue, index, revealed, known, size } = flashRound;
    if (index === queue.length) {
      flashHost.innerHTML = `<div class="quiz-result">
        <h3 id="flashDone" tabindex="-1">Passet är klart</h3>
        <p class="big-score">${known.size} av ${size}</p>
        <p>kort markerade Kan under passet.</p>
      </div>
      <div class="quiz-actions"><button type="button" class="btn btn-primary" data-action="flashHome">Till minneskorten</button></div>`;
      return;
    }
    const card = queue[index];
    flashHost.innerHTML = `${progress("Kort i det här passet", index, queue.length)}
      <div class="flash-face">
        <p>${card.prompt}</p>
        <h3 id="flashPrompt" tabindex="-1">${card.name}</h3>
        ${revealed ? `<p id="flashAnswer" tabindex="-1">${card.answer}</p>` : ""}
      </div>
      <div class="practice-actions">
        ${revealed ? `
          <button type="button" class="btn btn-ghost" data-action="flashAgain">Öva igen</button>
          <button type="button" class="btn btn-primary" data-action="flashKnow">Kan</button>` :
          '<button type="button" class="btn btn-primary" data-action="flashReveal">Visa svar</button>'}
      </div>`;
  }

  function gradeFlash(knows) {
    const { id } = flashRound.queue[flashRound.index];
    const now = Date.now();
    if (knows) {
      const previous = readCard(id) ?? schedule[id];
      const level = Math.min((previous?.level ?? 0) + 1, intervals.length);
      schedule[id] = { level, due: now + day * intervals[level - 1] };
      flashRound.known.add(id);
    } else {
      schedule[id] = { level: 0, due: now };
      if (!flashRound.retried.has(id)) {
        flashRound.queue.push(flashRound.queue[flashRound.index]);
        flashRound.retried.add(id);
      }
    }
    try {
      localStorage.setItem(storagePrefix + id, JSON.stringify(schedule[id]));
    } catch {
      // The schedule remains available while the page is open.
    }
    flashRound.index++;
    flashRound.revealed = false;
    renderFlash();
    focusInView($("flashPrompt") || $("flashDone"));
  }

  flashHost.addEventListener("change", (event) => {
    if (event.target.id !== "flashGroup") return;
    flashGroup = event.target.value;
    renderFlashHome();
    $("flashGroup").focus({ preventScroll: true });
  });

  flashHost.addEventListener("click", (event) => {
    switch (event.target.closest("button")?.dataset.action) {
      case "flashStart": startFlash(false); break;
      case "flashEarly": startFlash(true); break;
      case "flashReveal":
        flashRound.revealed = true;
        renderFlash();
        focusInView($("flashAnswer"));
        break;
      case "flashAgain": gradeFlash(false); break;
      case "flashKnow": gradeFlash(true); break;
      case "flashHome":
        renderFlashHome();
        focusInView($("flashGroup"));
        break;
    }
  });

  /* Jämför */
  function renderComparison(index) {
    const pair = practice.comparisons[index];
    const articles = pair.regions
      ? pair.regions.map((id) => {
          const region = regionById[id];
          return `<article class="surface comparison-card">
            <h3>${region.name}</h3>
            <dl><dt>Placering</dt><dd>${region.location}</dd><dt>Funktion</dt><dd>${region.function}</dd></dl>
            <button type="button" class="btn btn-ghost" data-open-region="${id}">Visa på kartan</button>
          </article>`;
        })
      : pair.terms.map((term) => `<article class="surface comparison-card">
          <h3>${term}</h3><p>${glossary.find((entry) => entry.term === term).def}</p>
        </article>`);

    $("comparisonPair").innerHTML = `<div class="comparison-grid">${articles.join("")}</div>
      <div class="surface comparison-card">
        <h3>Tänk efter</h3>
        <p>${pair.question}</p>
        <details class="practice-disclosure"><summary>Visa förklaring</summary><p>${pair.answer}</p></details>
      </div>`;
  }

  compareHost.innerHTML = `
    <label class="practice-label" for="comparisonSelect">Välj vad du vill jämföra</label>
    <select class="practice-select" id="comparisonSelect">
      ${practice.comparisons.map((pair, index) => `<option value="${index}">${pair.title}</option>`).join("")}
    </select>
    <div id="comparisonPair"></div>`;
  $("comparisonSelect").addEventListener("change", (event) => renderComparison(Number(event.target.value)));
  compareHost.addEventListener("click", (event) => {
    const id = event.target.closest("[data-open-region]")?.dataset.openRegion;
    if (id) openRegion(id);
  });

  $("signalCount").textContent = `${practice.signals.length} signalövningar`;
  $("flashcardCount").textContent = `${cards.length} kort`;
  $("comparisonCount").textContent = `${practice.comparisons.length} jämförelser`;
  startFind();
  startSignals();
  renderFlashHome();
  renderComparison(0);
};
