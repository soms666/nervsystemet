window.mountAnatomy = ({ focusInView, shuffle, openRegion }) => {
  const { anatomy, regions } = window.NERVDATA;
  const $ = (id) => document.getElementById(id);
  const nerveHost = $("innervationExercise");
  const cordHost = $("cordExercise");
  const landmarkHost = $("landmarkExercise");
  const regionNames = Object.fromEntries(regions.map(({ id, name }) => [id, name]));

  function mapButton(region) {
    return `<button type="button" class="btn btn-ghost" data-region-link="${region}">${regionNames[region]} på kartan</button>`;
  }

  /* Nerv, muskel och rörelse */
  let limb = "front";
  let nerveRound;

  function renderNerveOverview() {
    const rows = anatomy.innervation.filter(({ group }) => group === limb);
    nerveHost.innerHTML = `
      <div class="surface comparison-card">
        <label class="practice-label" for="limbSelect">Välj område</label>
        <select class="practice-select" id="limbSelect">
          <option value="front">Bog och framben</option>
          <option value="hind">Bakben</option>
        </select>
        <p class="practice-note">Nerverna i den här översikten kommer från ${limb === "front" ? "plexus brachialis vid bogen" : "plexus lumbosacralis i länd- och korsregionen"}.</p>
        <div class="anatomy-actions">
          <button type="button" class="btn btn-primary" data-nerve-start="nerve">Öva från nerv</button>
          <button type="button" class="btn btn-ghost" data-nerve-start="muscle">Öva från muskel</button>
        </div>
      </div>
      <div class="innervation-list">
        ${rows.map((row) => `<article class="surface comparison-card">
          <h3>${row.nerve}</h3>
          <dl><dt>Muskel</dt><dd>${row.muscle}</dd><dt>Rörelse</dt><dd>${row.movement}</dd></dl>
          ${mapButton(row.region)}
        </article>`).join("")}
      </div>`;
    $("limbSelect").value = limb;
  }

  function nerveAnswer(row) {
    return nerveRound.direction === "nerve" ? `${row.muscle} · ${row.movement}` : row.nerve;
  }

  function renderNerveQuestion() {
    const { rows, index, direction } = nerveRound;
    const row = rows[index];
    const correct = nerveAnswer(row);
    const others = [...new Set(rows.filter((item) => item.nerve !== row.nerve).map(nerveAnswer))];
    nerveRound.choices = shuffle([correct, ...shuffle(others).slice(0, 2)]);
    nerveHost.innerHTML = `<div class="surface quiz-card">
      <div class="progress-row">
        <progress aria-label="Koppling i omgången" value="${index}" max="${rows.length}"></progress>
        <span>${index + 1} av ${rows.length}</span>
      </div>
      <h3 id="nervePrompt" tabindex="-1">${direction === "nerve" ? row.nerve : row.muscle}</h3>
      <p class="quiz-hint">${direction === "nerve" ? "Vilket par av muskel och rörelse passar nerven?" : `${row.movement}. Vilken nerv innerverar muskeln?`}</p>
      <div class="option-list">
        ${nerveRound.choices.map((choice, i) => `<button type="button" class="option signal-option" data-nerve-choice="${i}">${choice}</button>`).join("")}
      </div>
      <div id="nerveFeedback"></div>
      <div class="anatomy-actions">
        <button type="button" class="btn btn-ghost" data-nerve-overview>Till översikten</button>
        <button type="button" class="btn btn-primary" data-nerve-next hidden>${index + 1 === rows.length ? "Se resultat" : "Nästa koppling"}</button>
      </div>
    </div>`;
    focusInView($("nervePrompt"));
  }

  nerveHost.addEventListener("change", (event) => {
    if (event.target.id !== "limbSelect") return;
    limb = event.target.value;
    renderNerveOverview();
    $("limbSelect").focus({ preventScroll: true });
  });

  nerveHost.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.regionLink) {
      openRegion(button.dataset.regionLink);
    } else if (button.dataset.nerveStart) {
      const rows = shuffle(anatomy.innervation.filter(({ group }) => group === limb));
      nerveRound = { direction: button.dataset.nerveStart, rows, index: 0, correct: 0 };
      renderNerveQuestion();
    } else if (button.hasAttribute("data-nerve-overview")) {
      renderNerveOverview();
      focusInView($("limbSelect"));
    } else if (button.dataset.nerveChoice !== undefined) {
      const row = nerveRound.rows[nerveRound.index];
      const correct = nerveRound.choices[Number(button.dataset.nerveChoice)] === nerveAnswer(row);
      if (correct) nerveRound.correct++;
      for (const option of nerveHost.querySelectorAll("[data-nerve-choice]")) {
        option.disabled = true;
        if (option.textContent === nerveAnswer(row)) option.classList.add("is-correct");
      }
      if (!correct) button.classList.add("is-wrong");
      $("nerveFeedback").innerHTML = `<div class="explain${correct ? "" : " is-wrong"}">
        <h4 id="nerveGrade" tabindex="-1">${correct ? "Rätt!" : "Inte riktigt"}</h4>
        <p>${row.nerve} → ${row.muscle} → ${row.movement.toLocaleLowerCase("sv")}</p>
      </div>`;
      nerveHost.querySelector("[data-nerve-next]").hidden = false;
      focusInView($("nerveGrade"));
    } else if (button.hasAttribute("data-nerve-next")) {
      nerveRound.index++;
      if (nerveRound.index === nerveRound.rows.length) {
        nerveHost.innerHTML = `<div class="surface quiz-card">
          <div class="quiz-result"><h3 id="nerveGrade" tabindex="-1">Omgång klar</h3>
          <p class="big-score">${nerveRound.correct} av ${nerveRound.rows.length} rätt</p></div>
          <div class="anatomy-actions">
            <button type="button" class="btn btn-ghost" data-nerve-overview>Till översikten</button>
            <button type="button" class="btn btn-primary" data-nerve-start="${nerveRound.direction}">Kör igen</button>
          </div>
        </div>`;
        focusInView($("nerveGrade"));
      } else {
        renderNerveQuestion();
      }
    }
  });

  /* Ryggmärg i tvärsnitt */
  cordHost.innerHTML = `
    <div class="cord-layout">
      <figure class="cord-figure">
        <svg viewBox="0 0 540 330" class="cord-diagram" role="group" aria-label="Schematisk tvärsektion av ryggmärgen, dorsalt uppåt och ventralt nedåt">
          <defs>
            <filter id="cord-selection" filterUnits="userSpaceOnUse" x="0" y="0" width="540" height="330">
              <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="outer"/>
              <feFlood flood-color="#80542d"/>
              <feComposite in2="outer" operator="in" result="border"/>
              <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="inner"/>
              <feFlood flood-color="#ebcf9a"/>
              <feComposite in2="inner" operator="in" result="ring"/>
              <feMerge>
                <feMergeNode in="border"/>
                <feMergeNode in="ring"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <text x="146" y="24" text-anchor="middle">Dorsalt</text>
          <text x="146" y="317" text-anchor="middle">Ventralt</text>
          <path data-cord-part="white" fill="#ece7d9" stroke="#847d6b" stroke-width="2"
            d="M146 68 C132 48 73 51 43 83 C6 122 9 228 54 261 C86 283 130 285 140 259 L146 243 L152 259 C162 285 206 283 238 261 C283 228 286 122 249 83 C219 51 160 48 146 68 Z"/>
          <path data-cord-part="gray" fill="#927e70" stroke="#6b574b" stroke-width="2"
            d="M146 151 C125 151 110 130 96 114 C82 97 76 86 69 92 C61 99 71 117 85 143 C99 165 83 180 72 201 C59 228 85 247 106 229 C119 218 122 188 146 188 C170 188 173 218 186 229 C207 247 233 228 220 201 C209 180 193 165 207 143 C221 117 231 99 223 92 C216 86 210 97 196 114 C182 130 167 151 146 151 Z"/>
          <circle cx="146" cy="170" r="5" fill="#f7f5ee" stroke="#6b574b" stroke-width="2" />
          <path data-cord-part="dorsal" fill="none" stroke="#426881" stroke-width="9" stroke-linecap="round"
            d="M263 109 C289 95 315 91 339 104 C358 116 377 136 391 164"/>
          <ellipse data-cord-part="ganglion" cx="342" cy="106" rx="26" ry="15" transform="rotate(32 342 106)" fill="#b3c9d7" stroke="#426881" stroke-width="3"/>
          <path data-cord-part="ventral" fill="none" stroke="#a45736" stroke-width="9" stroke-linecap="round"
            d="M257 230 C319 231 356 201 391 164"/>
          <path data-cord-part="mixed" fill="none" stroke="#42715b" stroke-width="10" stroke-linecap="round" d="M391 164 L448 164"/>
          <path data-cord-part="branches" fill="none" stroke="#42715b" stroke-width="8" stroke-linecap="round"
            d="M448 164 Q475 145 494 115 M448 164 Q470 184 510 203"/>
          <path fill="none" stroke="#426881" stroke-width="3" stroke-linejoin="round" pointer-events="none" d="M301 84 L289 89 L301 94" />
          <path fill="none" stroke="#a45736" stroke-width="3" stroke-linejoin="round" pointer-events="none" d="M318 225 L330 219 L317 215" />
        </svg>
        <figcaption>
          Den <strong>blå</strong> dorsalroten leder känselsignaler in till ryggmärgen.
          Den <strong>röda</strong> ventralroten leder motoriska signaler ut från ryggmärgen.
          <strong>Grönt</strong> visar spinalnerven och dess grenar, där signaler går åt båda håll.
          <strong>Guldkonturen</strong> markerar den valda delen.
        </figcaption>
      </figure>
      <div>
        <div class="cord-options" role="group" aria-label="Delar i ryggmärgens tvärsnitt">
          ${anatomy.cordParts.map(({ id, name }) => `<button type="button" class="btn btn-ghost" data-cord-select="${id}" aria-pressed="false">${name}</button>`).join("")}
        </div>
        <div class="explain" id="cordDetail" aria-live="polite"></div>
      </div>
    </div>
    <div class="cord-review">
      <h3>Förklara med egna ord</h3>
      ${anatomy.cordQuestions.map(({ question, answer }) => `<details class="practice-disclosure">
        <summary>${question}</summary><p>${anatomy.cordParts.find(({ id }) => id === answer).explanation}</p>
      </details>`).join("")}
    </div>`;

  function selectCordPart(id) {
    const part = anatomy.cordParts.find((item) => item.id === id);
    for (const control of cordHost.querySelectorAll("[data-cord-select]")) {
      control.setAttribute("aria-pressed", String(control.dataset.cordSelect === id));
    }
    for (const shape of cordHost.querySelectorAll("[data-cord-part]")) {
      shape.classList.toggle("is-focused", shape.dataset.cordPart === id);
    }
    $("cordDetail").innerHTML = `<h4>${part.name}</h4><p>${part.explanation}</p>`;
  }

  cordHost.addEventListener("click", (event) => {
    const id = event.target.dataset.cordSelect || event.target.dataset.cordPart;
    if (id) selectCordPart(id);
  });

  /* Anatomiska landmärken */
  let landmarkRound;

  function renderLandmarkHome() {
    landmarkHost.innerHTML = `<h3 id="landmarkPrompt" tabindex="-1">Från bild till förklaring</h3>
      <p class="practice-note">Hitta landmärket i närbild. Förklara sedan läget och funktionen högt för dig själv innan du öppnar facit.</p>
      <div class="quiz-actions"><button type="button" class="btn btn-primary" data-landmark-start>Starta övningen</button></div>`;
  }

  function nextLandmark() {
    const target = landmarkRound.items[landmarkRound.index];
    const others = anatomy.landmarks.filter((item) => item.group === target.group && item.id !== target.id);
    landmarkRound.choices = shuffle([target, ...shuffle(others).slice(0, 2)]);
    landmarkRound.answer = null;
    renderLandmark();
    focusInView($("landmarkPrompt"));
  }

  function renderLandmark() {
    const { items, index, choices, answer } = landmarkRound;
    const target = items[index];
    const { viewBox, label } = anatomy.landmarkCrops[target.group];
    const [left, top, width, height] = viewBox;
    const graded = answer !== null;
    const correct = answer === target.id;
    landmarkHost.innerHTML = `
      <div class="progress-row">
        <progress aria-label="Landmärke i övningen" value="${index + Number(graded)}" max="${items.length}"></progress>
        <span>${index + 1} av ${items.length}</span>
      </div>
      <h3 id="landmarkPrompt" tabindex="-1">${target.name}</h3>
      <p class="quiz-hint">Tryck på punkten som visar landmärket.</p>
      <div class="find-map map-frame" style="--crop-ratio:${width} / ${height}; --crop-width:${Math.round(350 * width / height)}px">
        <svg viewBox="${viewBox.join(" ")}" role="img" aria-label="${label}">
          <image href="img/horse-landmarks.jpg" width="995" height="867" />
        </svg>
        ${choices.map((item, i) => {
          const x = (item.x - left) / width * 100;
          const y = (item.y - top) / height * 100;
          const cls = graded && item.id === target.id ? " is-correct" : graded && item.id === answer ? " is-wrong" : "";
          return `<button type="button" class="find-dot${cls}" data-landmark-choice="${item.id}" tabindex="-1"
            style="--point-x:${x}%; --point-y:${y}%" aria-label="Punkt ${"ABC"[i]} på fotot" ${graded ? "disabled" : ""}>${"ABC"[i]}</button>`;
        }).join("")}
      </div>
      ${graded ? `
        <div class="explain${correct ? "" : " is-wrong"}">
          <h4 id="landmarkGrade" tabindex="-1">${correct ? "Rätt!" : "Inte riktigt"} · punkt ${"ABC"[choices.indexOf(target)]}</h4>
          <p>${target.prompt}</p>
          <details class="practice-disclosure"><summary>Visa modellsvar</summary><p>${target.answer}</p></details>
        </div>
        <div class="quiz-actions"><button type="button" class="btn btn-primary" data-landmark-next>${index + 1 === items.length ? "Se resultat" : "Nästa landmärke"}</button></div>` : `
        <div class="find-answers" role="group" aria-label="Svarspunkter">
          ${choices.map((item, i) => `<button type="button" class="btn btn-ghost" data-landmark-choice="${item.id}">Punkt ${"ABC"[i]}</button>`).join("")}
        </div>`}`;
  }

  landmarkHost.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-landmark-start")) {
      landmarkRound = { items: shuffle(anatomy.landmarks), index: 0, correct: 0 };
      nextLandmark();
    } else if (button.dataset.landmarkChoice && landmarkRound.answer === null) {
      landmarkRound.answer = button.dataset.landmarkChoice;
      if (landmarkRound.answer === landmarkRound.items[landmarkRound.index].id) landmarkRound.correct++;
      renderLandmark();
      focusInView($("landmarkGrade"));
    } else if (button.hasAttribute("data-landmark-next")) {
      landmarkRound.index++;
      if (landmarkRound.index === landmarkRound.items.length) {
        landmarkHost.innerHTML = `<div class="quiz-result">
          <h3 id="landmarkGrade" tabindex="-1">Omgång klar</h3>
          <p class="big-score">${landmarkRound.correct} av ${landmarkRound.items.length} rätt</p>
        </div>
        <div class="quiz-actions"><button type="button" class="btn btn-primary" data-landmark-start>Kör igen</button></div>`;
        focusInView($("landmarkGrade"));
      } else {
        nextLandmark();
      }
    }
  });

  renderNerveOverview();
  selectCordPart("white");
  renderLandmarkHome();
};
