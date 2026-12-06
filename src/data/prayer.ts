export type Posture =
  | 'fold' // stående, händer knäppta
  | 'takbir' // stående, händer vid öronen
  | 'qawma' // stående, armar längs sidorna
  | 'ruku'
  | 'sujud'
  | 'jalsa'
  | 'sit'
  | 'salam'

export interface Step {
  id: string
  title: string
  posture: Posture
  arabic?: string
  translit?: string
  swedish?: string
  note: string
  seconds: number
  repeat?: number
  rakat: number
}

export interface Prayer {
  id: string
  name: string
  sv: string
  rakat: number
  time: string
  aloud: string
  sunnah: string
}

export const PRAYERS: Prayer[] = [
  {
    id: 'fajr',
    name: 'Fajr',
    sv: 'Gryningsbönen',
    rakat: 2,
    time: 'Från gryning till soluppgång',
    aloud: 'Reciteras högt i församling',
    sunnah: 'Sunna: 2 rak’a före',
  },
  {
    id: 'dhuhr',
    name: 'Dhuhr',
    sv: 'Middagsbönen',
    rakat: 4,
    time: 'Efter att solen passerat zenit',
    aloud: 'Reciteras tyst',
    sunnah: 'Sunna: 4 före och 2 efter',
  },
  {
    id: 'asr',
    name: 'Asr',
    sv: 'Eftermiddagsbönen',
    rakat: 4,
    time: 'Eftermiddag, fram till solnedgång',
    aloud: 'Reciteras tyst',
    sunnah: 'Sunna: 4 före (rekommenderat)',
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    sv: 'Solnedgångsbönen',
    rakat: 3,
    time: 'Direkt efter solnedgång',
    aloud: 'Rak’a 1–2 högt i församling, 3 tyst',
    sunnah: 'Sunna: 2 efter',
  },
  {
    id: 'isha',
    name: 'Isha',
    sv: 'Nattbönen',
    rakat: 4,
    time: 'När skymningen har försvunnit',
    aloud: 'Rak’a 1–2 högt i församling, 3–4 tyst',
    sunnah: 'Sunna: 2 efter, därefter witr (3)',
  },
]

// ---------------------------------------------------------------------------
// Texter
// ---------------------------------------------------------------------------

