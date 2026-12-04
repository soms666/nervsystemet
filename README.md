# Hov & Hjärna

Studieapp för Cherie med en interaktiv karta över hästens nervsystem, 19 steg i den guidade turen, fyra quiz med 24 frågor vardera och en sökbar ordlista. Besvarade quizfrågor sparas på enheten. Efter varje quiz går det att repetera de missade frågorna.

Under **Öva** kan du hitta områden på hästen, sätta signalsteg i rätt ordning, repetera begrepp med minneskort och jämföra nerver och strukturer. Minneskorten sparar repetitionsdatum på enheten.

**Fördjupning i anatomi** kopplar nerver till muskler och rörelser, visar ryggmärgen i ett interaktivt tvärsnitt och låter dig öva på landmärken på ett hästfoto. Fördjupningen utgår från de offentliga beskrivningarna av anatomi och Neurologi 1. [Campus Nyköpings equiterapeututbildning](https://www.campusnykoping.se/yrkeshogskola/equiterapeut/)

[Öppna Hov & Hjärna](https://soms666.github.io/nervsystemet/)

## Öppna som app på mobilen

- **iPhone.** Öppna sidan i Safari, välj **Dela → Lägg till på hemskärmen** och aktivera **Öppna som webbapp** om alternativet visas. Starta från ikonen på hemskärmen. [Apples guide](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios)
- **Android.** Öppna sidan i Chrome och välj **Installera och skapa genväg → Installera** i menyn. Starta från appikonen. [Chromes guide](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=sv-SE)

## Kör lokalt

Öppna `index.html` direkt eller kör följande från repots rot.

```bash
python3 -m http.server 8080
```

[Öppna den lokala appen](http://localhost:8080). Kör `node tests/content.test.js` för att kontrollera kartans kopplingar, quizets struktur och övningsinnehållet.

Med appen öppen i Playwright CLI testar `playwright-cli run-code --filename tests/map.browser.js` alla markörer och banor mot silhuettens pixlar samt kartan på mobil- och datorbredd.

`playwright-cli run-code --filename tests/practice.browser.js` testar övningarnas mobilflöden, rättning, minneskortens sparade repetition och layouten vid flera skärmbredder.

`playwright-cli run-code --filename tests/anatomy.browser.js` testar de tre fördjupningarna på mobil- och datorbredd.

GitHub Pages publicerar repots rot från `main`.

## Källor till kartan och övningarna

- Hästens nervsystem och neurologiska begrepp. [MSD Veterinary Manual](https://www.msdvetmanual.com/horse-owners/brain-spinal-cord-and-nerve-disorders-of-horses/parts-of-the-nervous-system-in-horses), [Nervsystemet i sidovy](https://www.msdvetmanual.com/multimedia/image/nervous-system-horse), [Neurologisk undersökning](https://www.msdvetmanual.com/nervous-system/the-neurologic-examination/the-neurologic-examination-of-animals)
- Kranialnerver, framben och bakben. [University of Minnesota, huvud](https://pressbooks.umn.edu/largeanimalanatomy/chapter/neck-head/), [framben](https://pressbooks.umn.edu/largeanimalanatomy/chapter/thoracic-limb-forelimb/), [bakben](https://pressbooks.umn.edu/largeanimalanatomy/chapter/pelvic-limb/)
- Nervvävnad, myelin och proprioception. [OpenStax, Nervous Tissue](https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue), [University of Minnesota, Overview of Somatosensation](https://pressbooks.umn.edu/sensationandperception/chapter/overview-of-somatosensation/)
- Reflexer, sensorik och autonom reglering i **Följ signalen**. [OpenStax, Motor Responses](https://openstax.org/books/anatomy-and-physiology/pages/14-3-motor-responses), [Central Processing](https://openstax.org/books/anatomy-and-physiology/pages/14-2-central-processing), [Autonomic Reflexes](https://openstax.org/books/anatomy-and-physiology-2e/pages/15-2-autonomic-reflexes-and-homeostasis)
- Ryggmärgens tvärsnitt, nervrötter och hästens halssegment. [OpenStax, The Central Nervous System](https://openstax.org/books/anatomy-and-physiology/pages/13-2-the-central-nervous-system), [Veterinary Anatomy of Domestic Animals](https://shop.thieme.de/api/media-proxy?url=https%3A%2F%2Fnginx%2Fmedia%2F5f%2F74%2F43%2F1653309199%2F9783132429345_musterseite.pdf#page=5)
- Anatomiska landmärken och förhållandet till rörelseapparaten. [University of Minnesota, frambenets landmärken](https://open.lib.umn.edu/largeanimalsurgery/chapter/palpation-anatomy/), [bakbenets anatomi](https://open.lib.umn.edu/largeanimalanatomy/chapter/pelvic-limb/). Helkroppsfoto av Karlyne. Originalfilen visas med närbilder i appen. [Avenger – Westphalian horse](https://commons.wikimedia.org/wiki/File:Avenger_-_Westphalian_horse.jpg) · [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/)
