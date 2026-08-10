import type { Lesson } from '../types'

export const CATEGORIES = [
  'Vetenskap',
  'Historia',
  'Språk',
  'Ekonomi',
  'Psykologi',
  'Teknik',
] as const

export const lessons: Lesson[] = [
  {
    id: 'sci-1',
    category: 'Vetenskap',
    title: 'Varför himlen är blå',
    hook: 'Solljus är egentligen vitt. Så varför ser himlen blå ut?',
    body: 'Jordens atmosfär sprider kortare ljusvågor (blått) mycket mer än längre vågor (rött), ett fenomen som kallas Rayleighspridning. Blått ljus studsar runt i alla riktningar och når dina ögon från hela himlen.',
    funFact: 'Vid solnedgång passerar ljuset genom mer atmosfär, så det mesta blå ljuset sprids bort innan det når dig — därav de röda/orangea färgerna.',
    quiz: {
      question: 'Varför är himlen blå och inte till exempel grön?',
      options: [
        { text: 'Blått ljus har kortast våglängd av de synliga färgerna och sprids mest', correct: true },
        { text: 'Havet reflekterar blått ljus upp mot himlen', correct: false },
        { text: 'Ozonlagret är blått', correct: false },
      ],
    },
  },
  {
    id: 'sci-2',
    category: 'Vetenskap',
    title: 'Din kropp byter ut sig själv',
    hook: 'Nästan ingen cell i din kropp är samma som för tio år sedan.',
    body: 'De flesta av kroppens celler ersätts kontinuerligt. Röda blodkroppar lever ca 4 månader, hudceller ca 2-4 veckor, medan vissa hjärnceller kan finnas kvar hela livet.',
    funFact: 'Skelettet ditt byts ut i sin helhet ungefär vart tionde år.',
    quiz: {
      question: 'Vilka celler byts normalt INTE ut under ditt liv?',
      options: [
        { text: 'Vissa neuroner i hjärnan', correct: true },
        { text: 'Röda blodkroppar', correct: false },
        { text: 'Hudceller', correct: false },
      ],
    },
  },
  {
    id: 'hist-1',
    category: 'Historia',
    title: 'Det kortaste kriget någonsin',
    hook: 'Ett krig som var slut innan de flesta soldater hann ladda om.',
    body: 'Anglo-Zanzibar-kriget 1896 varade mellan 38 och 45 minuter. Storbritannien bombarderade sultanens palats efter en tronföljdstvist, och sultanen kapitulerade nästan omedelbart.',
    funFact: 'Kriget är officiellt registrerat i Guinness rekordbok som det kortaste i historien.',
    quiz: {
      question: 'Ungefär hur länge varade Anglo-Zanzibar-kriget?',
      options: [
        { text: 'Under en timme', correct: true },
        { text: 'En vecka', correct: false },
        { text: 'Tre dagar', correct: false },
      ],
    },
  },
  {
    id: 'hist-2',
    category: 'Historia',
    title: 'Pyramiderna är äldre än du tror',
    hook: 'Cleopatra levde närmare månlandningen i tid än byggandet av pyramiderna.',
    body: 'Cheopspyramiden byggdes ca 2560 f.Kr. Cleopatra föddes ca 69 f.Kr. — det är nästan 2500 år emellan, medan det bara är drygt 2000 år mellan Cleopatra och idag.',
    funFact: 'Det gör tidsspannet mellan pyramiderna och Cleopatra större än mellan Cleopatra och oss.',
    quiz: {
      question: 'Vad ligger tidsmässigt närmast Cleopatras liv?',
      options: [
        { text: 'Månlandningen 1969', correct: true },
        { text: 'Byggandet av Cheopspyramiden', correct: false },
        { text: 'Båda lika nära', correct: false },
      ],
    },
  },
  {
    id: 'lang-1',
    category: 'Språk',
    title: 'Ordet "OK" kommer ifrån...',
    hook: 'Ett av världens mest använda ord började som ett skämt.',
    body: '"OK" tros komma från 1830-talets amerikanska trend att medvetet felstava förkortningar som skämt — "oll korrect" istället för "all correct".',
    funFact: '"OK" är idag ett av de mest igenkända orden på jorden, oavsett språk.',
    quiz: {
      question: 'Vad stod "OK" troligen ursprungligen för?',
      options: [
        { text: 'En medveten felstavning av "all correct"', correct: true },
        { text: 'Initialerna på en amerikansk president', correct: false },
        { text: 'En militär kod', correct: false },
      ],
    },
  },
  {
    id: 'lang-2',
    category: 'Språk',
    title: 'Ett språk utan ord för "vänster" och "höger"',
    hook: 'Vissa folk navigerar bara med väderstreck — även inomhus.',
    body: 'Guugu Yimithirr-talare i Australien använder norr/söder/öster/väster istället för vänster/höger, även för kroppsdelar. Det gör talarna extremt skickliga på att alltid veta vart de är vända.',
    funFact: 'Forskning visar att detta faktiskt formar hur talarna tänker rumsligt jämfört med svensk- eller engelsktalande.',
    quiz: {
      question: 'Hur beskriver Guugu Yimithirr-talare riktningar?',
      options: [
        { text: 'Med väderstreck som norr och söder', correct: true },
        { text: 'Med vänster och höger som svenska', correct: false },
        { text: 'De pekar bara', correct: false },
      ],
    },
  },
  {
    id: 'econ-1',
    category: 'Ekonomi',
    title: 'Varför inflation känns värre än den är',
    hook: 'Din hjärna hatar prisökningar mer än den gillar löneökningar.',
    body: 'Förlustaversion gör att en prisökning på 5% känns värre än vad en löneökning på 5% känns bra — även om de tar ut varandra ekonomiskt. Det gör att inflation upplevs som extra smärtsamt.',
    funFact: 'Detta är samma psykologiska bias som gör att vi hatar att förlora 100 kr mer än vi gillar att vinna 100 kr.',
    quiz: {
      question: 'Vad kallas fenomenet att förluster känns värre än vinster känns bra?',
      options: [
        { text: 'Förlustaversion', correct: true },
        { text: 'Ankareffekten', correct: false },
        { text: 'Sunk cost fallacy', correct: false },
      ],
    },
  },
  {
    id: 'econ-2',
    category: 'Ekonomi',
    title: 'Ränta-på-ränta i praktiken',
    hook: '1000 kr som växer 7% per år dubblas ungefär vart tionde år.',
    body: '72-regeln är ett snabbt sätt att uppskatta dubbleringstid: dela 72 med räntan i procent. Vid 7% ränta tar det ca 72/7 ≈ 10 år att dubbla kapitalet.',
    funFact: 'Regeln fungerar förvånansvärt bra för räntor mellan 2% och 15%.',
    quiz: {
      question: 'Ungefär hur lång tid tar det att dubbla pengar vid 6% årlig ränta (72-regeln)?',
      options: [
        { text: 'Cirka 12 år', correct: true },
        { text: 'Cirka 6 år', correct: false },
        { text: 'Cirka 20 år', correct: false },
      ],
    },
  },
  {
    id: 'psych-1',
    category: 'Psykologi',
    title: 'Varför doomscrolling känns omöjligt att sluta med',
    hook: 'Appen du inte kan sluta scrolla är byggd på samma system som spelautomater.',
    body: 'Sociala flöden använder "variable ratio reinforcement" — du vet aldrig om nästa scroll ger något intressant, vilket är samma belöningsmönster som gör slotmaskiner beroendeframkallande.',
    funFact: 'Att byta ut oförutsägbara belöningar mot förutsägbara, avgränsade mikrolektioner (som denna!) kan minska suget efter att scrolla.',
    quiz: {
      question: 'Vilket psykologiskt fenomen gör sociala flöden svåra att sluta scrolla?',
      options: [
        { text: 'Oförutsägbara belöningar (variable ratio reinforcement)', correct: true },
        { text: 'Klassisk betingning', correct: false },
        { text: 'Confirmation bias', correct: false },
      ],
    },
  },
  {
    id: 'psych-2',
    category: 'Psykologi',
    title: 'Dunning-Kruger-effekten',
    hook: 'Ju mindre du kan om något, desto säkrare kan du känna dig.',
    body: 'Nybörjare inom ett område saknar ofta kunskapen som krävs för att inse hur mycket de inte kan, vilket ger falsk självsäkerhet. Med mer kunskap kommer ofta en period av ökad osäkerhet.',
    funFact: 'Effekten är en av anledningarna till att experter ofta verkar mer tveksamma än nybörjare i en debatt.',
    quiz: {
      question: 'Vad beskriver Dunning-Kruger-effekten?',
      options: [
        { text: 'Nybörjare kan överskatta sin kompetens pga bristande självinsikt', correct: true },
        { text: 'Experter är alltid mest självsäkra', correct: false },
        { text: 'Kunskap minskar linjärt med ålder', correct: false },
      ],
    },
  },
  {
    id: 'tech-1',
    category: 'Teknik',
    title: 'Varför Wi-Fi heter Wi-Fi',
    hook: 'Det betyder inte "Wireless Fidelity" — det var bara ett catchy namn.',
    body: 'Namnet "Wi-Fi" uppfanns av en reklambyrå för att låta bra, som en lek på "Hi-Fi". Det är inte en förkortning för något tekniskt, trots vanliga missuppfattningar.',
    funFact: 'Wi-Fi Alliance har själva bekräftat att det inte står för "Wireless Fidelity".',
    quiz: {
      question: 'Vad står "Wi-Fi" egentligen för?',
      options: [
        { text: 'Ingenting tekniskt — det är ett påhittat varumärkesnamn', correct: true },
        { text: 'Wireless Fidelity', correct: false },
        { text: 'Wireless Field', correct: false },
      ],
    },
  },
  {
    id: 'tech-2',
    category: 'Teknik',
    title: 'Det första datormusen var av trä',
    hook: 'Musen du använder idag härstammar från en handgjord trälåda från 1964.',
    body: 'Douglas Engelbart byggde den första datormusen i trä med två hjul som registrerade rörelse i X- och Y-led. Den kallades internt för "X-Y Position Indicator for a Display System".',
    funFact: 'Namnet "mus" kom för att sladden bak liknade en svans.',
    quiz: {
      question: 'Vad var den första datormusen tillverkad av?',
      options: [
        { text: 'Trä', correct: true },
        { text: 'Plast', correct: false },
        { text: 'Aluminium', correct: false },
      ],
    },
  },
]
