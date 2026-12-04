/**
 * Fyra quiz à 24 frågor. Alternativ blandas vid visning.
 * multi: true = flera rätta svar måste markeras.
 */
(() => {
  const C = (text) => ({ text, correct: true });
  const W = (text) => ({ text, correct: false });

  function Q(q, options, explain, multi = false) {
    return { q, options, explain, multi };
  }

  window.NERVDATA.quizzes = [
    {
      id: "grunder",
      title: "Quiz 1 · Grunder",
      blurb: "CNS, PNS, ANS och basbegrepp — översikten först.",
      questions: [
        Q(
          "Vad ingår i CNS?",
          [C("Hjärna och ryggmärg"), W("Bara kranialnerver"), W("Bara ganglier"), W("Bara plexus")],
          "CNS = hjärna + ryggmärg."
        ),
        Q(
          "Vad tillhör framför allt PNS?",
          [W("Enbart lillhjärnan"), C("Kranial- och spinalnerver utanför CNS"), W("Bara CSF"), W("Bara meninger")],
          "PNS förbinder CNS med kroppen via perifera nerver."
        ),
        Q(
          "Vilken struktur innehåller många reflexbågar?",
          [W("Hovväggen"), C("Ryggmärgen"), W("Binjuremärgen"), W("Manlugg")],
          "Ryggmärgen både leder signaler och hanterar lokala reflexer."
        ),
        Q(
          "Vad gör sympatikus främst?",
          [W("Maximerar digesti i vila"), C("Förbereder kamp/flykt"), W("Bildar CSF"), W("Skapar myelin i CNS")],
          "Sympatikus höjer beredskap: puls, andning, blod till muskler."
        ),
        Q(
          "Vad gör parasympatikus främst?",
          [C("Lugn, återhämtning och matsmältning"), W("Enbart smärtsignalering"), W("Bildar kotpelaren"), W("Styr bara öronen")],
          "Parasympatikus = ‘lugn och ro’ samt digesti."
        ),
        Q(
          "Var sitter plexus brachialis?",
          [W("I korsbenet"), C("I bogområdet till frambenet"), W("I ögonhålan"), W("Under strålbenet bara")],
          "Plexus brachialis försörjer frambenet."
        ),
        Q(
          "Plexus lumbosacralis försörjer främst…",
          [W("Ögonmuskler"), W("Enbart öron"), C("Bakben och bäcken"), W("Luktslemhinnan")],
          "Länd-/korsplexus går till bakben och bäcken."
        ),
        Q(
          "Sensorik går typiskt in till ryggmärgen via…",
          [W("Ventralroten"), C("Dorsalroten"), W("Gallgången"), W("Senfästet")],
          "Dorsal = sensorik in, ventral = motorik ut."
        ),
        Q(
          "Vilken del finjusterar balans och koordination?",
          [C("Lillhjärnan"), W("Hovbrosket"), W("Mankammen"), W("Gallblåsan")],
          "Cerebellum = rörelsekvalitet och balans."
        ),
        Q(
          "Vad är proprioception?",
          [C("Känsel för led-/muskelposition"), W("Produktion av svett"), W("Bildning av urin"), W("Färgseende i mörker")],
          "Positionskänsla är avgörande för koordinerad gång."
        ),
        Q(
          "Vad är myelin mest känt för?",
          [W("Att böja karpus"), C("Att öka ledningshastigheten"), W("Att bilda hovkapsel"), W("Att lagra fett i manen")],
          "Myelin isolerar och snabbar upp impulsledningen."
        ),
        Q(
          "Vad är ett ganglion?",
          [C("Ansamling nervcellskroppar utanför CNS"), W("Ett kotutskott"), W("En ledkapsel"), W("En slemhinna i näsan")],
          "Ganglier ligger i PNS."
        ),
        Q(
          "Afferent betyder…",
          [C("Inåt till CNS (ofta sensorik)"), W("Utåt från CNS"), W("Bara autonomt"), W("Bara i hoven")],
          "Afferent = inåt, efferent = utåt."
        ),
        Q(
          "Efferent betyder…",
          [W("Inåt till CNS"), C("Utåt från CNS (ofta motorik/autonomt)"), W("Bara i CSF"), W("Bara i lillhjärnan")],
          "Efferenta banor går ut från CNS."
        ),
        Q(
          "Vilken kranialnerv är vagus?",
          [W("II"), W("V"), C("X"), W("I")],
          "N. vagus = kranialnerv X."
        ),
        Q(
          "Vad är en synaps?",
          [C("Kontaktpunkt för nervkommunikation"), W("En kotorad"), W("Ett dermatom"), W("En hasled")],
          "Via synapsen överförs signalen till nästa cell."
        ),
        Q(
          "Vad betyder ataxi?",
          [C("Koordinationsstörning / ostadig gång"), W("Enbart feber"), W("Enbart hosta"), W("Ökad aptit")],
          "Ataxi syns ofta som ‘drucken’ eller okoordinerad rörelse."
        ),
        Q(
          "Vilka hör till ANS?",
          [C("Sympatikus"), C("Parasympatikus"), W("Enbart n. radialis"), W("Enbart synnerven")],
          "ANS inkluderar sympatikus och parasympatikus (samt enteriska kopplingar).",
          true
        ),
        Q(
          "Vilka strukturer tillhör CNS?",
          [C("Storhjärnan"), C("Ryggmärgen"), W("Plexus brachialis"), W("N. femoralis")],
          "CNS = hjärnans delar + ryggmärg. Plexus och namngivna bennerver är PNS.",
          true
        ),
        Q(
          "Vad gör hjärnstammen bland annat?",
          [C("Styr vitala autonoma funktioner"), W("Bildar hovbenet"), W("Producerar bara svett"), W("Är samma sak som hoven")],
          "Hjärnstammen är knutpunkt för vitala funktioner och många kranialnerver."
        ),
        Q(
          "Vad är ett dermatom?",
          [C("Hudområde kopplat till en spinalnerv"), W("En muskelbuk"), W("En synaps i CNS"), W("Ett ganglion i binjuren")],
          "Används bl.a. vid neurologisk nivåbedömning."
        ),
        Q(
          "Vilken vätska omger och skyddar CNS?",
          [W("Galla"), C("Cerebrospinalvätska (CSF)"), W("Ledvätska i kotleden bara"), W("Tårvätska")],
          "CSF ger stötdämpning och metabolismstöd kring CNS."
        ),
        Q(
          "Vilka påståenden stämmer om neuronet?",
          [C("Har ofta dendriter som tar emot signaler"), C("Axonet leder impulsen vidare"), W("Det är samma sak som en sena"), W("Det bildar kotkroppen")],
          "Neuron = nervcell med mottagande och ledande delar.",
          true
        ),
        Q(
          "Vilken indelning beskriver viljestyrd skelettmuskulatur bäst?",
          [C("Somatiska nervsystemet"), W("Enbart enteriska systemet"), W("Enbart CSF-cirkulation"), W("Enbart meninger")],
          "Somatiskt = viljestyrd motorik och medveten känsel."
        ),
      ],
    },

    {
      id: "funktion",
      title: "Quiz 2 · Funktion & klinik",
      blurb: "Vad händer i praktiken — banor, skador och tillämpning.",
      questions: [
        Q(
          "Radialnervskada ger typiskt…",
          [C("Svårt att sträcka/stödja frambenet"), W("Bara luktbortfall"), W("Bara dövhet"), W("Enbart diarré")],
          "Radialnerven är kritisk för sträckning och viktbärande fram."
        ),
        Q(
          "Femoralnerven är särskilt viktig för…",
          [W("Ögonlockets blinkning"), C("Knästräckning via quadriceps"), W("Luktsinnet"), W("Öronens rörlighet")],
          "N. femoralis till quadriceps = stå/sträck bak."
        ),
        Q(
          "Vilken nerv fortsätter ofta som tibialis/peroneus?",
          [W("N. olfactorius"), C("N. ischiadicus"), W("N. opticus"), W("N. facialis")],
          "Ischiadicus delar sig distalt i bl.a. tibialis och peroneus."
        ),
        Q(
          "Vagusnerven bidrar starkt till…",
          [C("Parasympatisk styrning av organ"), W("Enbart frambenets sträckning"), W("Enbart hörsel"), W("Bildning av kotutskott")],
          "Vagus = viktig ‘broms’ till hjärta och mag-tarm."
        ),
        Q(
          "Långvarig sympatisk överaktivitet kan…",
          [C("Störa återhämtning och digesti"), W("Alltid förbättra kolikläget"), W("Bilda mer CSF automatiskt"), W("Ta bort behovet av proprioception")],
          "Stressberedskap dämpar ofta matsmältning och återhämtning."
        ),
        Q(
          "Cauda equina består främst av…",
          [C("Nervrötter längst bak"), W("Enbart storhjärnans bark"), W("Enbart ögats lins"), W("Hovväggens lameller")],
          "‘Hästsvansen’ = tofs av rötter efter ryggmärgens avsmalning."
        ),
        Q(
          "Enteriska nervsystemet sitter…",
          [C("I mag-tarmkanalens vägg"), W("Bara i öronen"), W("Bara i hovbenet"), W("Bara i lillhjärnan")],
          "Tarmens lokala nervnätverk samverkar med ANS."
        ),
        Q(
          "Muskelspolar registrerar främst…",
          [C("Muskelns längd/sträckning"), W("Blodets pH i magen"), W("Ljusintensitet"), W("Luktämnen")],
          "Viktiga för proprioception och sträckreflexer."
        ),
        Q(
          "Golgis senorgan känner av…",
          [W("Lukt"), C("Spänning i senan"), W("Färg"), W("Lufttryck i bihålor")],
          "Skyddar mot överbelastning via senspänning."
        ),
        Q(
          "Dropped elbow hos häst kopplas ofta till…",
          [C("N. radialis"), W("N. olfactorius"), W("N. opticus"), W("N. vestibulocochlearis")],
          "Klassisk klinisk koppling till radialnerven."
        ),
        Q(
          "Asymmetriska läppar/ögonlock kan tippa mot påverkan av…",
          [W("N. radialis"), C("N. facialis (VII)"), W("N. femoralis"), W("N. ischiadicus")],
          "Ansiktsnerven styr mimik/ansiktsmuskler."
        ),
        Q(
          "Vilka hör till frambenets viktiga nerver?",
          [C("N. radialis"), C("N. medianus"), W("N. opticus"), W("N. olfactorius")],
          "Radialis + medianus/ulnaris är centrala i frambenet.",
          true
        ),
        Q(
          "Vilka hör till bakbenets nervförsörjning?",
          [C("N. femoralis"), C("N. ischiadicus"), W("N. olfactorius"), W("N. opticus")],
          "Femoralis och ischiadicus (med fortsättningar) är nycklar bak.",
          true
        ),
        Q(
          "Tryck mot ryggmärgen i ländområdet påverkar oftast…",
          [C("Bakdelen mer än huvudet"), W("Bara luktsinnet"), W("Bara synen"), W("Bara öronen")],
          "Nivån avgör vilka segment/nerver som drabbas."
        ),
        Q(
          "Varför är proprioception viktig för equiterapeuter att förstå?",
          [C("Den påverkar koordinerad rörelse och hållning"), W("Den bildar hovkapseln"), W("Den ersätter fodret"), W("Den styr bara pälsfärgen")],
          "Utan bra positionskänsla blir rörelsemönstret osäkert."
        ),
        Q(
          "Parasympatisk tonus stödjs ofta av…",
          [C("Trygghet, tuggning och regelbundenhet"), W("Konstant panik"), W("Total sömnbrist alltid"), W("Att ta bort all fiber")],
          "Lugn miljö och digesti hänger ihop med parasympatikus."
        ),
        Q(
          "Vilken struktur är ‘gränssträngen’?",
          [C("Kedja av sympatiska ganglier längs kotpelaren"), W("En sena i frambenet"), W("En hinna bara runt ögat"), W("Ett dermatom i öronen")],
          "Truncus sympathicus = sympatiska kedjan."
        ),
        Q(
          "Nociception handlar om…",
          [C("Registrering av potentiellt skadliga stimuli"), W("Bildning av myelin"), W("Produktion av CSF"), W("Ögonrörelser")],
          "Smärtrelaterad sensorik — påverkar beteende och hållning."
        ),
        Q(
          "Vilka påståenden stämmer om reflexbågen?",
          [C("Kan gå via ryggmärgen utan att passera cortex först"), C("Ger snabbt automatiskt svar"), W("Finns bara i hoven"), W("Är samma sak som en sena")],
          "Reflexer är snabba kretsar, ofta spinala.",
          true
        ),
        Q(
          "Skada i plexus brachialis kan påverka…",
          [C("Flera frambensnerver samtidigt"), W("Bara luktnerven"), W("Bara synnerven"), W("Bara öronmusklerna")],
          "Plexus = fläta där flera banor samlas innan benet."
        ),
        Q(
          "Ataxi utan tydlig pares tippar mer mot…",
          [C("Koordinations-/banproblem (t.ex. cerebellärt/sensoriskt)"), W("Enbart hullet"), W("Enbart skoning"), W("Enbart mankammsfett")],
          "Ataxi = koordinationsstörning, inte nödvändigtvis kraftlöshet."
        ),
        Q(
          "Vad gör neuromuskulära synapsen?",
          [C("Kopplar motorneuron till muskelcell"), W("Bildar kotkanalen"), W("Producerar galla"), W("Skapar öronvax")],
          "Acetylkolin utlöser typiskt muskelkontraktion där."
        ),
        Q(
          "Varför nämns dermatom i neurologi?",
          [C("För att koppla känselbortfall till nervnivå"), W("För att mäta hullet"), W("För att välja bett"), W("För att välja schampo")],
          "Hudområdets nervförsörjning hjälper lokalisera nivå."
        ),
        Q(
          "Vilken kombination hör till ‘lugn och digesti’?",
          [C("Parasympatikus och vagus"), W("Bara sympatikus och adrenalin"), W("Bara n. radialis"), W("Bara n. opticus")],
          "Vagus/parasympatikus bromsar och stödjer matsmältning."
        ),
      ],
    },

    {
      id: "struktur",
      title: "Quiz 3 · Strukturer & begrepp",
      blurb: "Hjärndelar, hinnor, banor och termer som dyker upp i anatomin.",
      questions: [
        Q(
          "Cerebellum är latin för…",
          [C("Lillhjärnan"), W("Storhjärnan"), W("Ryggmärgen"), W("Hovbenet")],
          "Cerebellum = lillhjärnan."
        ),
        Q(
          "Cerebrum syftar på…",
          [W("Lillhjärnan"), C("Storhjärnan"), W("Cauda equina"), W("Gränssträngen")],
          "Cerebrum = storhjärnan."
        ),
        Q(
          "Medulla spinalis är…",
          [C("Ryggmärgen"), W("Luktnerven"), W("Ansiktsnerven"), W("En sena")],
          "Klassiskt latinskt namn för ryggmärgen."
        ),
        Q(
          "Vilka är hjärn-/ryggmärgshinnor?",
          [C("Dura mater"), C("Pia mater"), W("N. radialis"), W("N. femoralis")],
          "Meningerna inkluderar dura, arachnoidea och pia.",
          true
        ),
        Q(
          "Oligodendrocyter bildar myelin i…",
          [C("CNS"), W("Bara huden"), W("Bara senor"), W("Bara hovväggen")],
          "I PNS är det främst Schwannceller."
        ),
        Q(
          "Schwannceller bildar myelin i…",
          [W("CNS"), C("PNS"), W("Bara i CSF"), W("Bara i ledvätska")],
          "PNS-myelin = Schwann."
        ),
        Q(
          "Ranviersk nod är…",
          [C("Lucka i myelinskidan"), W("Ett ganglion i buken"), W("En kotkropp"), W("Ett ögonlock")],
          "Här ‘hoppar’ impulsledningen framåt."
        ),
        Q(
          "Saltatorisk ledning betyder…",
          [C("Att impulsen hoppar mellan noder längs myeliniserat axon"), W("Att hästen galopperar"), W("Att tarmen står still"), W("Att CSF försvinner")],
          "Myelin + noder = snabbare ledning."
        ),
        Q(
          "En nucleus i CNS är…",
          [C("Ansamling nervcellskroppar inne i CNS"), W("Samma sak som en sena"), W("Enbart en kranialnerv"), W("En hovbroskskada")],
          "Jämför med ganglion utanför CNS."
        ),
        Q(
          "Conus medullaris är…",
          [C("Ryggmärgens avsmalnande slut"), W("Ögats pupill"), W("Örats trumhinna"), W("Näsans slemhinna")],
          "Därefter fortsätter ofta cauda equina-rötter."
        ),
        Q(
          "Vilka hör till hjärnstammen?",
          [C("Pons"), C("Medulla oblongata"), W("Hovväggen"), W("Strålbenet")],
          "Hjärnstammen inkluderar mitthjärna, pons och förlängda märgen.",
          true
        ),
        Q(
          "Blod-hjärnbarriären gör främst att…",
          [C("Passage till nervvävnad regleras/skyddas"), W("Hästen får bättre hullet automatiskt"), W("Hovarna växer snabbare"), W("Öronen rör sig")],
          "Selektiv barriär runt CNS."
        ),
        Q(
          "Aktionspotential är…",
          [C("Elektrisk impuls längs nervcellen"), W("En ledinflammation"), W("En foderstat"), W("En sadelgjord")],
          "Nervimpulsens elektriska ‘fyrning’."
        ),
        Q(
          "Övre motorneuron ligger typiskt…",
          [C("I cortex/hjärnstam och påverkar nedre motorneuron"), W("Bara i hovväggen"), W("Bara i öronbrosket"), W("Bara i manen")],
          "Övre vs nedre motorneuron är viktig neurologisk indelning."
        ),
        Q(
          "Nedre motorneuron går…",
          [C("Från ryggmärg/kranialnervskärna till muskel"), W("Bara mellan två kotor utan synaps"), W("Bara i CSF"), W("Bara i ögat")],
          "Det är den sista länken till skelettmuskeln."
        ),
        Q(
          "Myotom betyder…",
          [C("Muskelgrupp kopplad till en spinalnerv"), W("Hudområde"), W("En hinna"), W("En synapsbara")],
          "Myotom ≈ muskel, dermatom ≈ hud."
        ),
        Q(
          "Plexus betyder ordagrant ungefär…",
          [C("Fläta/nätverk"), W("Benpipa"), W("Sena"), W("Broskskiva")],
          "Nervfläta där banor omgrupperas."
        ),
        Q(
          "Vilka påståenden stämmer om CSF?",
          [C("Ger stötdämpning kring CNS"), C("Bidrar till transport/metabolism"), W("Är densamma som ledvätska i kotleden alltid"), W("Bildas i hovväggen")],
          "CSF omger CNS i sitt eget system.",
          true
        ),
        Q(
          "Mesencephalon är…",
          [C("Mitthjärnan"), W("Lillhjärnan"), W("Cauda equina"), W("Plexus brachialis")],
          "En del av hjärnstammen."
        ),
        Q(
          "Arachnoidea är…",
          [C("En av hjärn-/ryggmärgshinnorna"), W("En kranialnerv"), W("En frambensmuskel"), W("Ett dermatom i svansen")],
          "Spindelvävshinnan mellan dura och pia."
        ),
        Q(
          "Vit substans i ryggmärgen innehåller mest…",
          [C("Ledningsbanor (myeliniserade axon)"), W("Bara cellkroppar"), W("Bara CSF-celler"), W("Bara brosk")],
          "Grå substans = mer cellkroppar/lokala kretsar; vit = banor."
        ),
        Q(
          "Grå substans i ryggmärgen innehåller mest…",
          [C("Nervcellskroppar och lokala kretsar"), W("Bara kotor"), W("Bara hud"), W("Bara hovskor")],
          "Reflexkretsar och omkopplingar sitter här."
        ),
        Q(
          "Pedunklar till cerebellum är…",
          [C("Förbindelsebanor till övriga CNS"), W("Senor i frambenet"), W("Hudveck"), W("Öronmuskler")],
          "Cerebellära pedunklar kopplar lillhjärnan till hjärnstam m.m."
        ),
        Q(
          "Truncus encephali syftar på…",
          [C("Hjärnstammen"), W("Plexus lumbosacralis"), W("N. radialis"), W("Hovbenet")],
          "Latinskt samlingsnamn för hjärnstammen."
        ),
      ],
    },

    {
      id: "nervnamn",
      title: "Quiz 4 · Nervnamn",
      blurb: "Vad är nerven? Placering och funktion bakom namnen.",
      questions: [
        Q(
          "N. olfactorius (I) är…",
          [C("Luktnerven"), W("Synnerven"), W("Vagusnerven"), W("Radialnerven")],
          "I = lukt."
        ),
        Q(
          "N. opticus (II) är…",
          [W("Luktnerven"), C("Synnerven"), W("Ansiktsnerven"), W("Femoralnerven")],
          "II = syn."
        ),
        Q(
          "N. trigeminus (V) är främst…",
          [C("Känsel i huvudet + tuggmotorik"), W("Syn"), W("Lukt"), W("Frambenets sträckning")],
          "Trillingnerven = huvudets stora känselnerv + tugga."
        ),
        Q(
          "N. facialis (VII) styr främst…",
          [C("Ansiktsmimik"), W("Knästräckning"), W("Lukt"), W("Hasens sträckning bak")],
          "VII = ansiktsnerven."
        ),
        Q(
          "N. vestibulocochlearis (VIII) hör till…",
          [C("Hörsel och balans"), W("Tarmmotilitet"), W("Hovtillväxt"), W("Svanslyft bara")],
          "VIII = vestibulocochlearis."
        ),
        Q(
          "N. vagus (X) är…",
          [C("Viktig parasympatisk organ-nerv"), W("Synnerven"), W("Luktnerven"), W("Enbart en hudnerv i örat")],
          "X når hjärta, lungor och mag-tarm."
        ),
        Q(
          "N. hypoglossus (XII) styr…",
          [C("Tungans motorik"), W("Ögonlockets känsel"), W("Frambenets radialfunktion"), W("Hörselbenen")],
          "XII = tunga."
        ),
        Q(
          "N. radialis hör till…",
          [C("Frambenet (sträckning/stöd)"), W("Lukt"), W("Syn"), W("Enbart svansen")],
          "Viktig plexus brachialis-nerv."
        ),
        Q(
          "N. medianus hör till…",
          [C("Frambenet (böjning/känsel distalt)"), W("Synnerven"), W("Luktnerven"), W("Öronmuskeln bara")],
          "Medianus kompletterar frambenets funktion tillsammans med ulnaris m.fl."
        ),
        Q(
          "N. ulnaris hör till…",
          [C("Frambenet (böjning/känsel)"), W("Ögats lins"), W("Binjuremärgen"), W("Luktslemhinnan")],
          "Ulnaris är en namngiven frambensnerv från plexus."
        ),
        Q(
          "N. femoralis hör till…",
          [C("Bakbenet / quadriceps"), W("Synnerven"), W("Ansiktsmimik"), W("Lukt")],
          "Femoralis = knästräckare bak."
        ),
        Q(
          "N. ischiadicus är…",
          [C("Stor bakbensnerv från lumbosakralplexus"), W("Synnerven"), W("Luktnerven"), W("En hinna kring hjärnan")],
          "Ischiadicus fortsätter bl.a. som tibialis/peroneus."
        ),
        Q(
          "N. tibialis är…",
          [C("Fortsättning i bakbenet (mer kaudalt/plantart)"), W("Kranialnerv I"), W("Kranialnerv II"), W("En meninge")],
          "Kommer från ischiadicus-komplexet."
        ),
        Q(
          "N. peroneus (fibularis) är…",
          [C("Fortsättning i bakbenet mer kranialt/dorsalt"), W("Luktnerven"), W("Synnerven"), W("Vagus")],
          "Viktig distalt kring has/digiter tillsammans med tibialis."
        ),
        Q(
          "N. oculomotorius (III) påverkar…",
          [C("Ögonmuskler / ögonrörelser"), W("Knästräckning"), W("Hovväggens lameller"), W("Svansbenet")],
          "III är en ögonmuskelnerv."
        ),
        Q(
          "N. abducens (VI) påverkar…",
          [C("Ögonrörelse (abduktion)"), W("Lukt"), W("Tarmens enteriska plexus direkt"), W("Hovens stråle")],
          "VI = abducens."
        ),
        Q(
          "N. trochlearis (IV) påverkar…",
          [C("Ögonmuskelmotorik"), W("Femoralisfunktion"), W("Radialisfunktion"), W("CSF-produktion i hoven")],
          "IV hör till ögonmuskelnerverna."
        ),
        Q(
          "Vilka är kranialnerver?",
          [C("N. trigeminus"), C("N. vagus"), W("N. radialis"), W("N. femoralis")],
          "Radialis och femoralis är spinalt/plexus-relaterade, inte kranialnerver.",
          true
        ),
        Q(
          "Vilka är typiska frambensnerver?",
          [C("N. radialis"), C("N. ulnaris"), W("N. olfactorius"), W("N. opticus")],
          "Framben: radialis, medianus, ulnaris m.fl.",
          true
        ),
        Q(
          "Vilka är typiska bakbensnerver?",
          [C("N. femoralis"), C("N. ischiadicus"), W("N. facialis"), W("N. vestibulocochlearis")],
          "Bakben: femoralis, ischiadicus (+ tibialis/peroneus).",
          true
        ),
        Q(
          "N. glossopharyngeus (IX) hör främst till…",
          [C("Svalg/sväljning (kranialnerv)"), W("Frambenets sträckning"), W("Hovbenets tillväxt"), W("Manens pigment")],
          "IX arbetar kring svalg tillsammans med närliggande kranialnerver."
        ),
        Q(
          "N. accessorius (XI) kopplas bl.a. till…",
          [C("Vissa hals-/skuldergördelfunktioner"), W("Lukt"), W("Syn"), W("Enbart tarmludd")],
          "XI = accessorius."
        ),
        Q(
          "N. suprascapularis hör till…",
          [C("Bog/frambensområdet (plexus brachialis)"), W("Ögats näthinna"), W("Luktslemhinnan"), W("Enbart cauda equina")],
          "Viktig för bogmuskulatur; klinik kring bog/skulder."
        ),
        Q(
          "Vilken nerv är ‘X’ i kranialnervsnumreringen?",
          [W("Opticus"), W("Trigeminus"), C("Vagus"), W("Hypoglossus")],
          "Kom ihåg: X = vagus."
        ),
      ],
    },
  ];
})();
