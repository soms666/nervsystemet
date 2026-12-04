(() => {
  const data = window.NERVDATA;
  const horse = window.HORSE_SVG;
  if (!data || !horse) return;

  const systemById = Object.fromEntries(data.systems.map((s) => [s.id, s]));
  const regionById = Object.fromEntries(data.regions.map((r) => [r.id, r]));
  const hotspotPos = horse.hotspots;

  const state = {
    panel: "hero",
    activeSystem: "all",
    mapMode: "full",
    activeRegion: null,
    tourIndex: 0,
    quizId: null,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizDone: false,
    quizShuffled: null,
    quizSelected: [],
  };

  const els = {
    navButtons: document.querySelectorAll("[data-nav]"),
    panels: document.querySelectorAll("[data-panel]"),
    navToggle: document.querySelector(".nav-toggle"),
    nav: document.querySelector(".nav"),
    systemList: document.getElementById("systemList"),
    legend: document.getElementById("legend"),
    hotspots: document.getElementById("hotspots"),
    detailCard: document.getElementById("detailCard"),
    regionChips: document.getElementById("regionChips"),
    tourBar: document.getElementById("tourBar"),
    tourStepLabel: document.getElementById("tourStepLabel"),
    tourContent: document.getElementById("tourContent"),
    tourMapHost: document.getElementById("tourMapHost"),
    tourPrev: document.getElementById("tourPrev"),
    tourNext: document.getElementById("tourNext"),
    quizCard: document.getElementById("quizCard"),
    quizPicker: document.getElementById("quizPicker"),
    quizTitle: document.getElementById("quizTitle"),
    quizBlurb: document.getElementById("quizBlurb"),
    quizProgress: document.getElementById("quizProgress"),
    scorePill: document.getElementById("scorePill"),
    quizNext: document.getElementById("quizNext"),
    quizCheck: document.getElementById("quizCheck"),
    quizRestart: document.getElementById("quizRestart"),
    quizBack: document.getElementById("quizBack"),
    glossaryList: document.getElementById("glossaryList"),
    glossarySearch: document.getElementById("glossarySearch"),
  };

  function showPanel(name) {
    state.panel = name;
    els.panels.forEach((panel) => {
      const active = panel.dataset.panel === name;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    document.querySelectorAll(".nav button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === name);
    });
    els.nav?.classList.remove("is-open");
    els.navToggle?.setAttribute("aria-expanded", "false");

    if (name === "tour") renderTour();
    if (name === "quiz") renderQuizHome();
    if (name === "glossary") renderGlossary();
  }

  function systemColor(systemId) {
    return systemById[systemId]?.color || "#2F6F5E";
  }

  function renderSystems() {
    const allBtn = `
      <button type="button" class="system-btn is-active" data-system="all" style="--sys:#2F6F5E">
        <strong>Alla system</strong>
        <span>Visa hela kartan</span>
      </button>`;

    els.systemList.innerHTML =
      allBtn +
      data.systems
        .map(
          (s) => `
        <button type="button" class="system-btn" data-system="${s.id}" style="--sys:${s.color}">
          <strong>${s.short} · ${s.name}</strong>
          <span>${s.summary}</span>
        </button>`
        )
        .join("");

    els.legend.innerHTML = data.systems
      .map(
        (s) => `<span><i style="background:${s.color}"></i>${s.short}</span>`
      )
      .join("");
  }

  function regionVisible(region) {
    const tierOk = state.mapMode === "full" || region.tier !== "extra";
    const sysOk = state.activeSystem === "all" || region.system === state.activeSystem;
    return tierOk && sysOk;
  }

  function applyVisibility() {
    document.querySelectorAll(".hotspot").forEach((hs) => {
      const region = regionById[hs.dataset.region];
      hs.classList.toggle("is-hidden", !(region && regionVisible(region)));
    });

    document.querySelectorAll(".chip").forEach((chip) => {
      const region = regionById[chip.dataset.region];
      chip.hidden = !(region && regionVisible(region));
    });

    document.querySelectorAll("[data-map-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mapMode === state.mapMode);
    });
  }

  function renderHotspots() {
    els.hotspots.innerHTML = data.regions
      .map((region) => {
        const pos = hotspotPos[region.id];
        if (!pos) return "";
        const color = systemColor(region.system);
        const extra = region.tier === "extra" ? "is-extra" : "";
        const rRing = region.tier === "extra" ? 16 : 22;
        const rCore = region.tier === "extra" ? 9 : 12;
        return `
          <g class="hotspot ${extra}" data-region="${region.id}" data-system="${region.system}" data-tier="${region.tier || "core"}" tabindex="0" role="button" aria-label="${region.name}">
            <circle class="ring" cx="${pos.x}" cy="${pos.y}" r="${rRing}" stroke="${color}" />
            <circle class="core" cx="${pos.x}" cy="${pos.y}" r="${rCore}" fill="${color}" />
            <text x="${pos.x}" y="${pos.y - (region.tier === "extra" ? 24 : 30)}" text-anchor="middle">${pos.label}</text>
          </g>`;
      })
      .join("");

    els.hotspots.querySelectorAll(".hotspot").forEach((node) => {
      node.addEventListener("click", () => selectRegion(node.dataset.region));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectRegion(node.dataset.region);
        }
      });
    });
    applyVisibility();
  }

  function renderChips() {
    els.regionChips.innerHTML = data.regions
      .map((r) => {
        const color = systemColor(r.system);
        const mark = r.tier === "extra" ? " ·" : "";
        return `<button type="button" class="chip" data-region="${r.id}" data-system="${r.system}" data-tier="${r.tier || "core"}" style="--sys:${color}">${r.name}${mark}</button>`;
      })
      .join("");

    els.regionChips.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => selectRegion(chip.dataset.region));
    });
    applyVisibility();
  }

  function filterBySystem(systemId) {
    state.activeSystem = systemId;
    document.querySelectorAll(".system-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.system === systemId);
    });
    applyVisibility();

    if (systemId !== "all") {
      const first = data.regions.find((r) => r.system === systemId && regionVisible(r));
      if (first) selectRegion(first.id);
    }
  }

  function setMapMode(mode) {
    state.mapMode = mode;
    applyVisibility();
    if (state.activeRegion) {
      const current = regionById[state.activeRegion];
      if (current && !regionVisible(current)) {
        const first = data.regions.find((r) => regionVisible(r));
        if (first) selectRegion(first.id);
        else {
          state.activeRegion = null;
          document.getElementById("nervePathways").innerHTML = "";
          els.detailCard.innerHTML =
            '<p class="detail-placeholder">Byt till Full karta eller välj ett synligt område.</p>';
        }
      }
    }
  }

  function selectRegion(id) {
    const region = regionById[id];
    if (!region) return;
    state.activeRegion = id;

    document.querySelectorAll(".hotspot").forEach((hs) => {
      hs.classList.toggle("is-active", hs.dataset.region === id);
    });
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.region === id);
    });

    showPathways(id, systemColor(region.system));
    renderDetail(region, els.detailCard);
  }

  function showPathways(regionId, color) {
    const layer = document.getElementById("nervePathways");
    const spine = document.getElementById("spinePath");
    if (!layer) return;
    layer.innerHTML = horse.pathwaysMarkup(regionId, color);
    if (spine) spine.style.opacity = regionId ? "0.08" : "0.22";
  }

  function renderDetail(region, target) {
    const sys = systemById[region.system];
    const color = sys.color;
    const pathLines = (horse.pathways[region.id] || [])
      .map((p) => `<li>${p.label}</li>`)
      .join("");
    target.style.setProperty("--sys", color);
    target.innerHTML = `
      <p class="detail-system"><span style="width:8px;height:8px;border-radius:50%;background:${color};display:inline-block"></span>${sys.short} · ${sys.name}</p>
      <h3>${region.name}</h3>
      <p class="detail-latin">${region.latin}</p>
      <div class="detail-block detail-pathways">
        <h4>Nervbanor (syns på hästen)</h4>
        <p>${region.pathways || ""}</p>
        ${pathLines ? `<ul class="pathway-list">${pathLines}</ul>` : ""}
      </div>
      <div class="detail-block">
        <h4>Var sitter den?</h4>
        <p>${region.location}</p>
      </div>
      <div class="detail-block">
        <h4>Funktion</h4>
        <p>${region.function}</p>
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

  /* Tour */
  function renderTour() {
    const id = data.tour[state.tourIndex];
    const region = regionById[id];
    const total = data.tour.length;
    const progress = ((state.tourIndex + 1) / total) * 100;

    els.tourBar.style.width = `${progress}%`;
    els.tourStepLabel.textContent = `Steg ${state.tourIndex + 1} av ${total}`;
    els.tourPrev.disabled = state.tourIndex === 0;
    els.tourNext.textContent = state.tourIndex === total - 1 ? "Till quiz" : "Nästa";

    renderDetail(region, els.tourContent);

    const color = systemColor(region.system);
    els.tourMapHost.innerHTML = horse.mapWithSpot(id, color);
  }

  function mountHorseArt() {
    const sil = document.getElementById("horseSilhouette");
    const spine = document.getElementById("spinePath");
    const hero = document.getElementById("heroHorse");
    if (sil) sil.innerHTML = horse.silhouette();
    if (spine) spine.setAttribute("d", horse.spinePath);
    if (hero) hero.innerHTML = horse.heroMarkup();

    const exploreHint = document.querySelector(".system-rail h2");
    if (exploreHint && data.overviewNote) {
      const note = document.createElement("p");
      note.className = "rail-overview";
      note.textContent = data.overviewNote;
      const rail = document.querySelector(".system-rail");
      const hint = document.querySelector(".rail-hint");
      if (rail && hint) rail.insertBefore(note, hint);
    }
  }

  /* Quiz */
  function quizzes() {
    return data.quizzes || [];
  }

  function currentQuiz() {
    return quizzes().find((q) => q.id === state.quizId) || null;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderQuizHome() {
    state.quizId = null;
    state.quizDone = false;
    state.quizAnswered = false;
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizShuffled = null;
    state.quizSelected = [];

    els.quizTitle.textContent = "Välj quiz";
    els.quizBlurb.textContent =
      "Fyra quiz à 24 frågor. Svaren blandas så rätt alternativ inte sitter på samma plats varje gång.";
    els.quizProgress.textContent = "";
    els.scorePill.textContent = "Poäng: 0";
    els.quizNext.hidden = true;
    els.quizCheck.hidden = true;
    els.quizRestart.hidden = true;
    els.quizBack.hidden = true;
    els.quizCard.hidden = true;
    els.quizPicker.hidden = false;

    els.quizPicker.innerHTML = quizzes()
      .map(
        (qz) => `
      <button type="button" class="quiz-pick" data-quiz="${qz.id}">
        <strong>${qz.title}</strong>
        <span>${qz.blurb}</span>
        <span>${qz.questions.length} frågor</span>
      </button>`
      )
      .join("");

    els.quizPicker.querySelectorAll("[data-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => startQuiz(btn.dataset.quiz));
    });
  }

  function startQuiz(id) {
    state.quizId = id;
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    state.quizDone = false;
    state.quizSelected = [];
    const qz = currentQuiz();
    els.quizTitle.textContent = qz.title;
    els.quizBlurb.textContent = qz.blurb;
    els.quizPicker.hidden = true;
    els.quizCard.hidden = false;
    els.quizBack.hidden = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const qz = currentQuiz();
    if (!qz) return renderQuizHome();

    if (state.quizDone) {
      const total = qz.questions.length;
      const pct = Math.round((state.quizScore / total) * 100);
      let praise = "Bra start — kör gärna igen och läs förklaringarna.";
      if (pct >= 85) praise = "Utmärkt! Du har grepp om det här quizet.";
      else if (pct >= 60) praise = "Stabilt! Repetera det du missade.";

      els.quizCard.innerHTML = `
        <div class="quiz-result">
          <h3>Klart!</h3>
          <p class="big-score">${state.quizScore}/${total}</p>
          <p>${praise}</p>
        </div>`;
      els.quizProgress.textContent = "Resultat";
      els.scorePill.textContent = `Poäng: ${state.quizScore}/${total}`;
      els.quizNext.hidden = true;
      els.quizCheck.hidden = true;
      els.quizRestart.hidden = false;
      els.quizBack.hidden = false;
      return;
    }

    const item = qz.questions[state.quizIndex];
    state.quizShuffled = shuffle(item.options);
    state.quizSelected = [];
    state.quizAnswered = false;

    els.quizProgress.textContent = `Fråga ${state.quizIndex + 1} av ${qz.questions.length}`;
    els.scorePill.textContent = `Poäng: ${state.quizScore}`;
    els.quizNext.hidden = true;
    els.quizRestart.hidden = true;
    els.quizCheck.hidden = !item.multi;
    els.quizBack.hidden = false;

    const hint = item.multi
      ? `<p class="quiz-hint">Flera rätta svar — markera alla som stämmer, sedan Kontrollera.</p>`
      : `<p class="quiz-hint">Välj ett alternativ.</p>`;

    els.quizCard.innerHTML = `
      <h3>${item.q}</h3>
      ${hint}
      <div class="option-list">
        ${state.quizShuffled
          .map(
            (opt, i) =>
              `<button type="button" class="option" data-index="${i}">${opt.text}</button>`
          )
          .join("")}
      </div>`;

    els.quizCard.querySelectorAll(".option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.index);
        if (item.multi) toggleMulti(idx, btn);
        else gradeSingle(idx);
      });
    });
  }

  function toggleMulti(index, btn) {
    if (state.quizAnswered) return;
    if (state.quizSelected.includes(index)) {
      state.quizSelected = state.quizSelected.filter((i) => i !== index);
      btn.classList.remove("is-selected");
    } else {
      state.quizSelected.push(index);
      btn.classList.add("is-selected");
    }
  }

  function gradeSingle(index) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;
    const item = currentQuiz().questions[state.quizIndex];
    const buttons = els.quizCard.querySelectorAll(".option");

    buttons.forEach((btn) => {
      btn.disabled = true;
      const i = Number(btn.dataset.index);
      const opt = state.quizShuffled[i];
      if (opt.correct) btn.classList.add("is-correct");
      if (i === index && !opt.correct) btn.classList.add("is-wrong");
    });

    if (state.quizShuffled[index].correct) state.quizScore += 1;
    finishQuestion(item);
  }

  function gradeMulti() {
    if (state.quizAnswered) return;
    const item = currentQuiz().questions[state.quizIndex];
    if (!item.multi) return;
    if (!state.quizSelected.length) return;

    state.quizAnswered = true;
    const correctIdx = state.quizShuffled
      .map((o, i) => (o.correct ? i : -1))
      .filter((i) => i >= 0);
    const selected = state.quizSelected.slice().sort((a, b) => a - b);
    const expected = correctIdx.slice().sort((a, b) => a - b);
    const ok =
      selected.length === expected.length &&
      selected.every((v, i) => v === expected[i]);

    const buttons = els.quizCard.querySelectorAll(".option");
    buttons.forEach((btn) => {
      btn.disabled = true;
      const i = Number(btn.dataset.index);
      const opt = state.quizShuffled[i];
      if (opt.correct) btn.classList.add("is-correct");
      if (state.quizSelected.includes(i) && !opt.correct) btn.classList.add("is-wrong");
    });

    if (ok) state.quizScore += 1;
    els.quizCheck.hidden = true;
    finishQuestion(item);
  }

  function finishQuestion(item) {
    els.scorePill.textContent = `Poäng: ${state.quizScore}`;
    const explain = document.createElement("p");
    explain.className = "explain";
    explain.textContent = item.explain;
    els.quizCard.appendChild(explain);
    els.quizNext.hidden = false;
    const qz = currentQuiz();
    els.quizNext.textContent =
      state.quizIndex >= qz.questions.length - 1 ? "Se resultat" : "Nästa fråga";
  }

  function nextQuiz() {
    const qz = currentQuiz();
    if (!qz) return;
    if (state.quizIndex >= qz.questions.length - 1) {
      state.quizDone = true;
      renderQuizQuestion();
      return;
    }
    state.quizIndex += 1;
    renderQuizQuestion();
  }

  function restartQuiz() {
    if (!state.quizId) {
      renderQuizHome();
      return;
    }
    startQuiz(state.quizId);
  }

  /* Glossary */
  function renderGlossary(filter = "") {
    const q = filter.trim().toLowerCase();
    const items = data.glossary.filter(
      (g) => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
    els.glossaryList.innerHTML = items
      .map((g) => `<li><strong>${g.term}</strong><p>${g.def}</p></li>`)
      .join("");
  }

  /* Events */
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showPanel(btn.dataset.nav);
    });
  });

  els.navToggle?.addEventListener("click", () => {
    const open = els.nav.classList.toggle("is-open");
    els.navToggle.setAttribute("aria-expanded", String(open));
  });

  els.systemList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-system]");
    if (btn) filterBySystem(btn.dataset.system);
  });

  document.querySelectorAll("[data-map-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setMapMode(btn.dataset.mapMode));
  });

  els.tourPrev.addEventListener("click", () => {
    if (state.tourIndex > 0) {
      state.tourIndex -= 1;
      renderTour();
    }
  });

  els.tourNext.addEventListener("click", () => {
    if (state.tourIndex >= data.tour.length - 1) {
      showPanel("quiz");
      return;
    }
    state.tourIndex += 1;
    renderTour();
  });

  els.quizNext.addEventListener("click", nextQuiz);
  els.quizCheck.addEventListener("click", gradeMulti);
  els.quizRestart.addEventListener("click", restartQuiz);
  els.quizBack.addEventListener("click", renderQuizHome);
  els.glossarySearch.addEventListener("input", () => {
    renderGlossary(els.glossarySearch.value);
  });

  /* Init */
  mountHorseArt();
  renderSystems();
  renderHotspots();
  renderChips();
  showPanel("hero");
})();
