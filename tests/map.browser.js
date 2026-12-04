async (page) => {
  const base = new URL(".", page.url());
  const regionIds = await page.evaluate(async () => {
    const horse = window.HORSE_SVG;
    const image = new Image();
    image.src = horse.imageSrc;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;

    function withinHorse(x, y, radius) {
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          if (dx * dx + dy * dy > radius * radius) continue;
          const px = Math.round(x + dx);
          const py = Math.round(y + dy);
          if (px < 0 || px >= canvas.width || py < 0 || py >= canvas.height) return false;
          const index = (py * canvas.width + px) * 4;
          if (Math.max(pixels[index], pixels[index + 1], pixels[index + 2]) > 120) return false;
        }
      }
      return true;
    }

    const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const problems = [];
    function checkPath(label, d, radius) {
      probe.setAttribute("d", d);
      const length = probe.getTotalLength();
      if (!length) throw new Error("Tom eller ogiltig bana: " + label);
      const steps = Math.ceil(length / 2);
      for (let i = 0; i <= steps; i++) {
        const { x, y } = probe.getPointAtLength(i * length / steps);
        if (!withinHorse(x, y, radius)) {
          problems.push(label + " vid " + Math.round(x) + "," + Math.round(y));
          break;
        }
      }
    }

    for (const [id, point] of Object.entries(horse.hotspots)) {
      if (!withinHorse(point.x, point.y, 19)) problems.push("Punkt: " + id);
      for (const path of horse.pathways[id]) {
        checkPath(path.id, path.d, Math.ceil(((path.width || 4) + 6) / 2));
      }
    }
    checkPath("översiktsbana", horse.spinePath, 2);
    if (problems.length) throw new Error("Utanför silhuetten: " + problems.join("; "));
    return window.NERVDATA.regions.map(({ id }) => id);
  });

  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto(new URL("#explore", base).href);
    const picker = page.locator("#regionSelect");
    await page.getByRole("button", { name: "Full karta" }).click();
    for (const id of regionIds) {
      const spot = page.locator('#hotspots [data-region="' + id + '"]');
      await spot.locator(".core").click();
      if (await picker.inputValue() !== id ||
          await spot.getAttribute("aria-pressed") !== "true" ||
          await page.locator("#nervePathways > g").getAttribute("data-region") !== id) {
        throw new Error("Fel punkt eller nervbana för " + id + " vid " + viewport.width + " px");
      }
    }
  }

  await page.goto(new URL("#tour", base).href);
  for (const id of await page.evaluate(() => window.NERVDATA.tour)) {
    if (await page.locator("#tourMapHost .pathways-active").getAttribute("data-region") !== id) {
      throw new Error("Fel nervbana i guidade turen: " + id);
    }
    const next = page.locator("#tourNext");
    if (await next.textContent() !== "Till quiz") await next.click();
  }

  return "19 punkter och alla banor ryms i silhuetten och visas i rätt område på båda skärmbredderna och i guidade turen.";
}
