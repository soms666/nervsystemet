window.NERVDATA.anatomy = {
  innervation: [
    { group: "front", nerve: "N. suprascapularis", muscle: "M. supraspinatus och m. infraspinatus", movement: "Stabiliserar bogleden", region: "plexus-framben" },
    { group: "front", nerve: "N. axillaris", muscle: "M. deltoideus", movement: "Böjer bogleden", region: "plexus-framben" },
    { group: "front", nerve: "N. musculocutaneus", muscle: "M. biceps brachii och m. brachialis", movement: "Böjer armbågen", region: "plexus-framben" },
    { group: "front", nerve: "N. radialis", muscle: "M. triceps brachii", movement: "Sträcker armbågen", region: "n-radialis" },
    { group: "front", nerve: "N. radialis", muscle: "M. extensor carpi radialis", movement: "Sträcker karpus", region: "n-radialis" },
    { group: "front", nerve: "N. medianus", muscle: "M. flexor carpi radialis", movement: "Böjer karpus", region: "n-medianus" },
    { group: "front", nerve: "N. ulnaris", muscle: "M. flexor carpi ulnaris", movement: "Böjer karpus", region: "n-medianus" },
    { group: "hind", nerve: "N. gluteus cranialis", muscle: "M. gluteus medius", movement: "Sträcker höftleden", region: "plexus-bakben" },
    { group: "hind", nerve: "N. femoralis", muscle: "M. quadriceps femoris", movement: "Sträcker bakknät", region: "n-femoralis" },
    { group: "hind", nerve: "N. obturatorius", muscle: "M. adductor och m. gracilis", movement: "För bakbenet mot kroppens mittlinje", region: "plexus-bakben" },
    { group: "hind", nerve: "N. ischiadicus", muscle: "M. semitendinosus", movement: "Bidrar till höftsträckning", region: "n-ischiadicus" },
    { group: "hind", nerve: "N. tibialis", muscle: "M. gastrocnemius", movement: "Sträcker hasen", region: "n-ischiadicus" },
    { group: "hind", nerve: "N. fibularis communis", muscle: "M. tibialis cranialis", movement: "Böjer hasen", region: "n-ischiadicus" },
  ],

  cordParts: [
    { id: "white", name: "Vit substans", explanation: "Ligger runt den grå substansen. Här går bland annat uppåtgående banor med sensorisk information och nedåtgående banor som påverkar motoriken." },
    { id: "gray", name: "Grå substans", explanation: "Den fjärilsformade delen innehåller nervcellskroppar och lokala kretsar. Dorsalhorn tar emot sensorisk information. Motorneuron till skelettmuskler finns i ventralhorn." },
    { id: "dorsal", name: "Dorsalrot", explanation: "Sensoriska (afferenta) fibrer leder in mot ryggmärgen via dorsalroten." },
    { id: "ganglion", name: "Spinalganglion", explanation: "Förtjockningen i dorsalroten innehåller de sensoriska neuronens cellkroppar. Själva signalen fortsätter in till ryggmärgen längs nervfibern." },
    { id: "ventral", name: "Ventralrot", explanation: "Efferenta fibrer lämnar ryggmärgen via ventralroten. Dit hör axon från motorneuron som aktiverar skelettmuskler." },
    { id: "mixed", name: "Spinalnerv", explanation: "Dorsalroten och ventralroten förenas till en kort blandad spinalnerv. Den innehåller både sensoriska och motoriska fibrer." },
    { id: "branches", name: "Nervgrenar", explanation: "Efter föreningen delar sig spinalnerven i en dorsal och en ventral gren. Båda är blandade. De ventrala grenarna bildar bland annat nervflätorna till benen." },
  ],

  cordQuestions: [
    { question: "Var finns cellkroppen för en sensorisk nervfiber från huden?", answer: "ganglion" },
    { question: "Vilken rot leder signalen från ett motorneuron ut ur ryggmärgen?", answer: "ventral" },
    { question: "Vad bildas där dorsalroten och ventralroten förenas?", answer: "mixed" },
  ],

  landmarkCrops: {
    front: { viewBox: [289, 266, 280, 543], label: "Närbild av hästens frampart" },
    hind: { viewBox: [632, 402, 256, 398], label: "Närbild av hästens bakben" },
  },

  landmarks: [
    {
      id: "manke", group: "front", x: 470, y: 318, name: "Manken",
      prompt: "Vilka delar av kotpelaren bygger upp mankens kontur?",
      answer: "Manken ligger vid övergången mellan hals och rygg. De långa tornutskotten på de främre bröstkotorna formar konturen.",
    },
    {
      id: "bogspets", group: "front", x: 354, y: 449, name: "Bogspetsen",
      prompt: "Vilket ben tillhör landmärket, och vilken led ligger intill?",
      answer: "Bogspetsen motsvarar området över överarmsbenets stora knöl (tuberculum majus), vid bogledens framsida.",
    },
    {
      id: "armbage", group: "front", x: 452, y: 517, name: "Armbågsspetsen",
      prompt: "Vilken muskel fäster här och vilken nerv försörjer den?",
      answer: "Armbågsspetsen är olecranon på armbågsbenet (ulna). Triceps fäster här, sträcker armbågen och innerveras av n. radialis.",
    },
    {
      id: "karpus", group: "front", x: 425, y: 632, name: "Karpus",
      prompt: "Vilka bendelar ligger ovanför och nedanför karpus, och vilken nerv försörjer m. extensor carpi radialis?",
      answer: "Karpus ligger mellan underarmen och mellanhandsbenen. N. radialis försörjer m. extensor carpi radialis, som sträcker karpus.",
    },
    {
      id: "framkota", group: "front", x: 442, y: 736, name: "Framkotan",
      prompt: "Vilka ben möts i kotleden?",
      answer: "Frambenets kotled ligger där det tredje mellanhandsbenet (metacarpus III) möter kotbenet (falang I). På baksidan finns de proximala sesambenen.",
    },
    {
      id: "bakkna", group: "hind", x: 717, y: 495, name: "Bakknät",
      prompt: "Vilken muskelgrupp sträcker leden och vilken nerv innerverar den?",
      answer: "Bakknät ligger mellan lårbenet och skenbenet och omfattar bland annat knäskålen. Quadriceps sträcker knäleden och innerveras av n. femoralis.",
    },
    {
      id: "has", group: "hind", x: 818, y: 600, name: "Hasen",
      prompt: "Vilken muskel sträcker hasen via den gemensamma hälsenan?",
      answer: "Hasen är tarsus. M. gastrocnemius sträcker hasen via den gemensamma hälsenan och innerveras av n. tibialis.",
    },
    {
      id: "bakkota", group: "hind", x: 810, y: 723, name: "Bakkotan",
      prompt: "Vilket långt ben ligger direkt ovanför kotleden på bakbenet?",
      answer: "Det tredje mellanfotsbenet (metatarsus III) ligger direkt ovanför bakbenets kotled. Nedanför leden ligger kotbenet (falang I).",
    },
  ],
};
