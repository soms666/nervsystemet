/**
 * Hästens nervsystem — utbildningsdata (svenska)
 * Pedagogisk översikt för inlärning; förenklad men anatomiskt korrekt.
 */
window.NERVDATA = {
  brand: {
    name: "Hov & Hjärna",
    tagline: "För Cherie",
    intro:
      "Utforska var nerverna sitter, vad de gör och hur signalerna styr rörelse, känsel och inre organ.",
  },

  systems: [
    {
      id: "cns",
      name: "Centrala nervsystemet",
      short: "CNS",
      color: "#2F6F5E",
      summary:
        "Hjärnan och ryggmärgen — kommandocentralen som tolkar sinnesintryck och styr kroppen.",
    },
    {
      id: "pns",
      name: "Perifera nervsystemet",
      short: "PNS",
      color: "#C4784A",
      summary:
        "Kranial- och spinalnerver som förbinder CNS med muskler, hud och organ över hela hästen.",
    },
    {
      id: "ans",
      name: "Autonoma nervsystemet",
      short: "ANS",
      color: "#5B7C99",
      summary:
        "Det omedvetna systemet som reglerar hjärta, andning, matsmältning och stressrespons.",
    },
  ],

  regions: [
    {
      id: "hjarnan",
      name: "Hjärnan",
      latin: "Encephalon",
      system: "cns",
      tier: "core",
      location: "Skyddad i kraniet, bakom ögonen och ovanför svalget.",
      function:
        "Tolkar sinnesintryck, styr medvetna rörelser, balans, inlärning och många automatiska funktioner via hjärnstammen.",
      parts: [
        {
          name: "Storhjärnan",
          detail: "Medvetande, viljestyrda rörelser och association.",
        },
        {
          name: "Lillhjärnan",
          detail: "Koordination, balans och finjustering av rörelser.",
        },
        {
          name: "Hjärnstammen",
          detail: "Andning, hjärtfrekvens och vakenhet — livsviktiga basfunktioner.",
        },
      ],
      learn: [
        "Hästens hjärna är relativt liten i förhållande till kroppsvikten, men mycket effektiv för överlevnad och rörelse.",
        "Lillhjärnan är välutvecklad — viktigt för en art som lever genom snabb, koordinerad rörelse.",
        "Skador i hjärnan kan ge neurologiska symptom som cirkelgång, huvudlutning eller beteendeförändringar.",
      ],
      tip: "Tänk: hjärnan = beslut och finstyrning. Ryggmärgen = snabb förbindelse ut i kroppen.",
      pathways:
        "Från hjärnan går ledningsbanor ner i ryggmärgen och ut i kroppen. Hit kommer också sinnesintryck (syn, känsel) för tolkning.",
    },
    {
      id: "ryggmargen",
      name: "Ryggmärgen",
      latin: "Medulla spinalis",
      system: "cns",
      tier: "core",
      location:
        "Löper i kotkanalen från nacken längs ryggen till korsbenet (sakrum).",
      function:
        "Leder signaler mellan hjärna och kropp. Här finns också reflexbågar som ger snabba, automatiska svar.",
      parts: [
        {
          name: "Halssegment",
          detail: "Nerver till hals, bog och framben.",
        },
        {
          name: "Bröstsegment",
          detail: "Nerver till bål, revbensmuskulatur och delar av sympatiska systemet.",
        },
        {
          name: "Länd-/korssegment",
          detail: "Nerver till bakben, bäcken och svans.",
        },
      ],
      learn: [
        "Vit substans = ledningsbanor. Grå substans = nervcellskroppar och lokala kretsar.",
        "Många reflexer går via ryggmärgen utan att passera hjärnan först — snabbare reaktion.",
        "Tryck mot ryggmärgen (t.ex. vid kotskada) kan ge svaghet eller ataxi i bakdelen.",
      ],
      tip: "Följ ryggraden med blicken: varje segment skickar ut ett par spinalnerver.",
      pathways:
        "Ryggmärgen är ‘motorvägen’ mellan hjärna och kropp. Från den går sidogrenar ut mot framben, bål och bakben.",
    },
    {
      id: "kranialnerver",
      name: "Kranialnerver",
      latin: "Nervi craniales",
      system: "pns",
      tier: "core",
      location:
        "Tolv par nerver som utgår från hjärnan/hjärnstammen och går till huvudet och halsen (vissa längre).",
      function:
        "Styr syn, lukt, känsel i ansikte, tuggning, sväljning, ögonrörelser, balans och delar av parasympatikus.",
      parts: [
        { name: "I Olfactorius", detail: "Lukt." },
        { name: "II Opticus", detail: "Syn." },
        { name: "III–IV–VI", detail: "Ögonmuskler (oculomotorius, trochlearis, abducens)." },
        { name: "V Trigeminus", detail: "Känsel i huvudet + tuggmuskler." },
        { name: "VII Facialis", detail: "Ansiktsmimik." },
        { name: "VIII Vestibulocochlearis", detail: "Hörsel och balans." },
        { name: "IX–XI", detail: "Sväljning, svalg, delar av hals/skuldergördel." },
        { name: "X Vagus", detail: "Parasympatikus till bröst och bukorgan." },
        { name: "XII Hypoglossus", detail: "Tungans motorik." },
      ],
      learn: [
        "Hästen har samma 12 kranialnervspar som andra däggdjur.",
        "Vagusnerven är central för lugn-och-ro: sänker hjärtfrekvens och stödjer matsmältning.",
        "Asymmetri i ansikte eller ögonlock kan tyda på påverkan av en kranialnerv.",
      ],
      tip: "Minns vagus som ‘bromsen’ — parasympatikus via kranialnerv X.",
      pathways:
        "Kranialnerverna strålar från hjärnstammen till öga, mule, käke, öra — och vagus fortsätter långt ner i halsen till organen.",
    },
    {
      id: "spinalnerver",
      name: "Spinalnerver",
      latin: "Nervi spinales",
      system: "pns",
      tier: "core",
      location:
        "Utgår parvis mellan kotorna längs hela ryggraden — från hals till svans.",
      function:
        "Bär sensorisk information in till CNS och motoriska signaler ut till skelettmuskler.",
      parts: [
        {
          name: "Dorsalrot",
          detail: "Sensorik inåt (känsel, smärta, proprioception).",
        },
        {
          name: "Ventralrot",
          detail: "Motorik utåt (muskelkontraktion).",
        },
        {
          name: "Blandad nerv",
          detail: "Efter foramen intervertebrale innehåller nerven både sensoriska och motoriska fibrer.",
        },
      ],
      learn: [
        "Antalet spinalnervspar följer kotpelarens segmentering.",
        "Dermatom = hudområde som en viss spinalnerv försörjer — användbart vid neurologisk undersökning.",
        "Klämda nerver i halsen kan påverka frambenen; i ländryggen mer bakbenen.",
      ],
      tip: "Sensorik in dorsalt, motorik ut ventralt — en klassisk minnesregel.",
      pathways:
        "Längs hela kotpelaren går parvisa nerver ut i ‘sidogrenar’ — som rötter från en stam — till hud och muskler i respektive segment.",
    },
    {
      id: "plexus-framben",
      name: "Plexus brachialis",
      latin: "Plexus brachialis",
      system: "pns",
      tier: "core",
      location:
        "Nätverk av spinalnerver i bog/axelledsområdet som går vidare till frambenet.",
      function:
        "Försörjer frambenets muskler och känsel — avgörande för stöd, böjning och finmotorik i benet.",
      parts: [
        {
          name: "Suprascapularis",
          detail: "Viktig för bogmuskulatur; skada kan ge ‘sweeney’-liknande atrofi.",
        },
        {
          name: "Radialnerven",
          detail: "Sträcker armbåge och karpus; kritisk för viktbärande.",
        },
        {
          name: "Medianus & ulnaris",
          detail: "Böjer karpus/falanger och ger känsel i distala benet.",
        },
      ],
      learn: [
        "Plexus = ‘fläta’ där nervbanor omgrupperas innan de når benet.",
        "Radialnervskada ger ofta ‘dropped elbow’ och oförmåga att sträcka frambenet.",
        "Trauma i bogregionen kan påverka flera nerver samtidigt.",
      ],
      tip: "När frambenet ‘inte lyder’ — tänk plexus och särskilt radialnerven.",
      pathways:
        "Nerver från halsryggmärgen flätas i bogområdet (plexus) och fortsätter som namngivna nerver ner i frambenet — t.ex. radialnerven.",
    },
    {
      id: "plexus-bakben",
      name: "Plexus lumbosacralis",
      latin: "Plexus lumbosacralis",
      system: "pns",
      tier: "core",
      location:
        "Nervfläta i länd- och korsområdet som går till bakben, bäcken och svans.",
      function:
        "Styr bakbenets kraft, proprioception och delar av bäckenfunktion — nyckel för framåtdrift.",
      parts: [
        {
          name: "Femoralnerven",
          detail: "Sträcker knä via quadriceps; viktig för ståreflex.",
        },
        {
          name: "Ischiadicus",
          detail: "Stor nerv till bakbenets bak- och utsida.",
        },
        {
          name: "Tibialis & peroneus",
          detail: "Fortsättningar som styr has och digiter.",
        },
      ],
      learn: [
        "Bakbenets nervförsörjning är kritisk för propulsion och balans.",
        "Ataxi i bakdelen kan ha ursprung i ryggmärg, plexus eller perifera nerver.",
        "Proprioception (led-/muskelkänsla) går via dessa banor — viktigt för koordinerad gång.",
      ],
      tip: "Bakben = kraft. Svaghet eller snubbling bak? Följ banan från ländrygg ut i plexus.",
      pathways:
        "Från länd- och korsrygg går banorna ut i en nervfläta och sedan ner i bakbenet via t.ex. femoralis och ischiadicus.",
    },
    {
      id: "sympatikus",
      name: "Sympatiska systemet",
      latin: "Pars sympathica",
      system: "ans",
      tier: "core",
      location:
        "Kedja av ganglier längs kotpelaren (gränssträngen) plus nerver till organ och blodkärl.",
      function:
        "‘Kamp/flykt’: höjer hjärtfrekvens, vidgar luftrör, omfördelar blod till muskler och dämpar matsmältning.",
      parts: [
        {
          name: "Gränssträngen",
          detail: "Parig kedja av sympatiska ganglier längs ryggraden.",
        },
        {
          name: "Binjuremärg",
          detail: "Frisätter adrenalin/noradrenalin vid stark aktivering.",
        },
        {
          name: "Kärltonus",
          detail: "Reglerar blodkärlens diameter och därmed cirkulationen.",
        },
      ],
      learn: [
        "Aktiveras vid rädsla, smärta, ansträngning och stress.",
        "Långvarig sympatisk överaktivitet kan påverka återhämtning och matsmältning.",
        "Pupillvidgning och svettning är synliga tecken på sympatisk aktivitet.",
      ],
      tip: "Sympatikus = gaspedalen. Bra i akut läge, slitsamt om den står på hela tiden.",
      pathways:
        "En kedja av sympatiska ganglier följer ryggraden (gränssträngen) och skickar grenar till hjärta, lungor, buk och blodkärl.",
    },
    {
      id: "parasympatikus",
      name: "Parasympatiska systemet",
      latin: "Pars parasympathica",
      system: "ans",
      tier: "core",
      location:
        "Främst via vagusnerven (X) och sakrala nerver till bäckenorganen.",
      function:
        "‘Lugn och ro’: sänker hjärtfrekvens, stimulerar matsmältning, saliv och återhämtning.",
      parts: [
        {
          name: "Vagus (X)",
          detail: "Huvudväg till hjärta, lungor och mag-tarmkanal.",
        },
        {
          name: "Sakrala nerver",
          detail: "Påverkar urinblåsa, ändtarm och könsorgan.",
        },
        {
          name: "Enteriska kopplingar",
          detail: "Samverkar med mag-tarmens egna nervnätverk.",
        },
      ],
      learn: [
        "Hästen är en herbivor med stor tarm — parasympatikus är avgörande för digesti.",
        "Trygg miljö, tuggning och regelbundenhet stödjer parasympatisk tonus.",
        "Kolikrisk ökar när matsmältningen störs — nervstyrning är en del av bilden.",
      ],
      tip: "Parasympatikus = broms och matsmältning. Vagus är stjärnspelaren.",
      pathways:
        "Vagusnerven går från hjärnstammen ner genom halsen till hjärta och mag-tarm. Sakrala nerver kompletterar till bäckenorganen.",
    },
    {
      id: "lillhjarnan",
      name: "Lillhjärnan",
      latin: "Cerebellum",
      system: "cns",
      tier: "extra",
      location: "Bakre delen av skallen, bakom storhjärnan och ovanför hjärnstammen.",
      function:
        "Finjusterar rörelser, balans och timing — utan den blir rörelser klumpiga och okoordinerade.",
      parts: [
        { name: "Vermis", detail: "Mediala delen; viktig för bål och hållning." },
        { name: "Hemisfärer", detail: "Mer kopplade till benens finjustering." },
        { name: "Pedunklar", detail: "Förbindelsebanor till hjärnstam och övriga CNS." },
      ],
      learn: [
        "Hästen har välutvecklad lillhjärna — logiskt för en snabb, balanskrävande art.",
        "Cerebellär påverkan ger ofta ataxi utan tydlig pares.",
        "Proprioceptiv information är viktig input till cerebellum.",
      ],
      tip: "Lillhjärna = ‘rörelsekvalitet’, inte själva viljan att röra sig.",
      pathways:
        "Tar emot proprioception och skickar korrigerande signaler via hjärnstam till motoriska banor.",
    },
    {
      id: "hjarnstam",
      name: "Hjärnstammen",
      latin: "Truncus encephali",
      system: "cns",
      tier: "extra",
      location: "Mellan storhjärna/lillhjärna och ryggmärgen — ‘bryggan’ ner i nacken.",
      function:
        "Styr många livsviktiga autonoma funktioner och är utgångspunkt för de flesta kranialnerver.",
      parts: [
        { name: "Mesencephalon", detail: "Mitthjärna — bl.a. ögonrörelser och vakenhetsvägar." },
        { name: "Pons", detail: "Bryggan — kopplingar och flera kranialnervskärnor." },
        { name: "Medulla oblongata", detail: "Förlängda märgen — andning, hjärta, övergång till ryggmärg." },
      ],
      learn: [
        "Skada här kan snabbt bli allvarlig eftersom vitala centra sitter tätt.",
        "Här kopplas många upp- och nedåtgående banor om.",
        "Kranialnerv III–XII har kärnor i eller nära hjärnstammen (I–II mer speciella).",
      ],
      tip: "Hjärnstam = livsviktig knutpunkt + start för många kranialnerver.",
      pathways:
        "Banor fortsätter ner i ryggmärgen; kranialnerver strålar ut till huvud/hals och vagus längre ned.",
    },
    {
      id: "cauda-equina",
      name: "Cauda equina",
      latin: "Cauda equina",
      system: "cns",
      tier: "extra",
      location: "I slutet av ryggmärgen / kors-svansområdet — ‘hästsvansen’ av nervrötter.",
      function:
        "Bundlar av spinalnervrötter som fortsätter efter att ryggmärgen smalnat av; försörjer bakdel och bäcken.",
      parts: [
        { name: "Conus medullaris", detail: "Ryggmärgens avsmalnande slut." },
        { name: "Nervrötter", detail: "Långa rötter som bildar ‘svansen’." },
        { name: "Sakrala segment", detail: "Viktiga för bäckenfunktion och delar av bakben.", },
      ],
      learn: [
        "Namnet betyder bokstavligen hästsvans — ser ut som en tofs av rötter.",
        "Påverkan här kan ge bakdelsneurologi utan skada högre upp i ryggen.",
        "Bra att skilja från mer kranial ryggmärgspåverkan vid undersökning.",
      ],
      tip: "Cauda equina = nervrötter längst bak, inte ‘hela’ ryggmärgen.",
      pathways:
        "Rötterna går ut mot bäcken, svans och bakbenets nervflätor.",
    },
    {
      id: "meninger",
      name: "Hinnor & CSF",
      latin: "Meninges & liquor cerebrospinalis",
      system: "cns",
      tier: "extra",
      location: "Runt hjärna och ryggmärg inne i kranium och kotkanal.",
      function:
        "Skyddar CNS mekaniskt, skapar rum för cerebrospinalvätska och bidrar till stabil miljö för nervvävnaden.",
      parts: [
        { name: "Dura mater", detail: "Yttre, stark hinna." },
        { name: "Arachnoidea & pia", detail: "Mellersta och inre hinnorna." },
        { name: "CSF", detail: "Stötdämpning och transport kring CNS." },
      ],
      learn: [
        "Inflammation i hinnorna (meningit) är allvarligt.",
        "CSF kan analyseras vid neurologisk utredning.",
        "Hinnorna följer både hjärna och ryggmärg.",
      ],
      tip: "Tänk tre lager + vätska som skyddar ‘eltavlan’.",
      pathways:
        "CSF cirkulerar i ventriklar och subaraknoidalrum längs CNS — inte en nervbana, men ett skyddssystem.",
    },
    {
      id: "n-trigeminus",
      name: "N. trigeminus (V)",
      latin: "Nervus trigeminus",
      system: "pns",
      tier: "extra",
      location: "Från hjärnstammen ut i huvudet — tre huvudgrenar till ansikte/käke.",
      function:
        "Huvudsaklig känselnerv i huvudet samt motorik till tuggmuskulatur.",
      parts: [
        { name: "Oftalmikus", detail: "Känsel runt öga/panna." },
        { name: "Maxillaris", detail: "Känsel i överkäke/nosrygg." },
        { name: "Mandibularis", detail: "Underkäke + tuggmuskler." },
      ],
      learn: [
        "Mycket relevant vid huvudets känseltester.",
        "Påverkan kan synas som ändrad känsel eller tuggproblem.",
        "En av de största kranialnerverna.",
      ],
      tip: "Trigeminus = känsel i huvudet + tugga.",
      pathways:
        "Strålar från hjärnstam till öga, nos/överkäke och underkäke/tuggmuskler.",
    },
    {
      id: "n-radialis",
      name: "N. radialis",
      latin: "Nervus radialis",
      system: "pns",
      tier: "extra",
      location: "Från plexus brachialis ner längs frambenet.",
      function:
        "Sträcker armbåge och karpus; avgörande för att frambenet ska kunna bära vikt.",
      parts: [
        { name: "Motorik", detail: "Sträckare i frambenet." },
        { name: "Känsel", detail: "Delar av frambenets hud." },
        { name: "Klinik", detail: "Skada → dropped elbow / svårt att sträcka och stödja." },
      ],
      learn: [
        "En av de viktigaste namngivna nerverna i frambenet kliniskt.",
        "Trauma i bog/överarm kan påverka den.",
        "Hör ihop med plexus brachialis men lärs ofta separat.",
      ],
      tip: "Radial = sträcka och stå på frambenet.",
      pathways:
        "Från halsrygg → plexus → radialnervens bana ner i frambenet.",
    },
    {
      id: "n-medianus",
      name: "N. medianus & ulnaris",
      latin: "Nn. medianus et ulnaris",
      system: "pns",
      tier: "extra",
      location: "Från plexus brachialis längs frambenets mediala/kaudala sida.",
      function:
        "Böjer karpus och digiter samt ger viktig känsel distalt i frambenet.",
      parts: [
        { name: "Medianus", detail: "Böjare och känsel mer medialt/distalt." },
        { name: "Ulnaris", detail: "Böjare och känsel mer kaudalt/lateralt." },
        { name: "Samverkan", detail: "Tillsammans viktiga för finmotorik och skyddskänsel." },
      ],
      learn: [
        "Komplement till radialnerven: böja vs sträcka.",
        "Distal känsel är viktig för hov/ben-medvetenhet.",
        "Skador ger andra mönster än ren radialnervspåverkan.",
      ],
      tip: "Medianus/ulnaris = böja + känsel distalt.",
      pathways:
        "Från plexus ner längs frambenet, mer medialt/kaudalt än radialnerven.",
    },
    {
      id: "n-femoralis",
      name: "N. femoralis",
      latin: "Nervus femoralis",
      system: "pns",
      tier: "extra",
      location: "Från plexus lumbosacralis framåt/medialt i bakbenet.",
      function:
        "Innerverar quadriceps — sträcker knäet och är central för ståreflex bak.",
      parts: [
        { name: "Motorik", detail: "M. quadriceps femoris." },
        { name: "Känsel", detail: "Delar av mediala bakbenet." },
        { name: "Klinik", detail: "Svaghet i knästräckning påverkar stöd bak." },
      ],
      learn: [
        "Mycket viktig när man pratar bakbenets stödjefunktion.",
        "Hör till ländplexus-nivå mer än ren sakral nivå.",
        "Proprioception kring knä/stå är kliniskt relevant.",
      ],
      tip: "Femoralis = knästräckare / stå bak.",
      pathways:
        "Från ländrygg/plexus framåt-nedåt till quadriceps och mediala bakbenet.",
    },
    {
      id: "n-ischiadicus",
      name: "N. ischiadicus",
      latin: "Nervus ischiadicus",
      system: "pns",
      tier: "extra",
      location: "Stor nerv från plexus lumbosacralis till bakbenets bak- och utsida.",
      function:
        "Huvudväg till stora delar av bakbenets motorik och känsel; fortsätter som tibialis/peroneus.",
      parts: [
        { name: "Ischiadicus", detail: "Stamnerven ut från bäckenområdet." },
        { name: "N. tibialis", detail: "Fortsättning mer kaudalt/plantart." },
        { name: "N. peroneus", detail: "Fortsättning mer kranialt/dorsalt mot has/digiter." },
      ],
      learn: [
        "En av de största perifera nerverna.",
        "Påverkan kan ge tydliga bakbensbortfall beroende på nivå.",
        "Bra att kunna koppla till plexus lumbosacralis.",
      ],
      tip: "Ischiadicus = ‘stora bakbensstammen’.",
      pathways:
        "Från länd-/korsplexus bakåt-nedåt i bakbenet och delar sig distalt.",
    },
    {
      id: "enteriska",
      name: "Enteriska systemet",
      latin: "Systema nervosum entericum",
      system: "ans",
      tier: "extra",
      location: "I mag-tarmkanalens vägg — ett eget lokalt nervnätverk.",
      function:
        "Styr mycket av tarmrörelser och lokala mag-tarmfunktioner; samverkar med vagus och sympatikus.",
      parts: [
        { name: "Plexus myentericus", detail: "Mellan muskellager — rörelsemönster." },
        { name: "Plexus submucosus", detail: "Nära slemhinna — sekretion/lokalt flöde." },
        { name: "ANS-länk", detail: "Moduleras av parasympatikus och sympatikus." },
      ],
      learn: [
        "Kallas ibland ‘bukhjärnan’ — kan jobba mycket lokalt.",
        "Hos häst är tarmnervsystemet kliniskt viktigt (motilitet, kolikrisk).",
        "Stress (sympatikus) kan hämma normal digesti.",
      ],
      tip: "Enteriska = tarmens egna nerver + länk till vagus/sympatikus.",
      pathways:
        "Lokala nät i tarmväggen, med input via vagus och sympatiska banor.",
    },
    {
      id: "receptorer",
      name: "Receptorer & känsel",
      latin: "Receptores / sensus",
      system: "pns",
      tier: "extra",
      location: "I hud, muskler, senor, leder, inre organ — startpunkten för sensoriska banor.",
      function:
        "Omvandlar stimuli (tryck, sträckning, smärta, temperatur, position) till nervsignaler in till CNS.",
      parts: [
        { name: "Muskelspolar", detail: "Känner muskellängd — proprioception/reflexer." },
        { name: "Golgis senorgan", detail: "Känner senspänning." },
        { name: "Nociceptorer", detail: "Registrerar potentiellt skadliga stimuli." },
        { name: "Hudreceptorer", detail: "Beröring, tryck, temperatur.", },
      ],
      learn: [
        "Utan bra sensorik blir motoriken osäker — särskilt proprioception.",
        "Smärtsignaler (nociception) påverkar både hållning och beteende.",
        "Sensorik går afferent via dorsalrötter/kranialnerver in till CNS.",
      ],
      tip: "Receptorer = antennerna. Nerverna = kablarna. CNS = tolken.",
      pathways:
        "Från receptor i vävnad via sensorisk nerv in till ryggmärg/hjärnstam och vidare uppåt.",
    },
  ],

  overviewNote:
    "Grundkartan visar huvudindelningen. Slå på Full karta för fler strukturer som ofta ingår i anatomikursen: hjärndelar, hinnor, namngivna nerver, cauda equina, enteriska systemet och receptorer.",

  tour: [
    "hjarnan",
    "lillhjarnan",
    "hjarnstam",
    "ryggmargen",
    "cauda-equina",
    "meninger",
    "kranialnerver",
    "n-trigeminus",
    "spinalnerver",
    "plexus-framben",
    "n-radialis",
    "n-medianus",
    "plexus-bakben",
    "n-femoralis",
    "n-ischiadicus",
    "sympatikus",
    "parasympatikus",
    "enteriska",
    "receptorer",
  ],

  quiz: [
    {
      q: "Vad ingår i det centrala nervsystemet (CNS)?",
      options: [
        "Hjärna och ryggmärg",
        "Endast kranialnerverna",
        "Bara sympatiska ganglier",
        "Endast plexus brachialis",
      ],
      answer: 0,
      explain: "CNS = hjärna + ryggmärg. Allt utanför det tillhör PNS (ANS är en funktionell indelning).",
    },
    {
      q: "Vilken struktur leder signaler mellan hjärna och kropp och innehåller reflexbågar?",
      options: ["Lillhjärnan", "Ryggmärgen", "Plexus brachialis", "Binjuremärgen"],
      answer: 1,
      explain: "Ryggmärgen både leder information och kan ge snabba reflexsvar lokalt.",
    },
    {
      q: "Vilken kranialnerv är särskilt viktig för parasympatisk styrning av organ?",
      options: ["Synnerven (II)", "Trillingnerven (V)", "Vagusnerven (X)", "Luktnerven (I)"],
      answer: 2,
      explain: "Vagus (X) når hjärta, lungor och mag-tarm — central för ‘lugn och ro’.",
    },
    {
      q: "Vad gör det sympatiska nervsystemet främst?",
      options: [
        "Stimulerar matsmältning och vila",
        "Förbereder kroppen för kamp/flykt",
        "Bildar myelin i CNS",
        "Producerar cerebrospinalvätska",
      ],
      answer: 1,
      explain: "Sympatikus höjer beredskap: puls, andning, blod till muskler.",
    },
    {
      q: "Var sitter plexus brachialis?",
      options: [
        "I korsbenet bak",
        "I bog/axelledsområdet till frambenet",
        "Inne i storhjärnan",
        "Endast under hoven",
      ],
      answer: 1,
      explain: "Plexus brachialis är nervflätan som försörjer frambenet.",
    },
    {
      q: "Sensorisk information går typiskt in till ryggmärgen via…",
      options: ["Ventralroten", "Dorsalroten", "Vagusnerven", "Binjuremärgen"],
      answer: 1,
      explain: "Dorsalrot = sensorik in. Ventralrot = motorik ut.",
    },
    {
      q: "Vilken del av hjärnan är särskilt viktig för balans och koordination?",
      options: ["Lillhjärnan", "Luktloben", "Binjuren", "Gränssträngen"],
      answer: 0,
      explain: "Lillhjärnan (cerebellum) finjusterar rörelser och balans.",
    },
    {
      q: "Plexus lumbosacralis försörjer främst…",
      options: ["Ögonmusklerna", "Frambenet", "Bakben och bäcken", "Endast öronen"],
      answer: 2,
      explain: "Länd-/korsplexus går till bakben, bäcken och närliggande strukturer.",
    },
    {
      q: "Vad är proprioception?",
      options: [
        "Känsel för led- och muskelposition",
        "Smärtsignal från huden",
        "Produktion av myelin",
        "Frisättning av adrenalin",
      ],
      answer: 0,
      explain: "Proprioception = kroppens ‘positionskänsla’ — avgörande för koordinerad rörelse.",
    },
    {
      q: "Vilken nerv är kritisk för att sträcka frambenet och bära vikt (skada → ‘dropped elbow’)?",
      options: ["Synnerven", "Radialnerven", "Luktnerven", "Sakrala nerver"],
      answer: 1,
      explain: "Radialnerven sträcker armbåge och karpus; viktig för stöd på frambenet.",
    },
    {
      q: "Vad är skillnaden mellan afferent och efferent nervbana?",
      options: [
        "Afferent = in till CNS, efferent = ut från CNS",
        "Afferent = ut från CNS, efferent = in till CNS",
        "Båda går bara i kranialnerver",
        "De finns bara i sympatikus",
      ],
      answer: 0,
      explain: "Afferent (sensorisk) inåt, efferent (motorisk/autonom) utåt.",
    },
    {
      q: "Vad gör myelin främst?",
      options: [
        "Ökar ledningshastigheten längs nerven",
        "Bildar cerebrospinalvätska",
        "Producerar adrenalin",
        "Böjer lederna",
      ],
      answer: 0,
      explain: "Myelin isolerar axonet så att signalen hoppar snabbare (saltatorisk ledning).",
    },
    {
      q: "Vad är ett ganglion?",
      options: [
        "Ansamling av nervcellskroppar utanför CNS",
        "En del av lillhjärnan",
        "En ledningsbana i storhjärnan",
        "En muskelspole i benet",
      ],
      answer: 0,
      explain: "Ganglier ligger i PNS; i CNS kallas liknande ansamlingar oftare kärnor (nuclei).",
    },
    {
      q: "Vilken struktur bildar den sympatiska ‘kedjan’ längs kotpelaren?",
      options: ["Gränssträngen", "Plexus brachialis", "Synnerven", "Lillhjärnan"],
      answer: 0,
      explain: "Gränssträngen (truncus sympathicus) är den pariga kedjan av sympatiska ganglier.",
    },
    {
      q: "Vad är ett dermatom?",
      options: [
        "Hudområde som främst försörjs av en viss spinalnerv",
        "En reflex i hasleden",
        "Ett ganglion i hjärnstammen",
        "Myelin runt vagusnerven",
      ],
      answer: 0,
      explain: "Dermatomen används bl.a. vid neurologisk undersökning för att lokalisera nivå.",
    },
    {
      q: "Vilken nerv försörjer framför allt tuggmuskulatur och känsel i huvudet?",
      options: [
        "Trillingnerven (V / n. trigeminus)",
        "Vagusnerven (X)",
        "Radialnerven",
        "Femoralnerven",
      ],
      answer: 0,
      explain: "N. trigeminus (V) är stor och viktig för känsel i huvudet samt tuggning.",
    },
    {
      q: "Vad kännetecknar parasympatikus jämfört med sympatikus?",
      options: [
        "Lugn/matsmältning vs kamp/flykt",
        "Bara motorik vs bara känsel",
        "Bara framben vs bara bakben",
        "Bara CNS vs bara PNS",
      ],
      answer: 0,
      explain: "Parasympatikus = vila och digesti; sympatikus = aktivering och stressberedskap.",
    },
    {
      q: "Var ligger typiskt nerverna till bakbenets kraft och proprioception?",
      options: [
        "Plexus lumbosacralis",
        "Plexus brachialis",
        "Enbart i storhjärnan",
        "Endast i ögonhålan",
      ],
      answer: 0,
      explain: "Bakbenets nervfläta utgår från länd-/korsområdet.",
    },
    {
      q: "Vad är en synaps?",
      options: [
        "Kontaktpunkt där nervceller kommunicerar kemiskt/elektriskt",
        "Benämning på hela ryggmärgen",
        "Ett annat namn för hovbenet",
        "En muskelgrupp i bogbladet",
      ],
      answer: 0,
      explain: "Via synapsen överförs signalen oftast med signalsubstanser till nästa cell.",
    },
    {
      q: "Vad betyder ataxi kliniskt hos häst?",
      options: [
        "Koordinationsstörning / ostadig gång",
        "Enbart feber",
        "Enbart hosta",
        "Ökad aptit",
      ],
      answer: 0,
      explain: "Ataxi syns som osäker, ‘drucken’ eller okordinerad rörelse — ofta neurologiskt.",
    },
    {
      q: "Vilken del av hjärnstammen är särskilt kopplad till livsviktiga basfunktioner?",
      options: [
        "Andning, hjärtfrekvens och vakenhet",
        "Enbart luktsinne",
        "Enbart svansrörelser",
        "Enbart hovtillväxt",
      ],
      answer: 0,
      explain: "Hjärnstammen styr många autonoma och vitala funktioner.",
    },
    {
      q: "Vad är cerebrospinalvätska (CSF) mest känd för?",
      options: [
        "Att skydda och ‘bära upp’ CNS samt transportera ämnen",
        "Att böja frambenet",
        "Att bilda hovkapseln",
        "Att lagra fett i mankammen",
      ],
      answer: 0,
      explain: "CSF omger hjärna och ryggmärg, ger stötdämpning och metabolismstöd.",
    },
    {
      q: "Vilken nerv är särskilt viktig för ståreflex/sträckning av knä via quadriceps?",
      options: ["Femoralnerven", "Synnerven", "Luktnerven", "Ansiktsnerven"],
      answer: 0,
      explain: "N. femoralis innerverar m. quadriceps — central för att sträcka knäet.",
    },
    {
      q: "Vad är enteriska nervsystemet?",
      options: [
        "Mag-tarmkanalens ‘egna’ nervnätverk",
        "Bara nerverna till öronen",
        "Enbart myelin i CNS",
        "Plexus i frambenet",
      ],
      answer: 0,
      explain: "Enteriska systemet styr mycket av tarmrörelser lokalt och samverkar med ANS.",
    },
  ],

  glossary: [
    {
      term: "Neuron",
      def: "Nervcell som tar emot, bearbetar och skickar elektriska/kemiska signaler.",
    },
    {
      term: "Dendrit",
      def: "Utskott på nervcellen som oftast tar emot signaler från andra celler.",
    },
    {
      term: "Axon",
      def: "Långt utskott som leder nervimpulsen bort från cellkroppen mot synapsen.",
    },
    {
      term: "Synaps",
      def: "Kontaktpunkt där en nervcell kommunicerar med en annan cell via signalsubstanser.",
    },
    {
      term: "Neurotransmittor",
      def: "Signalsubstans i synapsen (t.ex. acetylkolin, noradrenalin, GABA).",
    },
    {
      term: "Myelin",
      def: "Isolerande skikt runt många nervfibrer som ökar ledningshastigheten.",
    },
    {
      term: "Schwanncell",
      def: "Gliacell i PNS som bildar myelin runt perifera nervfibrer.",
    },
    {
      term: "Oligodendrocyt",
      def: "Gliacell i CNS som bildar myelin runt flera axon samtidigt.",
    },
    {
      term: "Ganglion",
      def: "Ansamling av nervcellskroppar utanför CNS.",
    },
    {
      term: "Nucleus (kärna)",
      def: "Ansamling av nervcellskroppar inne i CNS.",
    },
    {
      term: "Afferent",
      def: "Inåtgående bana — sensorisk information till CNS.",
    },
    {
      term: "Efferent",
      def: "Utåtgående bana — motoriska/autonoma signaler från CNS.",
    },
    {
      term: "Somatiskt nervsystem",
      def: "Den del som styr viljestyrda skelettmuskler och medveten känsel.",
    },
    {
      term: "Autonoma nervsystemet (ANS)",
      def: "Omedveten styrning av inre organ, körtlar och glatt muskulatur.",
    },
    {
      term: "Sympatikus",
      def: "ANS-del för kamp/flykt: höjer beredskap, puls och muskelblodflöde.",
    },
    {
      term: "Parasympatikus",
      def: "ANS-del för lugn och digesti: sänker puls och stimulerar matsmältning.",
    },
    {
      term: "Enteriska nervsystemet",
      def: "Mag-tarmens lokala nervnätverk; samverkar nära med vagus och sympatikus.",
    },
    {
      term: "Proprioception",
      def: "Känsel för led- och muskelposition — ‘var är benet i rummet?’",
    },
    {
      term: "Nociception",
      def: "Nervsystemets registrering av potentiellt skadliga stimuli (smärtrelaterat).",
    },
    {
      term: "Ataxi",
      def: "Koordinationsstörning; hästen verkar ostadig eller ‘drucken’ i gången.",
    },
    {
      term: "Pares / paralys",
      def: "Pares = nedsatt kraft. Paralys = förlust av viljestyrd rörelse.",
    },
    {
      term: "Reflexbåge",
      def: "Snabb nervkrets (ofta via ryggmärgen) som ger automatiskt svar på stimuli.",
    },
    {
      term: "Dermatom",
      def: "Hudområde som främst försörjs av en viss spinalnerv.",
    },
    {
      term: "Myotom",
      def: "Muskelgrupp som främst innerveras av en viss spinalnerv.",
    },
    {
      term: "Dorsalrot",
      def: "Sensorisk rot in till ryggmärgen (känsel, smärta, proprioception).",
    },
    {
      term: "Ventralrot",
      def: "Motorisk rot ut från ryggmärgen till skelettmuskler.",
    },
    {
      term: "Plexus",
      def: "Nervfläta där spinalnerver omgrupperas innan de når en kroppsdel.",
    },
    {
      term: "Plexus brachialis",
      def: "Nervfläta i bogområdet som försörjer frambenet.",
    },
    {
      term: "Plexus lumbosacralis",
      def: "Nervfläta i länd-/korsområdet som försörjer bakben och bäcken.",
    },
    {
      term: "N. radialis",
      def: "Viktig frambensnerv för sträckning av armbåge/karpus och viktbärande.",
    },
    {
      term: "N. femoralis",
      def: "Bakbensnerv till bl.a. quadriceps; viktig för knästräckning och ståreflex.",
    },
    {
      term: "N. ischiadicus",
      def: "Stor nerv till bakbenets bak-/utsida; fortsätter som tibialis/peroneus.",
    },
    {
      term: "N. vagus (X)",
      def: "Kranialnerv med stor parasympatisk roll till hjärta, lungor och mag-tarm.",
    },
    {
      term: "N. trigeminus (V)",
      def: "Trillingnerven — känsel i huvudet och motorik till tuggmuskulatur.",
    },
    {
      term: "N. facialis (VII)",
      def: "Ansiktsnerven — mimik/ansiktsmuskler; skada kan ge asymmetriska läppar/ögonlock.",
    },
    {
      term: "Cerebellum",
      def: "Lillhjärnan — koordination, balans och finjustering av rörelser.",
    },
    {
      term: "Cerebrum",
      def: "Storhjärnan — medvetande, viljestyrda rörelser och högre bearbetning.",
    },
    {
      term: "Hjärnstam",
      def: "Förbinder hjärna och ryggmärg; styr många vitala autonoma funktioner.",
    },
    {
      term: "Medulla spinalis",
      def: "Ryggmärgen — ledningsväg och centrum för många reflexer.",
    },
    {
      term: "Gränssträngen",
      def: "Truncus sympathicus — parig kedja av sympatiska ganglier längs kotpelaren.",
    },
    {
      term: "Cerebrospinalvätska (CSF)",
      def: "Vätska runt CNS som ger stötdämpning och bidrar till transport/metabolism.",
    },
    {
      term: "Blod-hjärnbarriären",
      def: "Selektiv barriär som skyddar CNS genom att reglera vad som når nervvävnaden.",
    },
    {
      term: "Aktionspotential",
      def: "Elektrisk impuls som fortplantar sig längs axonet när nervcellen ‘avfyras’.",
    },
    {
      term: "Saltatorisk ledning",
      def: "Snabb impulsledning som ‘hoppar’ mellan ranvierska noder längs myeliniserade axon.",
    },
    {
      term: "Ranviersk nod",
      def: "Lucka i myelinskidan där aktionspotentialen förstärks/återskapas.",
    },
    {
      term: "Muskelspole",
      def: "Proprioceptor i muskeln som känner av längd/sträckning och deltar i reflexer.",
    },
    {
      term: "Golgis senorgan",
      def: "Receptor i senan som känner av spänning och skyddar mot överbelastning.",
    },
    {
      term: "Neuromuskulär synaps",
      def: "Kontakt mellan motorneuron och muskelcell; acetylkolin utlöser kontraktion.",
    },
    {
      term: "Övre / nedre motorneuron",
      def: "Övre: från cortex/hjärnstam. Nedre: från ryggmärg/kranialnervskärna till muskel.",
    },
    {
      term: "Menings / hinnor",
      def: "Hjärn- och ryggmärgshinnor (dura, arachnoidea, pia) som skyddar CNS.",
    },
  ],
};
