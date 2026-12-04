/**
 * Hästillustration (sidovy, huvud åt vänster) + nervpunkter + nervbanor.
 */
window.HORSE_SVG = {
  viewBox: "0 0 1280 720",
  imageSrc: "img/horse-silhouette.jpg",

  hotspots: {
    hjarnan: { x: 383, y: 135, label: "Hjärna" },
    ryggmargen: { x: 612, y: 214, label: "Ryggmärg" },
    kranialnerver: { x: 336, y: 126, label: "Kranial" },
    spinalnerver: { x: 710, y: 253, label: "Spinal" },
    "plexus-framben": { x: 514, y: 430, label: "Plexus fram" },
    "plexus-bakben": { x: 808, y: 391, label: "Plexus bak" },
    sympatikus: { x: 632, y: 323, label: "Sympatikus" },
    parasympatikus: { x: 467, y: 215, label: "Parasymp." },
  },

  /** Svag översiktsbana när inget är valt */
  spinePath: "M383 135 C460 120 540 190 612 214 C700 240 780 255 860 290",

  /**
   * Nervbanor per område — förenklad pedagogisk karta (inte mikroskopisk anatomi).
   * Varje bana: d (SVG path), label, optional width.
   */
  pathways: {
    hjarnan: [
      {
        id: "hjarnan-ned",
        label: "Banor till ryggmärgen",
        d: "M383 135 C430 145 500 175 560 200 C600 215 650 235 720 255 C780 275 840 300 900 340",
      },
      {
        id: "hjarnan-lill",
        label: "Mot lillhjärna / balans",
        d: "M383 135 C400 155 410 175 405 195",
      },
      {
        id: "hjarnan-sinne",
        label: "In från syn & känsel",
        d: "M300 160 C330 150 355 140 383 135",
      },
    ],
    ryggmargen: [
      {
        id: "rm-huvud",
        label: "Hjärna ↔ ryggmärg",
        d: "M383 135 C450 125 520 170 580 200 C610 212 640 220 680 230",
        width: 7,
      },
      {
        id: "rm-stam",
        label: "Ryggmärgens längd",
        d: "M480 175 C540 195 600 210 680 230 C760 250 840 275 920 320",
        width: 8,
      },
      {
        id: "rm-ut-fram",
        label: "Ut mot framben",
        d: "M520 195 C515 250 512 320 510 430",
      },
      {
        id: "rm-ut-bak",
        label: "Ut mot bakben",
        d: "M780 265 C790 310 800 355 808 391",
      },
    ],
    kranialnerver: [
      {
        id: "kr-syn",
        label: "Synnerv → öga",
        d: "M360 145 C340 155 320 165 305 175",
      },
      {
        id: "kr-lukt",
        label: "Luktnerv → mule",
        d: "M360 145 C330 170 300 200 280 220",
      },
      {
        id: "kr-ansikte",
        label: "Ansikte / tuggning",
        d: "M360 145 C345 175 335 205 330 235",
      },
      {
        id: "kr-ore",
        label: "Hörsel & balans",
        d: "M370 140 C390 130 405 125 420 120",
      },
      {
        id: "kr-vagus",
        label: "Vagus nedåt i halsen",
        d: "M370 150 C400 180 430 220 460 280 C490 340 520 380 560 400",
        width: 5,
      },
    ],
    spinalnerver: [
      {
        id: "sp-stam",
        label: "Längs kotpelaren",
        d: "M470 170 C540 195 620 220 720 250 C800 275 870 305 930 350",
        width: 6,
      },
      {
        id: "sp-hals",
        label: "Halssegment ut",
        d: "M500 180 L470 230 M520 190 L490 245 M540 198 L515 255",
      },
      {
        id: "sp-bost",
        label: "Bröstsegment ut",
        d: "M600 215 L575 270 M640 225 L620 285 M690 240 L675 300",
      },
      {
        id: "sp-land",
        label: "Länd-/kors ut",
        d: "M760 260 L745 320 M800 275 L790 340 M850 295 L845 360",
      },
    ],
    "plexus-framben": [
      {
        id: "pf-fran-rygg",
        label: "Från halsryggmärg",
        d: "M500 185 C505 230 508 280 512 330",
        width: 6,
      },
      {
        id: "pf-flata",
        label: "Plexus brachialis (fläta)",
        d: "M512 330 C500 360 490 390 505 420 C520 445 535 455 545 470",
        width: 7,
      },
      {
        id: "pf-radial",
        label: "Radialnerv ned i benet",
        d: "M514 430 C508 480 500 530 492 580 C488 610 485 640 482 655",
        width: 5,
      },
      {
        id: "pf-median",
        label: "Medianus / ulnaris",
        d: "M520 435 C530 490 538 545 542 600 C544 625 545 645 546 655",
      },
    ],
    "plexus-bakben": [
      {
        id: "pb-fran-rygg",
        label: "Från länd-/korsrygg",
        d: "M740 250 C760 290 780 330 795 360",
        width: 6,
      },
      {
        id: "pb-flata",
        label: "Plexus lumbosacralis",
        d: "M795 360 C800 375 805 385 808 391",
        width: 7,
      },
      {
        id: "pb-femoral",
        label: "Femoralnerv framåt/ner",
        d: "M800 385 C780 420 760 460 750 510 C742 550 738 590 735 630",
      },
      {
        id: "pb-isch",
        label: "Ischiadicus bakåt/ner",
        d: "M815 395 C835 440 850 490 858 540 C864 580 868 620 870 650",
        width: 5,
      },
    ],
    sympatikus: [
      {
        id: "sy-kedja",
        label: "Gränssträngen längs ryggen",
        d: "M480 200 C540 220 600 245 670 275 C740 305 810 340 880 380",
        width: 6,
      },
      {
        id: "sy-hjarta",
        label: "Till hjärta / lungor",
        d: "M560 235 C555 280 550 320 555 355",
      },
      {
        id: "sy-buk",
        label: "Till bukorgan",
        d: "M680 280 C675 320 670 355 675 385",
      },
      {
        id: "sy-binjure",
        label: "Mot binjureområdet",
        d: "M720 295 C730 330 740 360 755 385",
      },
    ],
    parasympatikus: [
      {
        id: "pa-vagus",
        label: "Vagus från hjärnstam",
        d: "M370 150 C410 175 450 210 490 260 C530 315 570 365 610 400",
        width: 7,
      },
      {
        id: "pa-organ",
        label: "Till hjärta & mag-tarm",
        d: "M520 300 C540 340 580 375 640 400 C690 415 750 420 800 415",
        width: 5,
      },
      {
        id: "pa-sakral",
        label: "Sakrala banor till bäcken",
        d: "M820 280 C830 320 840 360 850 400 C855 430 858 455 860 475",
      },
    ],
  },

  silhouette() {
    return `
      <image
        href="${this.imageSrc}"
        x="0" y="0" width="1280" height="720"
        preserveAspectRatio="xMidYMid meet"
      />`;
  },

  heroMarkup() {
    return `
      <image
        href="${this.imageSrc}"
        x="40" y="10" width="560" height="340"
        preserveAspectRatio="xMidYMid meet"
      />
      <circle class="pulse-dot" cx="220" cy="120" r="7" fill="#2F6F5E"/>
      <circle class="pulse-dot delay" cx="360" cy="125" r="5" fill="#2F6F5E"/>
      <circle class="pulse-dot delay2" cx="290" cy="200" r="5" fill="#c4784a"/>`;
  },

  /** SVG-markup för ett områdes nervbanor */
  pathwaysMarkup(regionId, color) {
    const paths = this.pathways[regionId] || [];
    if (!paths.length) return "";

    const lines = paths
      .map((p, i) => {
        const w = p.width || 4;
        const delay = (i * 0.18).toFixed(2);
        return `
          <g class="pathway-line" data-path="${p.id}">
            <path class="pathway-glow" d="${p.d}" fill="none" stroke="${color}"
                  stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"
                  opacity="0.18"/>
            <path class="pathway-core" d="${p.d}" fill="none" stroke="${color}"
                  stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"
                  stroke-dasharray="14 16" style="animation-delay:${delay}s"/>
            <title>${p.label}</title>
          </g>`;
      })
      .join("");

    const legend = paths
      .map(
        (p, i) => `
        <g class="pathway-legend-item" transform="translate(40, ${48 + i * 34})">
          <line x1="0" y1="0" x2="36" y2="0" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
          <text x="46" y="5" font-family="Outfit,sans-serif" font-size="18" fill="#15201b">${p.label}</text>
        </g>`
      )
      .join("");

    return `
      <g class="pathways-active" data-region="${regionId}">
        ${lines}
        <g class="pathway-legend" opacity="0.92">
          <rect x="24" y="20" width="340" height="${28 + paths.length * 34}" rx="14"
                fill="rgba(244,250,245,0.88)" stroke="rgba(21,32,27,0.1)"/>
          <text x="40" y="44" font-family="Fraunces,Georgia,serif" font-size="17" font-weight="700" fill="#1b3a30">Nervbanor</text>
          ${legend}
        </g>
      </g>`;
  },

  mapWithSpot(spotId, color) {
    const pos = this.hotspots[spotId];
    return `
      <svg viewBox="${this.viewBox}" aria-hidden="true">
        ${this.silhouette()}
        ${this.pathwaysMarkup(spotId, color)}
        ${
          pos
            ? `
          <circle cx="${pos.x}" cy="${pos.y}" r="28" fill="none" stroke="${color}" stroke-width="4" opacity="0.5">
            <animate attributeName="r" values="22;36;22" dur="2.2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7;0.15;0.7" dur="2.2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="${pos.x}" cy="${pos.y}" r="13" fill="${color}" stroke="#f4faf5" stroke-width="3"/>
          <text x="${pos.x}" y="${pos.y - 42}" text-anchor="middle"
                font-family="Outfit,sans-serif" font-size="22" font-weight="600" fill="#15201b">${pos.label}</text>`
            : ""
        }
      </svg>`;
  },
};
