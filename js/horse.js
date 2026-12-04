/**
 * Schematisk sidovy, huvud åt vänster. Koordinaterna följer silhuettbilden på 1280 × 720.
 * Anatomiska referenser finns i README.
 */
window.HORSE_SVG = (() => {
  const cervicalCord = "M393 137 C445 145 487 198 527 234 C546 252 563 263 587 262";
  const trunkCord = "M587 262 C662 263 729 246 788 235 C821 230 850 231 875 242";
  const forelimbRoots = "M552 252 C547 271 537 292 525 310 M575 261 C567 280 550 299 525 310";
  const radialNerve = "M525 310 C547 327 555 351 541 374 C537 381 532 384 529 391";
  const medianNerve = "M525 310 C529 339 551 351 552 386 C555 402 553 418 553 437";
  const ulnarNerve = "M525 310 C549 328 566 352 564 381 C564 404 565 425 565 448";
  const palmarNerves = "M553 437 C552 463 539 487 537 524 C537 551 539 577 532 597 C529 603 527 609 524 614";
  const hindlimbRoots = "M798 233 C804 245 813 253 827 257 M837 233 C841 242 838 249 827 257";
  const femoralNerve = "M827 257 C814 274 812 300 815 320 C816 327 817 332 818 337";
  const sciaticNerve = "M827 257 C854 265 877 279 884 302 C890 322 884 337 879 350 C874 364 868 377 869 391";
  const vagusNeck = "M393 137 C402 162 429 190 468 222 C495 249 512 283 528 310";
  const vagusGut = "M528 310 C558 301 583 303 612 311 C649 322 672 335 694 350";
  const vagusHeart = "M528 310 C548 318 562 335 572 347";
  const sympatheticTrunk = "M528 310 C549 287 591 279 642 278 C715 271 772 252 829 251 C850 251 869 256 887 265";
  const sympatheticGut = "M696 272 C702 290 717 302 721 316 C721 331 708 341 694 350";

  return {
    viewBox: "220 35 805 625",
    imageSrc: "img/horse-silhouette.jpg",

    hotspots: {
      hjarnan: { x: 361, y: 111, label: "Hjärna" },
      lillhjarnan: { x: 394, y: 113, label: "Lillhjärna" },
      hjarnstam: { x: 393, y: 137, label: "Hjärnstam" },
      ryggmargen: { x: 622, y: 261, label: "Ryggmärg" },
      "cauda-equina": { x: 896, y: 251, label: "Cauda equina" },
      meninger: { x: 682, y: 255, label: "Hinnor/CSF" },
      kranialnerver: { x: 337, y: 142, label: "Kranialnerver" },
      "n-trigeminus": { x: 366, y: 164, label: "Trigeminus" },
      spinalnerver: { x: 733, y: 276, label: "Spinalnerver" },
      "plexus-framben": { x: 525, y: 310, label: "Plexus fram" },
      "n-radialis": { x: 529, y: 391, label: "Radialis" },
      "n-medianus": { x: 553, y: 437, label: "Medianus/ulnaris" },
      "plexus-bakben": { x: 827, y: 257, label: "Plexus bak" },
      "n-femoralis": { x: 818, y: 337, label: "Femoralis" },
      "n-ischiadicus": { x: 879, y: 350, label: "Ischiadicus" },
      sympatikus: { x: 642, y: 278, label: "Sympatikus" },
      parasympatikus: { x: 468, y: 222, label: "Parasympatikus" },
      enteriska: { x: 694, y: 350, label: "Enteriska systemet" },
      receptorer: { x: 536, y: 474, label: "Receptorer" },
    },

    spinePath: `${cervicalCord} ${trunkCord}`,

    pathways: {
      hjarnan: [
        { id: "hjarnan-sinne", label: "Syninformation från ögat", d: "M321 151 Q337 134 361 111" },
        { id: "hjarnan-lill", label: "Förbindelser med lillhjärnan", d: "M361 111 Q375 100 394 113" },
        { id: "hjarnan-ned", label: "Via hjärnstammen till ryggmärgen", d: `M361 111 Q370 131 393 137 ${cervicalCord}` },
      ],
      ryggmargen: [
        { id: "rm-hals", label: "Ryggmärgen genom halsens kotkanal", d: cervicalCord, width: 6 },
        { id: "rm-stam", label: "Ryggmärgen genom bröst-, länd- och korsregionen", d: trunkCord, width: 6 },
      ],
      kranialnerver: [
        { id: "kr-syn", label: "II · Synnerven från ögat", d: "M321 151 Q333 137 337 142 Q351 135 360 128" },
        { id: "kr-lukt", label: "I · Luktnerven från luktslemhinnan till luktbulben", d: "M305 172 Q312 156 336 145" },
        { id: "kr-ansikte", label: "V · Trigeminus till ansikte och käke", d: "M393 137 Q382 148 366 164 Q330 176 289 205 M366 164 Q351 179 329 192" },
        { id: "kr-ore", label: "VIII · Hörsel- och balansnerven från innerörat", d: "M398 118 Q400 126 393 137" },
        { id: "kr-vagus", label: "X · Vagus genom halsen", d: vagusNeck },
      ],
      spinalnerver: [
        { id: "sp-hals", label: "Exempel på nervgrenar från halssegment", d: "M453 166 Q446 188 465 208 M490 197 Q489 226 510 244 M527 234 Q529 260 516 276" },
        { id: "sp-brost", label: "Exempel på nervgrenar från bröstsegment", d: "M610 262 Q604 287 585 315 M669 255 Q667 288 643 316 M734 243 Q742 254 733 276" },
        { id: "sp-land", label: "Exempel på nervgrenar från länd och kors", d: "M788 235 Q779 250 774 276 M815 232 Q813 251 794 277 M866 239 Q866 262 850 282" },
      ],
      "plexus-framben": [
        { id: "pf-rotter", label: "Rötter från nedre halsen och främre bröstregionen", d: forelimbRoots },
        { id: "pf-radial", label: "Radialis mot triceps och sträckmusklerna", d: radialNerve },
        { id: "pf-median", label: "Medianus och ulnaris mot frambenets böjsida", d: `${medianNerve} ${ulnarNerve}` },
      ],
      "plexus-bakben": [
        { id: "pb-rotter", label: "Rötter från länd- och korsregionen", d: hindlimbRoots },
        { id: "pb-femoral", label: "Femoralis mot lårets framsida", d: femoralNerve },
        { id: "pb-isch", label: "Ischiadicus förbi höften mot bakbenet", d: sciaticNerve },
      ],
      sympatikus: [
        { id: "sy-kedja", label: "Sympatiska gränssträngen längs bröst- och ländrygg", d: sympatheticTrunk, width: 5 },
        { id: "sy-hals", label: "I halsen löper sympatikus tillsammans med vagus", d: vagusNeck },
        { id: "sy-hjarta", label: "Grenar till hjärtat och lungorna", d: "M573 285 Q566 315 572 347 M573 285 Q594 295 608 322" },
        { id: "sy-buk", label: "Via bukens ganglier till tarmen", d: sympatheticGut },
        { id: "sy-binjure", label: "Sympatiska fibrer mot binjuremärgen", d: "M743 266 Q753 272 758 284" },
      ],
      parasympatikus: [
        { id: "pa-vagus", label: "Vagus från hjärnstammen genom halsen", d: vagusNeck, width: 6 },
        { id: "pa-organ", label: "Vagusgrenar till hjärtat och delar av mag-tarmkanalen", d: `${vagusHeart} ${vagusGut}` },
        { id: "pa-sakral", label: "Bäckennerver från korsregionen till bäckenorganen", d: "M858 236 C854 257 858 275 871 289 Q880 300 872 322 M871 289 Q886 294 894 308" },
      ],
      lillhjarnan: [
        { id: "lh-in", label: "Proprioception från ryggmärgen via hjärnstammen", d: `M394 113 Q403 121 393 137 ${cervicalCord}` },
        { id: "lh-ut", label: "Förbindelser med motoriska centra", d: "M394 113 Q373 113 361 111 M394 113 Q386 125 393 137" },
      ],
      hjarnstam: [
        { id: "hs-upp", label: "Förbindelser med storhjärnan och lillhjärnan", d: "M393 137 Q370 131 361 111 M393 137 Q402 123 394 113" },
        { id: "hs-ner", label: "Övergång till ryggmärgen", d: cervicalCord, width: 6 },
        { id: "hs-kranial", label: "Exempel på kranialnerver till huvud och hals", d: `M393 137 Q384 150 366 164 Q335 184 310 201 ${vagusNeck}` },
      ],
      "cauda-equina": [
        { id: "ce-stam", label: "Långa nervrötter i kotkanalen vid ryggmärgens slut", d: "M862 239 C878 242 884 246 896 251 Q909 256 921 265 M862 242 Q884 248 902 259" },
        { id: "ce-bak", label: "Rötter som lämnar kotkanalen mot bäckenet", d: "M886 247 Q889 266 879 280 M904 255 Q907 266 900 287" },
        { id: "ce-svans", label: "Fortsättning i svansens nerver", d: "M921 265 C940 281 951 317 951 352" },
      ],
      meninger: [
        { id: "men-hjarna", label: "Hinnor kring hjärnan och vätskerum under spindelvävshinnan", d: "M339 121 C343 98 362 92 383 98 C403 101 410 120 400 139 C386 159 343 150 339 121 Z" },
        { id: "men-rygg", label: "Hinnor och vätskerum runt ryggmärgen", d: `${cervicalCord} ${trunkCord}`, width: 9 },
      ],
      "n-trigeminus": [
        { id: "tri-stam", label: "Förbindelse med hjärnstammen", d: "M393 137 Q379 147 366 164", width: 5 },
        { id: "tri-ogon", label: "V₁ · Oftalmikus till ögonområdet", d: "M366 164 Q350 148 321 151" },
        { id: "tri-nos", label: "V₂ · Maxillaris till överkäke och nos", d: "M366 164 C333 163 312 190 286 202" },
        { id: "tri-kak", label: "V₃ · Mandibularis till underkäke och tuggmuskler", d: "M366 164 Q357 181 329 193" },
      ],
      "n-radialis": [
        { id: "rad-fran", label: "Från plexus runt överarmen med grenar till triceps", d: `${radialNerve} M549 348 Q568 355 558 370`, width: 5 },
        { id: "rad-ner", label: "Till underarmens karpus- och tåsträckare", d: "M529 391 C519 412 522 441 531 455" },
      ],
      "n-medianus": [
        { id: "mu-median", label: "Medianus på frambenets mediala sida", d: medianNerve, width: 3 },
        { id: "mu-ulnar", label: "Ulnaris mer kaudalt längs underarmen", d: ulnarNerve, width: 3 },
        { id: "mu-ner", label: "Palmara grenar vidare mot kotan och hoven", d: `M565 448 Q557 455 548 469 ${palmarNerves}` },
      ],
      "n-femoralis": [
        { id: "fem-fran", label: "Från ländplexus till quadriceps på lårets framsida", d: `${femoralNerve} Q821 348 813 363`, width: 5 },
        { id: "fem-saph", label: "N. saphenus · känselgren längs bakbenets insida", d: "M815 320 C830 346 819 374 834 413 C839 440 848 464 852 488 C856 515 850 552 848 574" },
      ],
      "n-ischiadicus": [
        { id: "isch-fran", label: "Från lumbosakralplexus bakom höftleden", d: sciaticNerve, width: 5 },
        { id: "isch-tib", label: "Tibialis och dess plantara grenar bakom hasen", d: "M869 391 C873 417 865 433 864 451 C864 469 865 478 863 492 C863 522 854 554 853 577 C851 588 844 600 835 610", width: 3 },
        { id: "isch-fib", label: "Fibularis (peroneus) mot underbenets framsida, med dorsala grenar nedanför hasen", d: "M869 391 C855 405 845 421 846 440 C847 454 849 469 853 489 C854 512 852 545 846 571", width: 3 },
      ],
      enteriska: [
        { id: "ent-lokalt", label: "Exempel på lokala nervnät i tarmväggen", d: "M654 341 C669 324 681 363 694 350 C707 337 720 342 732 357 M654 360 C671 373 683 333 694 350 C706 365 720 368 732 357" },
        { id: "ent-vagus", label: "Parasympatisk påverkan via vagus", d: vagusGut },
        { id: "ent-sym", label: "Sympatisk påverkan via bukganglier", d: sympatheticGut },
      ],
      receptorer: [
        { id: "rec-hud", label: "Exempel på känsel från huden på frambenet", d: "M536 474 C534 451 535 418 540 391 Q545 370 543 350" },
        { id: "rec-muskel", label: "Känsel från muskelspolar i underarmen", d: "M552 412 Q555 381 543 350" },
        { id: "rec-upp", label: "Via perifer nerv och dorsalrot in till ryggmärgen", d: "M543 350 Q532 325 525 310 Q533 272 552 252", width: 5 },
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
              <path d="${p.d}" fill="none" stroke="#f7ead1"
                    stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"
                    opacity="0.78"/>
              <path class="pathway-core" d="${p.d}" fill="none" stroke="${color}"
                    stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"
                    stroke-dasharray="14 16" style="animation-delay:${delay}s"/>
              <title>${p.label}</title>
            </g>`;
        })
        .join("");

      return `<g class="pathways-active" data-region="${regionId}">${lines}</g>`;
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
            <circle cx="${pos.x}" cy="${pos.y}" r="16" fill="${color}" stroke="#ebcf9a" stroke-width="5"/>`
              : ""
          }
        </svg>`;
    },
  };
})();
