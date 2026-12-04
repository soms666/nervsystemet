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
      title: "Grunder",
      blurb: "Nervsystemets indelning, signaler och grundfunktioner.",
      questions: [
        Q(
          "Vad ingår i det centrala nervsystemet (CNS)?",
          [C("Hjärnan och ryggmärgen"), W("Hjärnan och kranialnerverna"), W("Ryggmärgen och spinalnerverna"), W("Ryggmärgen och de perifera ganglierna")],
          "Hjärnan och ryggmärgen bildar CNS. Spinalnerverna och de flesta kranialnerverna hör till PNS."
        ),
        Q(
          "Vilket par består av strukturer i det perifera nervsystemet (PNS)?",
          [W("Ryggmärgen och lillhjärnan"), C("Ett spinalganglion och en spinalnerv"), W("Hjärnstammen och en spinalnerv"), W("Lillhjärnan och ett spinalganglion")],
          "Spinalganglier och spinalnerver ligger utanför hjärnan och ryggmärgen."
        ),
        Q(
          "Var kopplas det centrala ledet i en spinal reflex om?",
          [W("I storhjärnans bark"), C("I ryggmärgen"), W("I lillhjärnan"), W("I ett spinalganglion")],
          "Ryggmärgen kan koppla sensorisk information till ett motoriskt svar innan signalen når hjärnbarken."
        ),
        Q(
          "Vilken kombination passar bäst för ett sympatiskt påslag?",
          [W("Lägre puls och ökad tarmmotorik"), C("Högre puls och minskad tarmmotorik"), W("Lägre puls och vidgade pupiller"), W("Högre puls och sammandragna pupiller")],
          "Sympatikus ökar kroppens beredskap. Det kan höja pulsen och dämpa aktiviteten i mag-tarmkanalen."
        ),
        Q(
          "Vilka effekter förknippas med parasympatikus i vila?",
          [C("Lägre puls och ökad tarmmotorik"), W("Högre puls och minskad tarmmotorik"), W("Högre puls och vidgade pupiller"), W("Lägre puls och minskad tarmmotorik")],
          "Parasympatiska signaler kan bromsa hjärtat och stimulera rörelser i mag-tarmkanalen."
        ),
        Q(
          "Vilket område får sin nervförsörjning från plexus brachialis?",
          [W("Svalget"), C("Frambenet"), W("Bakbenet"), W("Svansen")],
          "Plexus brachialis är nervflätan vid bogen som ger upphov till flera frambensnerver."
        ),
        Q(
          "Plexus lumbosacralis försörjer främst…",
          [W("Ögonmuskler"), W("Enbart öron"), C("Bakben och bäcken"), W("Luktslemhinnan")],
          "Länd-/korsplexus går till bakben och bäcken."
        ),
        Q(
          "Vilken rot leder känselinformation in till ryggmärgen?",
          [W("Ventralroten"), C("Dorsalroten"), W("Båda rötterna"), W("Varken dorsal- eller ventralroten")],
          "Dorsalroten leder sensoriska signaler in till ryggmärgen. Ventralroten leder efferenta signaler ut."
        ),
        Q(
          "Vilken hjärndel finjusterar rörelsernas timing, kraft och precision?",
          [C("Lillhjärnan"), W("Hypotalamus"), W("Luktbulben"), W("Hippocampus")],
          "Lillhjärnan jämför planerad rörelse med information om hur rörelsen faktiskt utförs."
        ),
        Q(
          "När hästen känner var benet befinner sig utan att titta använder den främst…",
          [C("Proprioception"), W("Nociception"), W("Temperaturkänsel"), W("Luktsinne")],
          "Proprioception ger information om kroppens och ledernas läge och rörelse."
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
          "Vilka är de två autonoma delsystem som ofta jämförs vid stress och vila?",
          [C("Sympatikus"), C("Parasympatikus"), W("Somatisk motorik"), W("Somatisk sensorik")],
          "Sympatikus och parasympatikus reglerar många av samma organ. Tarmens enteriska nervsystem kan också arbeta självständigt.",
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
          [W("En muskelgrupp knuten till ett ryggmärgssegment"), C("Ett hudområde knutet till ett ryggmärgssegment"), W("En ansamling nervcellskroppar i ryggmärgen"), W("En lucka mellan två myelinsegment")],
          "Dermatom beskriver hudens segmentella känsel. Myotom beskriver musklernas segmentella nervförsörjning."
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
      title: "Funktion och tillämpning",
      blurb: "Koppla nerver och nervbanor till rörelse, känsel och reflexer.",
      questions: [
        Q(
          "Vilken funktion kan försämras vid en skada högt upp på n. radialis?",
          [C("Att sträcka armbågen"), W("Att böja armbågen med biceps"), W("Att sträcka knäleden i bakbenet"), W("Att föra bakbenet in mot kroppen")],
          "N. radialis försörjer bland annat triceps, som sträcker armbågen och hjälper frambenet att bära vikt."
        ),
        Q(
          "Vilken rörelse är n. femoralis särskilt viktig för?",
          [W("Böjning av hasen"), C("Sträckning av bakbenets knäled"), W("Böjning av bakbenets knäled"), W("Sträckning av frambenets armbåge")],
          "N. femoralis försörjer quadriceps, som sträcker bakbenets knäled."
        ),
        Q(
          "Vilken nerv delar upp sig i n. tibialis och n. fibularis communis?",
          [W("N. femoralis"), C("N. ischiadicus"), W("N. obturatorius"), W("N. gluteus cranialis")],
          "N. ischiadicus förgrenar sig i n. tibialis och n. fibularis communis, även kallad n. peroneus communis."
        ),
        Q(
          "Vagusnerven bidrar starkt till…",
          [C("Parasympatisk styrning av organ"), W("Enbart frambenets sträckning"), W("Enbart hörsel"), W("Bildning av kotutskott")],
          "Vagus = viktig ‘broms’ till hjärta och mag-tarm."
        ),
        Q(
          "Under ett akut stresspåslag dämpas tarmens rörelser. Vilket delsystem bidrar till effekten?",
          [C("Sympatikus"), W("Parasympatikus"), W("Somatiska motorneuronen till frambenet"), W("Sensoriska banor från lillhjärnan")],
          "Sympatikus prioriterar beredskap och kan hämma tarmmotiliteten."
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
          "Vilken förändring registrerar en muskelspole direkt?",
          [C("Muskelns längd och hur snabbt den förändras"), W("Kraften som överförs genom senan"), W("Trycket som utövas mot huden"), W("Temperaturen i muskeln")],
          "Muskelspolar signalerar muskellängd och förändringar i längden. Det bidrar till positionskänslan och sträckreflexen."
        ),
        Q(
          "Vilken signal förmedlar Golgis senorgan?",
          [W("Muskelns längd"), C("Spänningen i övergången mellan muskel och sena"), W("Ledens rotationsriktning"), W("Tryck i huden")],
          "Golgis senorgan registrerar kraften som muskeln överför till senan och ger återkoppling till nervsystemet."
        ),
        Q(
          "Vilken nerv styr en stor del av armbågens böjmuskulatur, till exempel biceps?",
          [C("N. musculocutaneus"), W("N. radialis"), W("N. medianus"), W("N. ulnaris")],
          "N. musculocutaneus försörjer bland annat biceps brachii och brachialis, som böjer armbågen."
        ),
        Q(
          "Vilken nerv leder den motoriska signalen som sluter ögonlocket?",
          [W("N. trigeminus (V)"), C("N. facialis (VII)"), W("N. opticus (II)"), W("N. abducens (VI)")],
          "N. facialis aktiverar muskeln som sluter ögonlocket. Trigeminus förmedlar bland annat känsel från ansiktet."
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
          "Vilken signal passerar ländryggmärgen på väg upp mot hjärnan?",
          [C("Beröring från bakbenets hud"), W("Ljus från näthinnan"), W("Ljud från innerörat"), W("Beröring från mulen")],
          "Känselsignaler från bakbenet går in i ryggmärgen och kan sedan ledas upp till hjärnan."
        ),
        Q(
          "Varför är proprioception viktig för equiterapeuter att förstå?",
          [C("Den påverkar koordinerad rörelse och hållning"), W("Den bildar hovkapseln"), W("Den ersätter fodret"), W("Den styr bara pälsfärgen")],
          "Utan bra positionskänsla blir rörelsemönstret osäkert."
        ),
        Q(
          "Vilken nerv förmedlar parasympatiska signaler som kan sänka hjärtfrekvensen?",
          [C("N. vagus"), W("N. phrenicus"), W("N. trigeminus"), W("N. hypoglossus")],
          "Parasympatiska fibrer i vagusnerven påverkar bland annat cellerna som styr hjärtats frekvens."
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
          "Vad skiljer ataxi från pares?",
          [C("Ataxi gäller koordination, pares gäller muskelkraft"), W("Ataxi gäller muskelkraft, pares gäller koordination"), W("Ataxi gäller endast balansorganet, pares endast ryggmärgen"), W("Båda orden betyder minskad muskelkraft")],
          "Ataxi är bristande koordination. Pares betyder nedsatt förmåga att aktivera muskler. De kan förekomma tillsammans."
        ),
        Q(
          "Vad gör neuromuskulära synapsen?",
          [C("Kopplar motorneuron till muskelcell"), W("Bildar kotkanalen"), W("Producerar galla"), W("Skapar öronvax")],
          "Acetylkolin utlöser typiskt muskelkontraktion där."
        ),
        Q(
          "Varför är dermatom viktiga för att förstå känselbortfall?",
          [C("De kopplar hudområden till ryggmärgssegment"), W("De kopplar skelettmuskler till senfästen"), W("De anger var motoriska ändplattor ligger"), W("De visar vilka hudområden som saknar känselnerver")],
          "Mönstret av förändrad känsel kan ge ledtrådar om vilka nervrötter eller segment som berörs. Angränsande dermatom överlappar."
        ),
        Q(
          "Vilken del av nervsystemet samordnar lokala rörelser i tarmväggen?",
          [C("Det enteriska nervsystemet"), W("Lillhjärnan"), W("Somatiska motorneuronen"), W("Det vestibulära systemet")],
          "Enteriska nervkretsar kan driva lokala reflexer i tarmen och påverkas av sympatiska och parasympatiska signaler."
        ),
      ],
    },

    {
      id: "struktur",
      title: "Strukturer och begrepp",
      blurb: "Hjärnans delar, hinnor och nervvävnadens uppbyggnad.",
      questions: [
        Q(
          "Vilken struktur heter cerebellum på latin?",
          [C("Lillhjärnan"), W("Storhjärnan"), W("Hjärnstammen"), W("Ryggmärgen")],
          "Cerebellum är lillhjärnan, som bland annat finjusterar rörelse och balans."
        ),
        Q(
          "Cerebrum syftar på…",
          [W("Lillhjärnan"), C("Storhjärnan"), W("Cauda equina"), W("Gränssträngen")],
          "Cerebrum = storhjärnan."
        ),
        Q(
          "Vilken struktur heter medulla spinalis?",
          [C("Ryggmärgen"), W("Förlängda märgen"), W("Mitthjärnan"), W("Storhjärnan")],
          "Medulla spinalis är ryggmärgen. Medulla oblongata är förlängda märgen i hjärnstammen."
        ),
        Q(
          "Vilka av följande strukturer är hjärn- och ryggmärgshinnor?",
          [C("Dura mater"), C("Pia mater"), W("Medulla oblongata"), W("Corpus callosum")],
          "De tre hinnorna heter dura mater, arachnoidea och pia mater.",
          true
        ),
        Q(
          "Vilken celltyp bildar myelin runt axon i CNS?",
          [C("Oligodendrocyter"), W("Schwannceller"), W("Mikroglia"), W("Sensoriska neuron")],
          "Oligodendrocyter myeliniserar axon i CNS. I PNS sköter Schwannceller den uppgiften."
        ),
        Q(
          "Schwannceller bildar myelin i…",
          [W("CNS"), C("PNS"), W("Bara i CSF"), W("Bara i ledvätska")],
          "PNS-myelin = Schwann."
        ),
        Q(
          "Vad är en Ranviersk nod?",
          [C("Ett mellanrum mellan två myelinsegment längs ett axon"), W("En förgrening av en dendrit"), W("En grupp nervcellskroppar i ryggmärgen"), W("Mellanrummet mellan två celler i en synaps")],
          "Vid noden ligger axonmembranet fritt från myelin och aktionspotentialen kan återbildas där."
        ),
        Q(
          "Var återbildas aktionspotentialen vid saltatorisk impulsledning?",
          [C("Vid Ranviers noder"), W("Under varje myelinskida"), W("I nervcellens kärna"), W("I synapsklyftan")],
          "Signalen sprids snabbt under myelinet och aktionspotentialen återbildas vid nästa Ranvierska nod."
        ),
        Q(
          "En nucleus i CNS är…",
          [C("Ansamling nervcellskroppar inne i CNS"), W("Samma sak som en sena"), W("Enbart en kranialnerv"), W("En hovbroskskada")],
          "Jämför med ganglion utanför CNS."
        ),
        Q(
          "Conus medullaris är…",
          [C("Ryggmärgens avsmalnande slut"), W("Ögats pupill"), W("Örats trumhinna"), W("Näsans slemhinna")],
          "Nervrötter fortsätter i kotkanalen efter ryggmärgens slut och bildar cauda equina."
        ),
        Q(
          "Vilka av de här strukturerna ingår i hjärnstammen?",
          [C("Pons"), C("Medulla oblongata"), W("Lillhjärnan"), W("Storhjärnans bark")],
          "Hjärnstammen består av mitthjärnan, pons och medulla oblongata.",
          true
        ),
        Q(
          "Vilken uppgift har blod-hjärnbarriären?",
          [C("Reglera vilka ämnen som passerar från blodet till hjärnvävnaden"), W("Avlägsna myelin från skadade perifera nerver"), W("Leda nervimpulser mellan hjärnhalvorna"), W("Bilda nya nervcellskroppar i ryggmärgen")],
          "Barriären reglerar utbytet med blodet och hjälper till att hålla hjärnans kemiska miljö stabil."
        ),
        Q(
          "Vad är en aktionspotential i ett axon?",
          [C("En kort elektrisk förändring i cellmembranet som kan fortledas"), W("Frisättningen av en signalsubstans i synapsklyftan"), W("En stadig spänningsskillnad i vila"), W("En lucka mellan två myelinsegment")],
          "Aktionspotentialen är den elektriska impulsen. När den når en kemisk synaps kan den utlösa frisättning av signalsubstans."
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
          [C("Muskelgrupp kopplad till en spinalnerv"), W("Hudområde"), W("En hinna"), W("En kontakt mellan två nervceller")],
          "Myotom ≈ muskel, dermatom ≈ hud."
        ),
        Q(
          "Plexus betyder ordagrant ungefär…",
          [C("Fläta/nätverk"), W("Benpipa"), W("Sena"), W("Broskskiva")],
          "Nervfläta där banor omgrupperas."
        ),
        Q(
          "Vilka påståenden stämmer om cerebrospinalvätskan (CSF)?",
          [C("Den ger stötdämpning kring hjärnan och ryggmärgen"), C("Den finns mellan arachnoidea och pia mater"), W("Den är en del av myelinskidan"), W("Den finns normalt inuti perifera ganglier som en egen vätskeficka")],
          "CSF finns bland annat i subaraknoidalrummet mellan arachnoidea och pia mater.",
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
          "Vilka strukturer förbinder lillhjärnan med hjärnstammen?",
          [C("De cerebellära pedunklarna"), W("Corpus callosum"), W("Spinalnervernas dorsalrötter"), W("Cauda equina")],
          "Lillhjärnans pedunklar är nervfiberbanor mellan lillhjärnan och hjärnstammen."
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
      title: "Nervnamn",
      blurb: "Känn igen kranialnerver och nerver i fram- och bakben.",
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
          "Vilken kombination beskriver n. trigeminus (V)?",
          [C("Ansiktskänsel och tuggmotorik"), W("Ansiktsmimik och blinkning"), W("Hörsel och balans"), W("Syn och pupillförträngning")],
          "Trigeminus förmedlar känsel från stora delar av huvudet. Dess underkäksgren försörjer också tuggmusklerna."
        ),
        Q(
          "Vilken uppgift hör till n. facialis (VII)?",
          [C("Att röra läpparna"), W("Att känna beröring på mulen"), W("Att aktivera tuggmuskeln masseter"), W("Att dra tungan bakåt")],
          "Facialis styr mimisk muskulatur, bland annat muskler som rör läpparna."
        ),
        Q(
          "N. vestibulocochlearis (VIII) hör till…",
          [C("Hörsel och balans"), W("Tarmmotilitet"), W("Hovtillväxt"), W("Svanslyft bara")],
          "VIII = vestibulocochlearis."
        ),
        Q(
          "Vilken nerv bär parasympatiska fibrer till organ i både bröst- och bukhålan?",
          [C("N. vagus"), W("N. glossopharyngeus"), W("N. oculomotorius"), W("N. facialis")],
          "Vagus når bland annat hjärta, lungor och delar av mag-tarmkanalen."
        ),
        Q(
          "N. hypoglossus (XII) styr…",
          [C("Tungans motorik"), W("Ögonlockets känsel"), W("Frambenets radialfunktion"), W("Hörselbenen")],
          "XII = tunga."
        ),
        Q(
          "Vilket nervplexus ger upphov till n. radialis?",
          [C("Plexus brachialis"), W("Plexus lumbosacralis"), W("Plexus myentericus"), W("Plexus submucosus")],
          "N. radialis utgår från plexus brachialis och försörjer sträckmuskler i frambenet."
        ),
        Q(
          "Vilken av följande nerver förmedlar känsel från frambenets distala, palmara sida?",
          [C("N. medianus"), W("N. femoralis"), W("N. obturatorius"), W("N. gluteus cranialis")],
          "N. medianus bidrar via sina grenar till känselförsörjningen på frambenets palmara sida."
        ),
        Q(
          "N. ulnaris hör till…",
          [C("Frambenet (böjning/känsel)"), W("Ögats lins"), W("Binjuremärgen"), W("Luktslemhinnan")],
          "Ulnaris är en namngiven frambensnerv från plexus."
        ),
        Q(
          "Vilken nerv förmedlar motoriska signaler till quadriceps?",
          [C("N. femoralis"), W("N. ischiadicus"), W("N. obturatorius"), W("N. gluteus caudalis")],
          "N. femoralis aktiverar quadriceps, som sträcker bakbenets knäled."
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
          "Vilket namn är synonymt med n. fibularis communis?",
          [C("N. peroneus communis"), W("N. tibialis"), W("N. saphenus"), W("N. obturatorius")],
          "Fibularis och peroneus är två namn för samma nerv, en gren av n. ischiadicus."
        ),
        Q(
          "Vilken kranialnerv styr flertalet yttre ögonmuskler och förmedlar parasympatiska signaler till pupillen?",
          [C("N. oculomotorius (III)"), W("N. trochlearis (IV)"), W("N. abducens (VI)"), W("N. opticus (II)")],
          "N. oculomotorius styr flera av ögats rörelsemuskler och leder signaler för pupillens sammandragning."
        ),
        Q(
          "Vilken kranialnerv aktiverar m. rectus lateralis, som för ögat utåt?",
          [C("N. abducens (VI)"), W("N. trochlearis (IV)"), W("N. facialis (VII)"), W("N. oculomotorius (III)")],
          "N. abducens försörjer bland annat m. rectus lateralis, som vrider ögat bort från nosens mittlinje."
        ),
        Q(
          "Vilken kranialnerv försörjer den dorsala sneda ögonmuskeln?",
          [C("N. trochlearis (IV)"), W("N. oculomotorius (III)"), W("N. abducens (VI)"), W("N. opticus (II)")],
          "N. trochlearis styr m. obliquus dorsalis. Oculomotorius och abducens styr andra yttre ögonmuskler."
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
          "Vilken nerv försörjer flera av musklerna som för bakbenet in mot kroppens mittlinje?",
          [C("N. obturatorius"), W("N. femoralis"), W("N. tibialis"), W("N. fibularis communis")],
          "N. obturatorius försörjer flera adduktorer på lårets insida. De för benet in mot kroppens mittlinje."
        ),
      ],
    },
  ];
})();