export const TEXT = {
  takbir: {
    arabic: 'اللَّهُ أَكْبَرُ',
    translit: 'Allāhu akbar',
    swedish: 'Gud är störst.',
  },
  thana: {
    arabic:
      'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
    translit:
      'Subḥānaka llāhumma wa bi-ḥamdika, wa tabāraka smuka, wa taʿālā jadduka, wa lā ilāha ghayruk.',
    swedish:
      'Fri från brist är Du, o Gud, och lovad. Välsignat är Ditt namn, upphöjd är Din storhet, och det finns ingen gud förutom Du.',
  },
  taawwudh: {
    arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    translit: 'Aʿūdhu bi-llāhi mina sh-shayṭāni r-rajīm',
    swedish: 'Jag söker skydd hos Gud mot den fördömde Satan.',
  },
  fatiha: {
    arabic:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    translit:
      'Bismi llāhi r-raḥmāni r-raḥīm. Al-ḥamdu li-llāhi rabbi l-ʿālamīn. Ar-raḥmāni r-raḥīm. Māliki yawmi d-dīn. Iyyāka naʿbudu wa iyyāka nastaʿīn. Ihdinā ṣ-ṣirāṭa l-mustaqīm. Ṣirāṭa lladhīna anʿamta ʿalayhim, ghayri l-maghḍūbi ʿalayhim wa lā ḍ-ḍāllīn.',
    swedish:
      'I Guds, den Nåderikes, den Barmhärtiges namn. Lovad vare Gud, världarnas Herre, den Nåderike, den Barmhärtige, Domedagens härskare. Dig tillber vi och hos Dig söker vi hjälp. Led oss på den raka vägen, deras väg som Du har välsignat, inte de som har väckt Din vrede och inte de vilsegångna.',
  },
  ikhlas: {
    arabic:
      'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    translit:
      'Qul huwa llāhu aḥad. Allāhu ṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahu kufuwan aḥad.',
    swedish:
      'Säg: Han är Gud, den Ende. Gud, den Eviga tillflykten. Han har inte fött och Han är inte född, och ingen är Honom jämlik.',
  },
  kawthar: {
    arabic:
      'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    translit:
      'Innā aʿṭaynāka l-kawthar. Fa-ṣalli li-rabbika wa nḥar. Inna shāniʾaka huwa l-abtar.',
    swedish:
      'Vi har gett dig överflöd. Så be till din Herre och offra. Den som hatar dig är den som saknar eftermäle.',
  },
  ruku: {
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    translit: 'Subḥāna rabbiya l-ʿaẓīm',
    swedish: 'Fri från brist är min Herre, den Store.',
  },
  qawmaTasmi: {
    arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
    translit: 'Samiʿa llāhu li-man ḥamidah',
    swedish: 'Gud hör den som prisar Honom.',
  },
  qawmaTahmid: {
    arabic: 'رَبَّنَا لَكَ الْحَمْدُ',
    translit: 'Rabbanā laka l-ḥamd',
    swedish: 'Vår Herre, Dig tillkommer allt lov.',
  },
  sujud: {
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    translit: 'Subḥāna rabbiya l-aʿlā',
    swedish: 'Fri från brist är min Herre, den Högste.',
  },
  tashahhud: {
    arabic:
      'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ ۝ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۝ السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ ۝ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ ۝ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    translit:
      'At-taḥiyyātu li-llāhi wa ṣ-ṣalawātu wa ṭ-ṭayyibāt. As-salāmu ʿalayka ayyuha n-nabiyyu wa raḥmatu llāhi wa barakātuh. As-salāmu ʿalaynā wa ʿalā ʿibādi llāhi ṣ-ṣāliḥīn. Ash-hadu an lā ilāha illa llāh. Wa ash-hadu anna Muḥammadan ʿabduhu wa rasūluh.',
    swedish:
      'Alla hälsningar, böner och goda ting tillhör Gud. Frid vare med dig, o Profet, och Guds barmhärtighet och välsignelser. Frid vare med oss och med Guds rättfärdiga tjänare. Jag vittnar att det inte finns någon gud utom Gud, och jag vittnar att Muhammad är Hans tjänare och sändebud.',
  },
  salawat: {
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ۝ اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    translit:
      'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka Ḥamīdun Majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka Ḥamīdun Majīd.',
    swedish:
      'O Gud, skänk Din nåd över Muhammad och Muhammeds släkt, såsom Du skänkte nåd över Abraham och Abrahams släkt. Du är värd allt lov och all ära. O Gud, välsigna Muhammad och Muhammeds släkt, såsom Du välsignade Abraham och Abrahams släkt. Du är värd allt lov och all ära.',
  },
  dua: {
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    translit:
      'Rabbanā ātinā fi d-dunyā ḥasanatan wa fi l-ākhirati ḥasanatan wa qinā ʿadhāba n-nār.',
    swedish:
      'Vår Herre, ge oss gott i detta liv och gott i det kommande, och skydda oss från Eldens straff.',
  },
  salam: {
    arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    translit: 'As-salāmu ʿalaykum wa raḥmatu llāh',
    swedish: 'Frid och Guds barmhärtighet vare med er.',
  },
} as const

// ---------------------------------------------------------------------------
// Bygger stegen för en hel bön (hanafi)
// ---------------------------------------------------------------------------

