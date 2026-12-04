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
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizDone: false,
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
    quizProgress: document.getElementById("quizProgress"),
    scorePill: document.getElementById("scorePill"),
    quizNext: document.getElementById("quizNext"),
    quizRestart: document.getElementById("quizRestart"),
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
    if (name === "quiz" && state.quizDone === false && state.quizIndex === 0 && !state.quizAnswered) {
      renderQuiz();
    }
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
  function renderQuiz() {
    if (state.quizDone) {
      const total = data.quiz.length;
      const pct = Math.round((state.quizScore / total) * 100);
      let praise = "Bra start — kör gärna igen och läs förklaringarna.";
      if (pct >= 85) praise = "Utmärkt! Du har grepp om helheten.";
      else if (pct >= 60) praise = "Stabilt! Repetera de områden du missade.";

      els.quizCard.innerHTML = `
        <div class="quiz-result">
          <h3>Klart!</h3>
          <p class="big-score">${state.quizScore}/${total}</p>
          <p>${praise}</p>
        </div>`;
      els.quizProgress.textContent = "Resultat";
      els.scorePill.textContent = `Poäng: ${state.quizScore}/${total}`;
      els.quizNext.hidden = true;
      els.quizRestart.hidden = false;
      return;
    }

    const item = data.quiz[state.quizIndex];
    els.quizProgress.textContent = `Fråga ${state.quizIndex + 1} av ${data.quiz.length}`;
    els.scorePill.textContent = `Poäng: ${state.quizScore}`;
    els.quizNext.hidden = true;
    els.quizRestart.hidden = true;
    state.quizAnswered = false;

    els.quizCard.innerHTML = `
      <h3>${item.q}</h3>
      <div class="option-list">
        ${item.options
          .map(
            (opt, i) =>
              `<button type="button" class="option" data-index="${i}">${opt}</button>`
          )
          .join("")}
      </div>`;

    els.quizCard.querySelectorAll(".option").forEach((btn) => {
      btn.addEventListener("click", () => answerQuiz(Number(btn.dataset.index)));
    });
  }

  function answerQuiz(index) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;
    const item = data.quiz[state.quizIndex];
    const buttons = els.quizCard.querySelectorAll(".option");

    buttons.forEach((btn) => {
      btn.disabled = true;
      const i = Number(btn.dataset.index);
      if (i === item.answer) btn.classList.add("is-correct");
      if (i === index && index !== item.answer) btn.classList.add("is-wrong");
    });

    if (index === item.answer) state.quizScore += 1;
    els.scorePill.textContent = `Poäng: ${state.quizScore}`;

    const explain = document.createElement("p");
    explain.className = "explain";
    explain.textContent = item.explain;
    els.quizCard.appendChild(explain);

    els.quizNext.hidden = false;
    els.quizNext.textContent =
      state.quizIndex === data.quiz.length - 1 ? "Se resultat" : "Nästa fråga";
  }

  function nextQuiz() {
    if (state.quizIndex >= data.quiz.length - 1) {
      state.quizDone = true;
      renderQuiz();
      return;
    }
    state.quizIndex += 1;
    renderQuiz();
  }

  function restartQuiz() {
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    state.quizDone = false;
    renderQuiz();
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
      restartQuiz();
      showPanel("quiz");
      return;
    }
    state.tourIndex += 1;
    renderTour();
  });

  els.quizNext.addEventListener("click", nextQuiz);
  els.quizRestart.addEventListener("click", restartQuiz);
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
