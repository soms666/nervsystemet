(() => {
  const data = window.NERVDATA;
  const horse = window.HORSE_SVG;
  const $ = (id) => document.getElementById(id);
  const panels = [...document.querySelectorAll("[data-panel]")];
  const nav = document.querySelectorAll(".nav [data-nav]");
  const systemById = Object.fromEntries(data.systems.map((system) => [system.id, system]));
  const regionById = Object.fromEntries(data.regions.map((region) => [region.id, region]));
  const quizById = Object.fromEntries(data.quizzes.map((quiz) => [quiz.id, quiz]));
  // Bump the version if questions or options change order.
  const quizStorageKey = "hov-hjarna.quiz.v1";
  const attempts = loadAttempts();
  const state = {
    activeSystem: "all",
    mapMode: "core",
    activeRegion: "hjarnan",
    tourIndex: 0,
    quizId: null,
    quizIndex: 0,
  };

  function showPanel(name, focus = true) {
    const active = panels.find((panel) => panel.id === name) || $("hero");
    panels.forEach((panel) => { panel.hidden = panel !== active; });
    nav.forEach((button) => {
      if (button.dataset.nav === (active.dataset.navGroup || active.id)) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    if (focus) {
      $(active.getAttribute("aria-labelledby")).focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function navigate(name) {
    const hash = `#${name}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
    showPanel(name);
  }

  function focusInView(target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest" });
  }

  function openRegion(id) {
    const region = regionById[id];
    if (!region) return;
    state.activeSystem = "all";
    if (region.tier === "extra") state.mapMode = "full";
    state.activeRegion = id;
    renderMap();
    navigate("explore");
  }

  function renderMap() {
    const regions = data.regions.filter((region) =>
      (state.mapMode === "full" || region.tier !== "extra") &&
      (state.activeSystem === "all" || region.system === state.activeSystem)
    );
    if (!regions.some((region) => region.id === state.activeRegion)) {
      state.activeRegion = regions[0]?.id || "";
    }

    $("regionSelect").innerHTML = regions
      .map((region) => `<option value="${region.id}">${region.name}</option>`)
      .join("");
    $("regionSelect").disabled = regions.length === 0;
    $("systemNote").textContent = systemById[state.activeSystem]?.summary || data.overviewNote;

    const visibleIds = new Set(regions.map((region) => region.id));
    document.querySelectorAll(".hotspot").forEach((spot) => {
      spot.toggleAttribute("hidden", !visibleIds.has(spot.dataset.region));
    });
    document.querySelectorAll(".system-btn").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.system === state.activeSystem));
    });
    document.querySelectorAll("[data-map-mode]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.mapMode === state.mapMode));
    });
    selectRegion(state.activeRegion);
  }

  function mountMap() {
    $("horseMap").setAttribute("viewBox", horse.viewBox);
    $("horseSilhouette").innerHTML = horse.silhouette();
    $("spinePath").setAttribute("d", horse.spinePath);
    $("systemList").innerHTML = '<button type="button" class="system-btn" data-system="all">Alla</button>' +
      data.systems.map((system) =>
        `<button type="button" class="system-btn" data-system="${system.id}" aria-label="${system.short} – ${system.name}" style="--sys:${system.color}">${system.short}</button>`
      ).join("");

    $("hotspots").innerHTML = data.regions.map((region) => {
      const { x, y, label } = horse.hotspots[region.id];
      const radius = region.tier === "extra" ? 9 : 12;
      return `<g class="hotspot" data-region="${region.id}" tabindex="0" role="button" aria-label="${region.name}">
        <circle class="hit" cx="${x}" cy="${y}" r="22" />
        <circle class="core" cx="${x}" cy="${y}" r="${radius}" fill="${systemById[region.system].color}" />
        <text aria-hidden="true" x="${x}" y="${y - 24}" text-anchor="middle">${label}</text>
      </g>`;
    }).join("");

    document.querySelectorAll(".hotspot").forEach((spot) => {
      spot.addEventListener("click", () => selectRegion(spot.dataset.region));
      spot.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectRegion(spot.dataset.region);
        }
      });
    });
    renderMap();
  }

  function selectRegion(id) {
    state.activeRegion = id;
    $("regionSelect").value = id;
    document.querySelectorAll(".hotspot").forEach((spot) => {
      const active = spot.dataset.region === id;
      spot.classList.toggle("is-active", active);
      spot.setAttribute("aria-pressed", String(active));
    });

    const region = regionById[id];
    $("spinePath").style.opacity = region ? "0.12" : "0.55";
    $("nervePathways").innerHTML = region ? horse.pathwaysMarkup(id, systemById[region.system].color) : "";
    $("readRegion").hidden = !region;
    if (region) renderDetail(region, $("detailCard"));
    else $("detailCard").innerHTML = '<p class="detail-placeholder">Välj Full karta för att se fler områden.</p>';
  }

  function renderDetail(region, target) {
    const sys = systemById[region.system];
    const color = sys.color;
    const pathLines = (horse.pathways[region.id] || [])
      .map((p) => `<li>${p.label}</li>`)
      .join("");
    target.style.setProperty("--sys", color);
    target.innerHTML = `
      <p class="detail-system">${sys.short} · ${sys.name}</p>
      <h3 tabindex="-1">${region.name}</h3>
      <p class="detail-latin">${region.latin}</p>
      <div class="detail-block">
        <h4>Var sitter den?</h4>
        <p>${region.location}</p>
      </div>
      <div class="detail-block">
        <h4>Funktion</h4>
        <p>${region.function}</p>
      </div>
      <div class="detail-block detail-pathways">
        <h4>${region.id === "meninger" ? "Hinnor och vätskerum" : "Nervbanor"}</h4>
        <p>${region.pathways}</p>
        ${pathLines ? `<ul>${pathLines}</ul>` : ""}
      </div>
      <div class="detail-block">
        <h4>Viktiga delar</h4>
        <ul>
          ${region.parts.map((p) => `<li><strong>${p.name}:</strong> ${p.detail}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-block">
        <h4>Bra att minnas</h4>
        <ul>
          ${region.learn.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-tip"><strong>Minneskrok:</strong> ${region.tip}</div>
    `;
  }

  function renderTour() {
    const id = data.tour[state.tourIndex];
    const region = regionById[id];
    const step = state.tourIndex + 1;
    const total = data.tour.length;

    $("tourBar").max = total;
    $("tourBar").value = step;
    $("tourStepLabel").textContent = `Steg ${step} av ${total}`;
    $("tourPrev").disabled = step === 1;
    $("tourNext").textContent = step === total ? "Till quiz" : "Nästa steg";

    renderDetail(region, $("tourContent"));
    $("tourMapHost").innerHTML = horse.mapWithSpot(id, systemById[region.system].color);
  }

  function changeTourStep(direction) {
    const index = state.tourIndex + direction;
    if (index >= data.tour.length) navigate("quiz");
    else if (index >= 0) {
      state.tourIndex = index;
      renderTour();
      document.querySelector("#tourContent h3").focus({ preventScroll: true });
      $("tourBar").scrollIntoView({ block: "start" });
    }
  }

  function loadAttempts() {
    const saved = {};
    let stored;
    try {
      stored = JSON.parse(localStorage.getItem(quizStorageKey));
    } catch {
      return saved;
    }

    for (const quiz of data.quizzes) {
      const answers = stored?.[quiz.id];
      if (!Array.isArray(answers)) continue;

      const valid = [];
      for (const [index, answer] of answers.entries()) {
        const question = quiz.questions[index];
        if (!question || !Array.isArray(answer) || !answer.length ||
            !answer.every((option) => Number.isInteger(option) && question.options[option]) ||
            new Set(answer).size !== answer.length || (!question.multi && answer.length !== 1)) break;
        valid.push(answer);
      }
      saved[quiz.id] = valid;
    }
    return saved;
  }

  function saveAttempts() {
    try {
      localStorage.setItem(quizStorageKey, JSON.stringify(attempts));
    } catch {
      // The current page can keep the attempt when browser storage is unavailable.
    }
  }

  function currentQuiz() {
    return quizById[state.quizId];
  }

  function shuffle(items) {
    const shuffled = items.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function renderQuizHome() {
    state.quizId = null;
    $("quizTitle").textContent = "Quiz";
    $("quizBlurb").textContent = "Välj vad du vill öva på.";
    $("quizBack").hidden = true;
    $("quizPlay").hidden = true;
    $("quizPicker").hidden = false;

    $("quizPicker").innerHTML = data.quizzes.map((quiz) => {
      const total = quiz.questions.length;
      const answered = attempts[quiz.id]?.length || 0;
      let status = `${total} frågor`;
      if (answered === total) status = "Visa senaste resultat";
      else if (answered) status = `Fortsätt · ${answered} av ${total} besvarade`;
      return `<button type="button" class="quiz-pick" data-quiz="${quiz.id}">
        <strong>${quiz.title}<span aria-hidden="true">↗</span></strong>
        <span>${quiz.blurb}</span>
        <small>${status}</small>
      </button>`;
    }).join("");
  }

  function openQuiz(id) {
    state.quizId = id;
    const quiz = currentQuiz();
    const answers = attempts[id] ??= [];
    state.quizIndex = answers.length;
    $("quizTitle").textContent = quiz.title;
    $("quizBlurb").textContent = "";
    $("quizPicker").hidden = true;
    $("quizPlay").hidden = false;
    $("quizBack").hidden = false;
    renderQuizQuestion();
  }

  function isCorrect(question, selected) {
    return question.options.every((option, index) => option.correct === selected.includes(index));
  }

  function renderQuizQuestion() {
    const quiz = currentQuiz();
    const answers = attempts[quiz.id];
    const question = quiz.questions[state.quizIndex];
    const total = quiz.questions.length;
    $("quizBar").max = total;
    $("quizBar").value = answers.length;
    $("quizCheck").hidden = !question;
    $("quizNext").hidden = true;
    $("quizRestart").hidden = Boolean(question);

    if (question) {
      $("quizProgress").textContent = `Fråga ${state.quizIndex + 1} av ${total}`;
      $("quizCheck").disabled = true;
      const options = shuffle(question.options.map((option, index) => ({ ...option, index })));
      const hint = question.multi ? "Markera alla alternativ som stämmer." : "Välj ett alternativ.";
      $("quizCard").innerHTML = `
        <h3 id="questionTitle" tabindex="-1">${question.q}</h3>
        <p class="quiz-hint" id="questionHint">${hint}</p>
        <fieldset class="option-list" aria-labelledby="questionTitle" aria-describedby="questionHint">
          ${options.map((option) => `
            <label class="option">
              <input type="${question.multi ? "checkbox" : "radio"}" name="answer" value="${option.index}" />
              <span>${option.text}</span>
            </label>`).join("")}
        </fieldset>`;
    } else {
      renderQuizResult(quiz, answers);
    }

    focusInView($("questionTitle"));
  }

  function renderQuizResult(quiz, answers) {
    const missed = quiz.questions.flatMap((question, index) => {
      const selected = answers[index];
      if (isCorrect(question, selected)) return [];
      const given = selected.map((option) => question.options[option].text).join(", ");
      const correct = question.options.filter((option) => option.correct).map((option) => option.text).join(", ");
      return [`<li><strong>${question.q}</strong>
        <p>Ditt svar: ${given}</p>
        <p>Rätt svar: ${correct}</p>
        <p>${question.explain}</p>
      </li>`];
    });

    const total = quiz.questions.length;
    $("quizProgress").textContent = `${total} av ${total} besvarade`;
    $("quizCard").innerHTML = `<div class="quiz-result">
      <h3 id="questionTitle" tabindex="-1">Resultat</h3>
      <p class="big-score">${total - missed.length} av ${total} rätt</p>
      ${missed.length ? `
        <details class="quiz-review">
          <summary>Repetera missade frågor (${missed.length})</summary>
          <ol>${missed.join("")}</ol>
        </details>` : "<p>Alla svar rätt!</p>"}
    </div>`;
  }

  function gradeAnswer(event) {
    event.preventDefault();
    const quiz = currentQuiz();
    const question = quiz?.questions[state.quizIndex];
    if (!question || attempts[quiz.id].length !== state.quizIndex) return;
    const selected = new FormData(event.currentTarget).getAll("answer").map(Number);
    if (!selected.length) return;

    const correct = isCorrect(question, selected);
    attempts[quiz.id].push(selected);
    saveAttempts();

    $("quizCard").querySelectorAll(".option").forEach((label) => {
      const input = label.querySelector("input");
      const option = question.options[Number(input.value)];
      input.disabled = true;
      if (option.correct || input.checked) {
        label.classList.add(option.correct ? "is-correct" : "is-wrong");
        const note = document.createElement("small");
        note.textContent = option.correct
          ? (input.checked ? "Ditt svar · rätt" : "Rätt alternativ")
          : "Ditt svar · fel";
        label.querySelector("span").append(note);
      }
    });

    $("quizCard").insertAdjacentHTML("beforeend", `
      <div class="explain${correct ? "" : " is-wrong"}">
        <h4 id="quizFeedback" tabindex="-1">${correct ? "Rätt!" : "Inte riktigt"}</h4>
        <p>${question.explain}</p>
      </div>`);
    $("quizBar").value = attempts[quiz.id].length;
    $("quizCheck").hidden = true;
    $("quizNext").hidden = false;
    $("quizNext").textContent = attempts[quiz.id].length === quiz.questions.length ? "Se resultat" : "Nästa fråga";
    focusInView($("quizFeedback"));
  }

  function renderGlossary() {
    const query = $("glossarySearch").value.trim().toLocaleLowerCase("sv");
    const items = data.glossary.filter((entry) =>
      `${entry.term} ${entry.def}`.toLocaleLowerCase("sv").includes(query)
    );
    $("glossaryCount").textContent = items.length ? `${items.length} begrepp` : "Inga begrepp matchar sökningen.";
    $("glossaryList").innerHTML = items
      .map((entry) => `<li><strong>${entry.term}</strong><p>${entry.def}</p></li>`)
      .join("");
  }

  document.querySelectorAll("[data-nav]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      navigate(button.dataset.nav);
    });
  });
  window.addEventListener("popstate", () => showPanel(location.hash.slice(1)));

  $("systemList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-system]");
    if (button) {
      state.activeSystem = button.dataset.system;
      renderMap();
    }
  });
  document.querySelectorAll("[data-map-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mapMode = button.dataset.mapMode;
      renderMap();
    });
  });
  $("regionSelect").addEventListener("change", (event) => selectRegion(event.target.value));
  $("readRegion").addEventListener("click", () => {
    const heading = document.querySelector("#detailCard h3");
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start" });
  });
  $("tourPrev").addEventListener("click", () => changeTourStep(-1));
  $("tourNext").addEventListener("click", () => changeTourStep(1));

  $("quizPicker").addEventListener("click", (event) => {
    const button = event.target.closest("[data-quiz]");
    if (button) openQuiz(button.dataset.quiz);
  });
  $("quizForm").addEventListener("change", () => {
    $("quizCheck").disabled = !$("quizForm").querySelector("input:checked");
  });
  $("quizForm").addEventListener("submit", gradeAnswer);
  $("quizNext").addEventListener("click", () => {
    state.quizIndex = attempts[state.quizId].length;
    renderQuizQuestion();
  });
  $("quizBack").addEventListener("click", () => {
    renderQuizHome();
    focusInView($("quizTitle"));
  });
  $("quizRestart").addEventListener("click", () => {
    attempts[state.quizId] = [];
    saveAttempts();
    openQuiz(state.quizId);
  });
  $("glossarySearch").addEventListener("input", renderGlossary);

  mountMap();
  renderTour();
  renderQuizHome();
  renderGlossary();
  window.mountPractice({ focusInView, shuffle, openRegion });
  window.mountAnatomy({ focusInView, shuffle, openRegion });
  showPanel(location.hash.slice(1), false);
})();
