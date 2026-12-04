# AGENTS.md — Hov & Hjärna (handoff)

Handoff för agent som tar över arbetet med webappen **Hov & Hjärna**: interaktiv inlärning av hästens nervsystem, gjord till **Cherie** (pluggar equiterapeut / anatomi).

---

## Snabbstart

| Sak | Värde |
|---|---|
| Lokal källkod (denna workspace) | `hastens-nervsystem/` under `IaC-oas-cacheloader` |
| Publik GitHub-repo | https://github.com/soms666/nervsystemet |
| Live-URL (GitHub Pages) | https://soms666.github.io/nervsystemet/ |
| Stack | Statisk HTML/CSS/JS — ingen build-step |
| Språk i UI | Svenska |

**Lokalt:** öppna `index.html` eller `python3 -m http.server` i mappen.

**Deploy:** kopiera innehållet i `hastens-nervsystem/` till `soms666/nervsystemet` (`main`, root) och pusha. Pages är redan påslaget (`branch: main`, `path: /`).

```bash
REPO=$(mktemp -d)/nervsystemet
git clone https://github.com/soms666/nervsystemet.git "$REPO"
rsync -a --delete --exclude '.git' --exclude 'preview-*' ./hastens-nervsystem/ "$REPO/"
cd "$REPO" && git add -A && git commit -m "…" && git push origin main
```

Obs: workspace-repot `IaC-oas-cacheloader` är **inte** samma sak som Pages-repot. Ändringar syns inte live förrän de pushats till `nervsystemet`.

---

## Syfte & mottagare

- Personlig studieapp till Cherie (equiterapeututbildning).
- Fokus: nervsystemets anatomi — placering, funktion, nervbanor, begrepp, quiz.
- Pedagogisk översikt (inte klinisk atlas / diagnosverktyg). Footer: *Älskar dig Cherie / din man.*

---

## Filstruktur

```
hastens-nervsystem/
  index.html          # Shell + paneler (hero, explore, tour, quiz, glossary)
  css/styles.css      # Designsystem + layout
  js/data.js          # Regioner, system, tour-ordning, glossary, overviewNote
  js/horse.js         # Silhuettbild, hotspot-koordinater, SVG-nervbanor
  js/quizzes.js       # 4 quiz × 24 frågor (NERVDATA.quizzes)
  js/app.js           # Navigation, karta, tour, quiz-UI, glossary
  img/
    horse-silhouette.jpg   # Anatomikarta (sidovy)
    horse-editorial.jpg    # Hero full-bleed foto
  AGENTS.md
  README.md
```

Scriptordning i `index.html`: `horse.js` → `data.js` → `quizzes.js` → `app.js`.

---

## Arkitektur (kort)

- En SPA-lik panelväxling via `data-panel` / `data-nav` (ingen router).
- Anatomikarta: SVG med `<image>` av silhuetten + lager `#nervePathways` + `#hotspots`.
- Vid klick på region: visa detaljtext + animerade nervbanor från `HORSE_SVG.pathways`.
- Kartnivå: **Grund** (`tier: "core"`) vs **Full karta** (`tier: "extra"`).
- Filter: CNS / PNS / ANS.
- Guidad tur: `NERVDATA.tour` (19 steg i full uppsättning).
- Quiz: välj ett av fyra quiz; alternativ **shufflas** vid varje fråga; stöd för `multi: true`.

### Datamodell (region)

```js
{
  id, name, latin, system: "cns"|"pns"|"ans",
  tier: "core"|"extra",
  location, function, parts[], learn[], tip, pathways // text
}
```

Hotspots + path SVG måste finnas i `horse.js` med **samma `id`**.

### Quizmodell

```js
{
  q, explain, multi?: boolean,
  options: [{ text, correct: boolean }, ...]
}
```

Fyra quiz i `quizzes.js`:

1. `grunder` — CNS/PNS/ANS bas  
2. `funktion` — klinik / tillämpning  
3. `struktur` — hinnor, termer, hjärndelar  
4. `nervnamn` — namngivna nerver  

Varje quiz: **24 frågor**, ca **3 flerval** (`multi: true`). Alla frågetexter ska vara unika över alla quiz.

---

## Designlägen & historik (viktigt)

Användaren har starka åsikter om heron:

1. ~~Grön boll + klumpig SVG-silhuett~~ — ogillades  
2. ~~Barnslig blinkande cartoon-häst~~ — ogillades kraftigt (“för barn”)  
3. **Nuvarande:** elegant editorial full-bleed foto (`horse-editorial.jpg`) + mörk scrim + lugn typografi  

**Gör inte om heron till cute/cartoon utan explicit önskemål.** Anatomikartan får gärna behålla den enkla silhuetten — den är funktionell.

Brand: **Hov & Hjärna**. Dedikation: Cherie. Footer-kärlekstext ska vara kvar.

Färger/typsnitt: Fraunces + Outfit; moss/skog + sten/varm foam; copper accent sparsamt.

---

## Hotspot-kalibrering

Silhuetten `img/horse-silhouette.jpg` är **1280×720**, häst ungefär bbox x≈260–986. Koordinater i `horse.js` är pixelbaserade i den viewBoxen. Om bilden byts: kalibrera om hotspots (PIL/pixel-scan har använts tidigare) och uppdatera `pathways` SVG-paths.

---

## Vad som redan är “klart nog”

- 19 klickbara regioner (8 core + 11 extra) med banor  
- Tour, glossary (~50 begrepp), 4×24 quiz  
- Pages live  
- Hero i editorial-stil  

## Rimliga nästa steg (om användaren ber)

- Fler namngivna nerver / mer detalj i karta (utan att överfylla — använd `tier`)  
- Flashcards-läge  
- “Favoriter” / senast studerade  
- Bättre mobil-UX för full karta (många labels)  
- Tillgänglighet: fokusordningar, aria på quiz multi  
- Synka alltid lokal `hastens-nervsystem/` → `nervsystemet` vid release  
- Eventuellt flytta appen till eget git-repo (nu lever källan i ett IaC-workspace)

## Undvik

- Att committa/pusha till Scania IaC-repot av misstag som om det vore appen  
- Att återinföra barnslig maskot utan att fråga  
- Att hårdkoda quiz-längd `8` — allt ska läsa `questions.length`  
- Duplicerade region-`id` i `data.js` (har hänt med `parasympatikus` tidigare)

---

## Snabbfelsökning

| Problem | Kolla |
|---|---|
| Live visar gammalt | Hard refresh; Pages build status; att push gick till `nervsystemet` |
| Hotspot utan effekt | `id` saknas i `horse.hotspots` / `pathways` |
| Quiz tomt | `quizzes.js` laddas efter `data.js`; `NERVDATA.quizzes` finns |
| Flerval funkar inte | `multi: true` + minst 2 `correct: true`; användaren måste trycka **Kontrollera** |
| Översiktsnot dubblas | `mountHorseArt` ska bara injicera `.rail-overview` om den inte finns |

---

## Ton mot användaren

- Svenska, kort och konkret.  
- Cherie är mottagaren; användaren (maken) är beställaren.  
- Visa live-URL efter deploy.  

*Senast uppdaterad: 2026-12-04 — handoff efter hero-omgörning, utökad karta och 4 quiz.*