export function buildSteps(prayer: Prayer): Step[] {
  const steps: Step[] = []
  const n = prayer.rakat
  let k = 0
  const add = (s: Omit<Step, 'id'>) => steps.push({ ...s, id: `${prayer.id}-${k++}` })

  add({
    title: 'Avsikt (niyyah)',
    posture: 'fold',
    rakat: 1,
    seconds: 8,
    note: `Ställ dig vänd mot qibla (Kaba i Mecka). Bestäm i hjärtat att du ber ${prayer.name}, ${n} rak’a fard. Du behöver inte säga något högt.`,
  })

  for (let r = 1; r <= n; r++) {
    const first = r === 1
    const long = r <= 2 // fatiha + sura i rak'a 1–2

    if (first) {
      add({
        title: 'Takbir (öppna bönen)',
        posture: 'takbir',
        rakat: r,
        seconds: 5,
        ...TEXT.takbir,
        note: 'Höj händerna så att tummarna nuddar öronlobernas nederkant (kvinnor: till axelhöjd) och säg Allāhu akbar. Sänk sedan händerna.',
      })
      add({
        title: 'Händerna knäpps',
        posture: 'fold',
        rakat: r,
        seconds: 12,
        ...TEXT.thana,
        note: 'Män: höger hand över vänster, under naveln. Kvinnor: på bröstet. Blicken är riktad mot platsen där pannan kommer vila. Detta kallas thanāʾ.',
      })
      add({
        title: 'Söka skydd',
        posture: 'fold',
        rakat: r,
        seconds: 5,
        ...TEXT.taawwudh,
        note: 'Sägs bara i första rak’an, tyst.',
      })
    }

    add({
      title: 'Al-Fātiḥa',
      posture: 'fold',
      rakat: r,
      seconds: 22,
      ...TEXT.fatiha,
      note: long
        ? 'Börja med bismillāh. Läs hela suran. Avsluta tyst med āmīn.'
        : 'I tredje och fjärde rak’an i en fard-bön läser du bara Al-Fātiḥa, ingen ytterligare sura.',
    })

    if (long) {
      const sura = r === 1 ? TEXT.ikhlas : TEXT.kawthar
      add({
        title: r === 1 ? 'Sura: Al-Ikhlāṣ' : 'Sura: Al-Kawthar',
        posture: 'fold',
        rakat: r,
        seconds: r === 1 ? 12 : 10,
        ...sura,
        note: 'Efter Al-Fātiḥa läser du en kort sura (i fard-bönens två första rak’a). Du kan välja vilken som helst, dessa är lätta att börja med.',
      })
    }

    add({
      title: 'Rukūʿ (bugning)',
      posture: 'ruku',
      rakat: r,
      seconds: 9,
      repeat: 3,
      arabic: TEXT.ruku.arabic,
      translit: 'Allāhu akbar … ' + TEXT.ruku.translit,
      swedish: 'Säg Allāhu akbar när du går ner. Sedan: ' + TEXT.ruku.swedish,
      note: 'Böj dig så att ryggen är rak och handflatorna vilar på knäna med spridda fingrar. Säg tasbīḥ minst tre gånger.',
    })
    add({
      title: 'Res dig upp (qawma)',
      posture: 'qawma',
      rakat: r,
      seconds: 6,
      arabic: `${TEXT.qawmaTasmi.arabic} ۝ ${TEXT.qawmaTahmid.arabic}`,
      translit: `${TEXT.qawmaTasmi.translit}. ${TEXT.qawmaTahmid.translit}.`,
      swedish: `${TEXT.qawmaTasmi.swedish} ${TEXT.qawmaTahmid.swedish}`,
      note: 'När du ber ensam säger du båda. Stå rak en stund innan du går ner i sujūd.',
    })
    add({
      title: 'Sujūd (första)',
      posture: 'sujud',
      rakat: r,
      seconds: 10,
      repeat: 3,
      ...TEXT.sujud,
      translit: 'Allāhu akbar … ' + TEXT.sujud.translit,
      note: 'Säg Allāhu akbar när du går ner. Sju kroppsdelar nuddar marken: panna med näsa, båda handflatorna, båda knäna och tårna. Säg tasbīḥ minst tre gånger.',
    })
    add({
      title: 'Sittande (jalsa)',
      posture: 'jalsa',
      rakat: r,
      seconds: 5,
      ...TEXT.takbir,
      note: 'Res dig till sittande med Allāhu akbar. Sitt på vänster fot, höger fot upprätt. Händerna vilar på låren. Vila en kort stund.',
    })
    add({
      title: 'Sujūd (andra)',
      posture: 'sujud',
      rakat: r,
      seconds: 10,
      repeat: 3,
      ...TEXT.sujud,
      translit: 'Allāhu akbar … ' + TEXT.sujud.translit,
      note:
        'Gå ner i sujūd igen med Allāhu akbar och säg samma tasbīḥ tre gånger.' +
        (r < n && r !== 2 ? ' Res dig sedan till nästa rak\u2019a med Allāhu akbar.' : ''),
    })

    const isLast = r === n
    const sitsFirst = r === 2 && n > 2

    if (isLast || sitsFirst) {
      add({
        title: isLast && n > 2 ? 'Sista sittandet: Tashahhud' : 'Tashahhud (sittande)',
        posture: 'sit',
        rakat: r,
        seconds: 20,
        ...TEXT.tashahhud,
        note: sitsFirst
          ? 'Res dig till sittande (Allāhu akbar). Läs tashahhud. Vid orden ”lā ilāha” lyfter du pekfingret och sänker det vid ”illa llāh”. Därefter reser du dig upp till nästa rak’a.'
          : 'Lyft pekfingret vid ”lā ilāha” och sänk det vid ”illa llāh”.',
      })
      if (isLast) {
        add({
          title: 'Välsignelse över profeten',
          posture: 'sit',
          rakat: r,
          seconds: 22,
          ...TEXT.salawat,
          note: 'I det sista sittandet läser du även ṣalawāt (ibrahimitiska).',
        })
        add({
          title: 'Bön (duʿāʾ)',
          posture: 'sit',
          rakat: r,
          seconds: 9,
          ...TEXT.dua,
          note: 'Här kan du läsa en bön från Koranen eller sunnan. Det här är en enkel och vanlig.',
        })
        add({
          title: 'Salām till höger',
          posture: 'salam',
          rakat: r,
          seconds: 4,
          ...TEXT.salam,
          note: 'Vänd huvudet åt höger och säg salām.',
        })
        add({
          title: 'Salām till vänster',
          posture: 'salam',
          rakat: r,
          seconds: 4,
          ...TEXT.salam,
          note: 'Vänd huvudet åt vänster och säg salām. Bönen är nu avslutad.',
        })
      }
    }
  }

  return steps
}

export function totalSeconds(steps: Step[]): number {
  return steps.reduce((a, s) => a + s.seconds, 0)
}
