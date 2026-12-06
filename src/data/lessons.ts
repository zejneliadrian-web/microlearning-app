import { TEXT, type Posture } from './prayer'

export interface Slide {
  heading: string
  body?: string[]
  arabic?: string
  translit?: string
  swedish?: string
  figure?: Posture
}

export interface Lesson {
  id: string
  title: string
  summary: string
  minutes: number
  slides: Slide[]
}

export const LESSONS: Lesson[] = [
  {
    id: 'forberedelse',
    title: 'Innan du ber',
    summary: 'Vad som behövs för att bönen ska vara giltig.',
    minutes: 3,
    slides: [
      {
        heading: 'Bönen (ṣalāh)',
        body: [
          'Bönen är islams andra pelare. Du ber fem gånger om dagen: fajr, dhuhr, asr, maghrib och isha.',
          'Den här appen följer hanafi-skolan. Andra skolor skiljer sig i några detaljer, och det är bra att fråga en imam eller lärare när du är osäker.',
        ],
      },
      {
        heading: 'Sex villkor',
        body: [
          'Renhet: du har wudūʾ (och är fri från större orenhet).',
          'Ren plats och rena kläder.',
          'Täckt kroppsdel (ʿawra): män från naveln till knäna, kvinnor hela kroppen utom ansikte, händer och fötter.',
          'Rätt tid: varje bön har sitt tidsfönster.',
          'Qibla: du vänder dig mot Kaba i Mecka. Från Sverige ungefär mot sydost.',
          'Avsikt (niyyah): du bestämmer i hjärtat vilken bön du ber.',
        ],
      },
      {
        heading: 'Börja enkelt',
        body: [
          'Du behöver inte kunna allt från start. Börja med att följa bönen i det guidade läget, steg för steg, och låt tempot sänkas till ”Långsamt”.',
          'Lär dig Al-Fātiḥa först. Allt annat byggs ovanpå den.',
        ],
      },
    ],
  },
  {
    id: 'wudu',
    title: 'Wudūʾ: rituell tvagning',
    summary: 'Så gör du dig ren före bönen.',
    minutes: 4,
    slides: [
      {
        heading: '1. Avsikt och bismillāh',
        body: [
          'Bestäm i hjärtat att du tvättar dig för bönen och säg bismillāh (”i Guds namn”).',
        ],
        arabic: 'بِسْمِ اللَّهِ',
        translit: 'Bismi llāh',
        swedish: 'I Guds namn.',
      },
      {
        heading: '2. Händer, mun och näsa',
        body: [
          'Tvätta händerna till handlederna tre gånger.',
          'Skölj munnen tre gånger.',
          'Dra in vatten i näsan och snyt ut tre gånger.',
          'Det här är sunna, men rekommenderat varje gång.',
        ],
      },
      {
        heading: '3. Ansiktet (fard)',
        body: [
          'Tvätta hela ansiktet tre gånger, från hårfästet till hakan och från öra till öra.',
          'Ansiktet är en av fyra fard-delar i wudūʾ. Minst en gång måste du tvätta det.',
        ],
      },
      {
        heading: '4. Armarna (fard)',
        body: [
          'Tvätta höger arm till och med armbågen, sedan vänster. Tre gånger vardera.',
          'Armbågarna ska vara med.',
        ],
      },
      {
        heading: '5. Torka huvudet (fard)',
        body: [
          'Dra de fuktiga händerna över huvudet, minst en fjärdedel måste täckas (masḥ). Gör det en gång.',
          'Torka sedan öronen med fingrarna.',
        ],
      },
      {
        heading: '6. Fötterna (fard)',
        body: [
          'Tvätta höger fot till och med fotleden, sedan vänster. Tre gånger vardera.',
          'Se till att vattnet når mellan tårna.',
        ],
      },
      {
        heading: 'Vad bryter wudūʾ?',
        body: [
          'Att gå på toaletten (urin, avföring eller gas).',
          'Blod eller var som rinner ut från kroppen.',
          'Att kräkas en munfull.',
          'Att sova liggande eller lutande, eller att förlora medvetandet.',
          'Att prata, äta eller gå bryter inte wudūʾ.',
        ],
      },
    ],
  },
  {
    id: 'tider',
    title: 'Böner, tider och rak’a',
    summary: 'De fem bönerna och hur många rak’a varje bön har.',
    minutes: 3,
    slides: [
      {
        heading: 'En rak’a',
        body: [
          'En rak’a är en enhet i bönen: stå, buga, sujūd, sitta, sujūd. Varje bön består av ett bestämt antal rak’a.',
        ],
      },
      {
        heading: 'Fard-böner',
        body: [
          'Fajr: 2 rak’a, från gryning till soluppgång.',
          'Dhuhr: 4 rak’a, efter att solen passerat zenit.',
          'Asr: 4 rak’a, eftermiddag fram till solnedgång.',
          'Maghrib: 3 rak’a, direkt efter solnedgång.',
          'Isha: 4 rak’a, när skymningen försvunnit.',
        ],
      },
      {
        heading: 'Exakta tider',
        body: [
          'Tiderna ändras med plats och årstid, särskilt i Sverige. Använd tabellerna från din lokala moské eller en pålitlig bönetidsapp för just din ort.',
        ],
      },
    ],
  },
  {
    id: 'staellningar',
    title: 'Ställningarna',
    summary: 'Stående, buga, sujūd och sittande.',
    minutes: 4,
    slides: [
      {
        heading: 'Takbir',
        figure: 'takbir',
        body: [
          'Höj händerna mot öronen och säg Allāhu akbar. Bönen har börjat.',
        ],
        ...TEXT.takbir,
      },
      {
        heading: 'Stående (qiyām)',
        figure: 'fold',
        body: [
          'Män: händerna knäppta under naveln, höger över vänster. Kvinnor: på bröstet.',
          'Blicken är riktad mot platsen för sujūd.',
        ],
      },
      {
        heading: 'Rukūʿ',
        figure: 'ruku',
        body: [
          'Böj dig så att ryggen och nacken är i linje. Händerna på knäna.',
          'Säg tre gånger Subḥāna rabbiya l-ʿaẓīm.',
        ],
      },
      {
        heading: 'Resa sig (qawma)',
        figure: 'qawma',
        body: ['Res dig helt och stå rak. Armarna längs sidorna.'],
        arabic: `${TEXT.qawmaTasmi.arabic} ۝ ${TEXT.qawmaTahmid.arabic}`,
        translit: `${TEXT.qawmaTasmi.translit}. ${TEXT.qawmaTahmid.translit}.`,
      },
      {
        heading: 'Sujūd',
        figure: 'sujud',
        body: [
          'Sju delar mot marken: panna och näsa, båda händerna, båda knäna, och tårna.',
          'Armbågarna lyfts från marken (män). Kvinnor håller sig mer sammanhållna.',
          'Säg tre gånger Subḥāna rabbiya l-aʿlā.',
        ],
      },
      {
        heading: 'Sittande',
        figure: 'jalsa',
        body: [
          'Sitt på vänster fot med höger fot upprätt. Händerna vilar på låren.',
          'Efter första sujūd sitter du en kort stund innan andra.',
        ],
      },
      {
        heading: 'Salām',
        figure: 'salam',
        body: ['Avsluta bönen genom att vända huvudet åt höger och sedan åt vänster, med hälsningen.'],
        ...TEXT.salam,
      },
    ],
  },
  {
    id: 'fatiha',
    title: 'Al-Fātiḥa',
    summary: 'Den viktigaste texten i bönen.',
    minutes: 4,
    slides: [
      {
        heading: 'Al-Fātiḥa',
        body: [
          'Fātiḥa läses i varje rak’a. Lär dig en rad i taget.',
          'Lyssna på uttalet med knappen i det guidade läget.',
        ],
      },
      {
        heading: 'Vers 1–3',
        arabic:
          'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ',
        translit:
          'Bismi llāhi r-raḥmāni r-raḥīm. Al-ḥamdu li-llāhi rabbi l-ʿālamīn. Ar-raḥmāni r-raḥīm.',
        swedish:
          'I Guds, den Nåderikes, den Barmhärtiges namn. Lovad vare Gud, världarnas Herre, den Nåderike, den Barmhärtige.',
      },
      {
        heading: 'Vers 4–5',
        arabic: 'مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        translit: 'Māliki yawmi d-dīn. Iyyāka naʿbudu wa iyyāka nastaʿīn.',
        swedish: 'Domedagens härskare. Dig tillber vi och hos Dig söker vi hjälp.',
      },
      {
        heading: 'Vers 6–7',
        arabic:
          'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        translit:
          'Ihdinā ṣ-ṣirāṭa l-mustaqīm. Ṣirāṭa lladhīna anʿamta ʿalayhim, ghayri l-maghḍūbi ʿalayhim wa lā ḍ-ḍāllīn.',
        swedish:
          'Led oss på den raka vägen, deras väg som Du har välsignat, inte de som har väckt Din vrede och inte de vilsegångna.',
      },
      {
        heading: 'Hela suran',
        ...TEXT.fatiha,
        body: ['Efter sista ordet säger du tyst āmīn (”så vare det”).'],
      },
    ],
  },
  {
    id: 'suror',
    title: 'Korta suror',
    summary: 'Al-Ikhlāṣ och Al-Kawthar.',
    minutes: 3,
    slides: [
      {
        heading: 'Sura efter Fātiḥa',
        body: [
          'I fard-bönens första och andra rak’a läser du en sura efter Al-Fātiḥa. Börja med två korta.',
        ],
      },
      { heading: 'Al-Ikhlāṣ (112)', ...TEXT.ikhlas },
      { heading: 'Al-Kawthar (108)', ...TEXT.kawthar },
    ],
  },
  {
    id: 'ord',
    title: 'Ord i rukūʿ och sujūd',
    summary: 'Tasbīḥ och orden när du reser dig.',
    minutes: 2,
    slides: [
      { heading: 'I rukūʿ', figure: 'ruku', body: ['Säg tre gånger.'], ...TEXT.ruku },
      {
        heading: 'När du reser dig',
        figure: 'qawma',
        body: ['Säg först det första, sedan det andra när du står.'],
        arabic: `${TEXT.qawmaTasmi.arabic} ۝ ${TEXT.qawmaTahmid.arabic}`,
        translit: `${TEXT.qawmaTasmi.translit}. ${TEXT.qawmaTahmid.translit}.`,
        swedish: `${TEXT.qawmaTasmi.swedish} ${TEXT.qawmaTahmid.swedish}`,
      },
      { heading: 'I sujūd', figure: 'sujud', body: ['Säg tre gånger.'], ...TEXT.sujud },
    ],
  },
  {
    id: 'tashahhud',
    title: 'Tashahhud, ṣalawāt och duʿāʾ',
    summary: 'Det du läser när du sitter.',
    minutes: 5,
    slides: [
      {
        heading: 'Första sittandet',
        figure: 'sit',
        body: [
          'I bön med tre eller fyra rak’a sitter du efter den andra. Där läser du bara tashahhud och reser dig sedan.',
        ],
      },
      { heading: 'Tashahhud', figure: 'sit', ...TEXT.tashahhud },
      { heading: 'Ṣalawāt', figure: 'sit', ...TEXT.salawat },
      { heading: 'Duʿāʾ', figure: 'sit', ...TEXT.dua },
    ],
  },
  {
    id: 'misstag',
    title: 'Vanliga misstag',
    summary: 'Om du tappar bort dig eller glömmer något.',
    minutes: 2,
    slides: [
      {
        heading: 'Du tappar räkningen',
        body: [
          'Det händer alla. Gå på det du tror är mest sannolikt. Om du är riktigt osäker, gå på det lägsta antalet.',
        ],
      },
      {
        heading: 'Du glömmer ett ord',
        body: [
          'Fortsätt bönen. Små glömda ord gör den oftast inte ogiltig. Fråga en lärare om du är osäker.',
        ],
      },
      {
        heading: 'Be en lärare lyssna',
        body: [
          'Appen kan inte rätta ditt uttal. Be någon som kan, en imam, en vän, att lyssna när du läser Fātiḥa.',
        ],
      },
    ],
  },
]
