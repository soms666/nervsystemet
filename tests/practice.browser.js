async (desktop) => {
  function assert(value, reason) {
    if (!value) throw new Error(reason);
  }

  const base = new URL(".", desktop.url());
  const context = await desktop.context().browser().newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const moduleNav = page.getByRole("navigation").getByRole("button", { name: "Öva", exact: true });
  const tap = (name) => page.getByRole("button", { name, exact: true }).tap();

  try {
    await page.goto(new URL("#ova", base).href);
    assert(await page.locator("#ova .quiz-pick").count() === 4, "Fyra övningar behövs i menyn");
    await page.getByRole("button", { name: /^Hitta på hästen/ }).tap();
    assert(await moduleNav.getAttribute("aria-current") === "page", "Öva ska markeras i undermoduler");
    const regionIds = await page.evaluate(() => Object.fromEntries(
      window.NERVDATA.regions.map(({ name, id }) => [name, id])
    ));
    for (let i = 0; i < 6; i++) {
      const title = await page.locator("#findPrompt").textContent();
      const id = regionIds[title];
      const isCorrect = i !== 0;
      const dots = page.locator("#findExercise .find-dot");
      assert(await dots.count() === 3, "Tre svarspunkter");
      const aligned = await dots.evaluateAll((buttons) => buttons.every((button) => {
        const svg = button.closest(".find-map").querySelector("svg");
        const point = window.HORSE_SVG.hotspots[button.dataset.find];
        const xy = new DOMPoint(point.x, point.y).matrixTransform(svg.getScreenCTM());
        const rect = button.getBoundingClientRect();
        return Math.hypot(xy.x - rect.x - rect.width / 2, xy.y - rect.y - rect.height / 2) < 1;
      }));
      assert(aligned, "Svarspunkterna ska ligga över rätt bildkoordinater i närbilden");
      const target = page.locator('.find-dot[data-find="' + id + '"]');
      const wrong = page.locator('.find-dot:not([data-find="' + id + '"])').first();
      const chosen = isCorrect ? target : wrong;
      if (i === 1) {
        const letter = await chosen.textContent();
        await tap("Punkt " + letter);
      } else {
        await chosen.tap();
      }
      const feedback = await page.locator("#findFeedback").textContent();
      assert(feedback.startsWith(isCorrect ? "Rätt!" : "Inte riktigt"), "Felaktig karträttning");
      assert(await page.locator(".find-map .pathways-active").getAttribute("data-region") === id, "Kartan ska visa rätt bana");
      if (i === 0) {
        await page.getByText("Visa hela banan på hästen", { exact: true }).tap();
        assert(await page.locator(".practice-disclosure .pathways-active").isVisible(), "Hela banan ska kunna visas");
      }
      await tap(i === 5 ? "Se resultat" : "Nästa område");
    }
    assert(await page.locator("#findExercise .big-score").textContent() === "5 av 6", "Resultat för kartövningen");
    await tap("Kör igen");
    assert(await page.locator("#findPrompt").isVisible(), "Ny omgång efter resultatet");

    await moduleNav.tap();
    await page.getByRole("button", { name: /^Följ signalen/ }).tap();
    const signals = await page.evaluate(() => window.NERVDATA.practice.signals);
    for (const [i, signal] of signals.entries()) {
      assert(await page.locator("#signalPrompt").textContent() === signal.title, "Fel signal i turordningen");
      assert(await page.getByRole("button", { name: "Kontrollera", exact: true }).isDisabled(), "Tom signal går inte att rätta");
      const steps = signal.steps.map((_, j) => j);
      if (i === 0) {
        await page.locator('[data-step="1"]').tap();
        await tap("Ångra sista");
        assert(await page.locator('[data-step="1"]').isVisible(), "Ångra ska återställa steget");
      }
      if (i === 1) [steps[0], steps[1]] = [steps[1], steps[0]];
      for (const step of steps) await page.locator('[data-step="' + step + '"]').tap();
      await tap("Kontrollera");
      assert(await page.locator("#signalFeedback").textContent() ===
        (i === 1 ? "Rätt ordning visas här" : "Rätt ordning!"), "Felaktig signalrättning");
      assert(await page.locator(".practice-figure .pathways-active").getAttribute("data-region") === signal.region, "Fel signalbana");
      await tap(i === signals.length - 1 ? "Se resultat" : "Nästa signal");
    }
    assert(await page.locator("#signalExercise .big-score").textContent() ===
      (signals.length - 1) + " av " + signals.length, "Resultat för signalövningen");

    await moduleNav.tap();
    await page.getByRole("button", { name: /^Minneskort/ }).tap();
    await page.locator("#flashGroup").selectOption("words");
    const total = await page.evaluate(() => window.NERVDATA.glossary.length);
    assert((await page.locator("#flashcardExercise [role=status]").textContent()).startsWith(total + " kort"), "Fel kortkategori");
    await tap("Starta ett pass");
    const first = await page.locator("#flashPrompt").textContent();
    assert(await page.locator("#flashAnswer").count() === 0, "Facit ska döljas före vändning");
    await tap("Visa svar");
    assert(await page.locator("#flashAnswer").isVisible(), "Facit ska synas efter vändning");
    await tap("Öva igen");
    for (let i = 0; i < 7; i++) {
      await tap("Visa svar");
      await tap("Kan");
    }
    assert(await page.locator("#flashPrompt").textContent() === first, "Svårt kort ska återkomma i samma pass");
    await tap("Visa svar");
    await tap("Öva igen");
    assert(await page.locator("#flashcardExercise .big-score").textContent() === "7 av 8", "Kort ska bara kunna återkomma en gång i passet");
    await page.reload();
    await page.locator("#flashGroup").selectOption("words");
    assert((await page.locator("#flashcardExercise [role=status]").textContent()).startsWith((total - 7) + " kort"), "Sparade kort ska påverka kö efter omladdning");
    await tap("Starta ett pass");
    assert(await page.locator("#flashPrompt").textContent() === first, "Svårt kort ska prioriteras nästa pass");

    await moduleNav.tap();
    await page.getByRole("button", { name: /^Jämför/ }).tap();
    await page.locator("#comparisonSelect").selectOption({ label: "Dorsalrot och ventralrot" });
    assert(await page.getByRole("heading", { name: "Dorsalrot", exact: true }).isVisible(), "Begreppsparet ska visas");
    await page.getByText("Visa förklaring", { exact: true }).tap();
    assert(await page.getByText(/Dorsalroten leder sensorik in/).last().isVisible(), "Jämförelsen ska kunna visa förklaring");
    await page.locator("#comparisonSelect").selectOption({ label: "Femoralis och ischiadicus" });
    await page.getByRole("article").filter({ has: page.getByRole("heading", { name: "N. femoralis", exact: true }) })
      .getByRole("button", { name: "Visa på kartan" }).tap();
    assert(await page.locator("#regionSelect").inputValue() === "n-femoralis", "Visa på kartan ska öppna vald nerv");
    await page.goBack();
    assert(await page.locator("#comparisonSelect").inputValue() === "1", "Tillbaka ska behålla jämförelsen");

    for (const viewport of [{ width: 320, height: 640 }, { width: 760, height: 950 },
      { width: 761, height: 950 }, { width: 1440, height: 900 }]) {
      await page.setViewportSize(viewport);
      for (const route of ["ova", "hitta", "signaler", "minneskort", "jamfor"]) {
        await page.goto(new URL("#" + route, base).href);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
        assert(!overflow, "Horisontell rullning vid " + viewport.width + " px och #" + route);
      }
    }

    assert(errors.length === 0, "JavaScript-fel: " + errors.join(", "));
    return "Fyra övningar verifierade med touch, rättning, omladdning, sparad repetition och fyra skärmbredder.";
  } finally {
    await context.close();
  }
}
