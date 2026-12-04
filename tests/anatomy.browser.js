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
  const tap = (name) => page.getByRole("button", { name, exact: true }).tap();

  try {
    await page.goto(base.href);
    const photo = await page.locator(".hero-photo").evaluate(async (img) => {
      await img.decode();
      return { w: img.naturalWidth, h: img.naturalHeight };
    });
    assert(photo.w === 1448 && photo.h === 1086, "Den nya omslagsbilden ska laddas");
    await page.getByRole("navigation").getByRole("button", { name: "Öva", exact: true }).tap();
    assert(await page.locator("#ova .anatomy-grid > button").count() === 3, "Tre fördjupningar ska gå att öppna");

    const anatomy = await page.evaluate(() => window.NERVDATA.anatomy);
    await page.getByRole("button", { name: /^Nerv, muskel och rörelse/ }).tap();
    assert(await page.locator(".innervation-list article").count() === 7, "Alla kopplingar i framparten ska visas");
    await tap("Öva från nerv");
    const fore = anatomy.innervation.filter(({ group }) => group === "front");
    for (let i = 0; i < fore.length; i++) {
      const nerve = await page.locator("#nervePrompt").textContent();
      const truths = fore.filter((row) => row.nerve === nerve).map((row) => row.muscle + " · " + row.movement);
      const opts = await page.locator("[data-nerve-choice]").allTextContents();
      assert(opts.filter((option) => truths.includes(option)).length === 1, "Exakt en muskelkoppling ska vara rätt");
      const expected = i ? opts.find((option) => truths.includes(option)) : opts.find((option) => !truths.includes(option));
      await tap(expected);
      assert((await page.locator("#nerveGrade").textContent()).startsWith(i ? "Rätt!" : "Inte riktigt"), "Felaktig rättning från nerv");
      await tap(i === fore.length - 1 ? "Se resultat" : "Nästa koppling");
    }
    assert(await page.locator("#innervationExercise .big-score").textContent() === "6 av 7 rätt", "Frampartens resultat");
    await tap("Till översikten");
    await page.locator("#limbSelect").selectOption("hind");
    assert(await page.locator(".innervation-list article").count() === 6, "Bakbenet ska ha en egen översikt");
    await tap("Öva från muskel");
    const muscle = await page.locator("#nervePrompt").textContent();
    await tap(anatomy.innervation.find((row) => row.muscle === muscle).nerve);
    assert(await page.locator("#nerveGrade").textContent() === "Rätt!", "Felaktig rättning från muskel");
    await tap("Till översikten");
    await tap("N. femoralis på kartan");
    assert(await page.locator("#regionSelect").inputValue() === "n-femoralis", "Ska öppna rätt nervområde på kartan");

    await page.goto(new URL("#ryggmarg", base).href);
    for (const part of anatomy.cordParts) {
      const diagram = page.locator(".cord-diagram");
      const shape = diagram.locator('[data-cord-part="' + part.id + '"]');
      const stroke = await shape.evaluate((element) => getComputedStyle(element).stroke);
      await tap(part.name);
      const highlighted = page.locator(".cord-diagram .is-focused");
      assert(await highlighted.getAttribute("data-cord-part") === part.id, "Fel struktur i tvärsnittet");
      assert(await page.locator("#cordDetail h4").textContent() === part.name, "Fel förklaring till strukturen");
      assert(await shape.evaluate((element) => getComputedStyle(element).stroke) === stroke, "Delens färg ska vara läsbar även när den markeras");
      const screenshot = await diagram.screenshot();
      const outlinePixels = await page.evaluate(async (png) => {
        const image = new Image();
        image.src = "data:image/png;base64," + png;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let count = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          if (pixels[i] === 235 && pixels[i + 1] === 207 && pixels[i + 2] === 154) count++;
        }
        return count;
      }, screenshot.toString("base64"));
      assert(outlinePixels > 20, "Guldkonturen ska synas runt " + part.name);
    }
    await page.locator('[data-cord-part="ganglion"]').tap();
    assert(await page.locator('[data-cord-select="ganglion"]').getAttribute("aria-pressed") === "true", "Bilden och reglagen ska vara synkade");
    assert((await page.locator(".cord-segments").textContent()).includes("mellan den sista halskotan, C7, och den första bröstkotan, T1"), "Hästens C8-utträde ska visas");

    await page.goto(new URL("#landmarken", base).href);
    await tap("Starta övningen");
    for (let i = 0; i < anatomy.landmarks.length; i++) {
      const name = await page.locator("#landmarkPrompt").textContent();
      const target = anatomy.landmarks.find((point) => point.name === name);
      const dots = page.locator(".find-map [data-landmark-choice]");
      assert(await dots.count() === 3, "Tre bildpunkter behövs");
      const aligned = await dots.evaluateAll((buttons) => buttons.every((button) => {
        const point = window.NERVDATA.anatomy.landmarks.find(({ id }) => id === button.dataset.landmarkChoice);
        const svg = button.closest(".find-map").querySelector("svg");
        const xy = new DOMPoint(point.x, point.y).matrixTransform(svg.getScreenCTM());
        const rect = button.getBoundingClientRect();
        return Math.hypot(xy.x - rect.x - rect.width / 2, xy.y - rect.y - rect.height / 2) < 1;
      }));
      assert(aligned, "Svarspunkterna ska vara kalibrerade mot bilden");
      const dot = page.locator('.find-map [data-landmark-choice="' + target.id + '"]');
      if (i === 0) {
        const photoUrl = await page.locator("#landmarkExercise .find-map image").getAttribute("href");
        await page.evaluate((url) => {
          const image = new Image();
          image.src = url;
          return image.decode();
        }, photoUrl);
        await dots.filter({ hasNotText: await dot.textContent() }).first().tap();
      } else {
        await dot.tap();
      }
      const result = await page.locator("#landmarkGrade").textContent();
      assert(result.startsWith(i ? "Rätt!" : "Inte riktigt"), "Felaktig rättning av landmärke");
      await page.getByText("Visa modellsvar", { exact: true }).tap();
      assert(await page.getByText(target.answer, { exact: true }).isVisible(), "Modellsvaret ska gå att läsa");
      await tap(i === anatomy.landmarks.length - 1 ? "Se resultat" : "Nästa landmärke");
    }
    assert(await page.locator("#landmarkExercise .big-score").textContent() === "7 av 8 rätt", "Landmärkenas resultat");

    for (const width of [320, 760, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of ["hero", "ova", "innervation", "ryggmarg", "landmarken"]) {
        await page.goto(new URL("#" + route, base).href);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
        assert(!overflow, "Horisontell rullning vid " + width + " px och #" + route);
      }
    }

    assert(errors.length === 0, "JavaScript-fel: " + errors.join(", "));
    return "Ny omslagsbild och tre anatomifördjupningar verifierade.";
  } finally {
    await context.close();
  }
}
