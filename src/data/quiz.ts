export interface Question {
  id: string
  q: string
  options: string[]
  answer: number
  explain: string
}

export const QUESTIONS: Question[] = [
  { id: 'q-fajr', q: 'Hur många rak’a har fajr (fard)?', options: ['2', '3', '4'], answer: 0, explain: 'Fajr har 2 rak’a.' },
  { id: 'q-maghrib', q: 'Hur många rak’a har maghrib?', options: ['2', '3', '4'], answer: 1, explain: 'Maghrib har 3 rak’a.' },
  { id: 'q-dhuhr', q: 'Hur många rak’a har dhuhr, asr och isha (fard)?', options: ['2', '3', '4'], answer: 2, explain: 'Dhuhr, asr och isha har 4 rak’a vardera.' },
  { id: 'q-ruku', q: 'Vad säger du i rukūʿ?', options: ['Subḥāna rabbiya l-aʿlā', 'Subḥāna rabbiya l-ʿaẓīm', 'Rabbanā laka l-ḥamd'], answer: 1, explain: 'I rukūʿ säger du ”Subḥāna rabbiya l-ʿaẓīm”, minst tre gånger.' },
  { id: 'q-sujud', q: 'Vad säger du i sujūd?', options: ['Subḥāna rabbiya l-aʿlā', 'Subḥāna rabbiya l-ʿaẓīm', 'As-salāmu ʿalaykum'], answer: 0, explain: 'I sujūd säger du ”Subḥāna rabbiya l-aʿlā”, minst tre gånger.' },
  { id: 'q-fatiha', q: 'Vilken sura läser du i varje rak’a?', options: ['Al-Ikhlāṣ', 'Al-Kawthar', 'Al-Fātiḥa'], answer: 2, explain: 'Al-Fātiḥa läses i varje rak’a.' },
  { id: 'q-takbir', q: 'Vad kallas det när du öppnar bönen med ”Allāhu akbar”?', options: ['Takbir', 'Salām', 'Tashahhud'], answer: 0, explain: 'Takbir (ihrām). Det öppnar bönen.' },
  { id: 'q-qibla', q: 'Vilken riktning vänder du dig mot i bönen?', options: ['Norr', 'Qibla, mot Kaba i Mecka', 'Mot solen'], answer: 1, explain: 'Du vänder dig mot qibla, riktningen till Kaba.' },
  { id: 'q-ikhlas', q: 'Vilken sura börjar med ”Qul huwa llāhu aḥad”?', options: ['Al-Ikhlāṣ', 'Al-Kawthar', 'Al-Fātiḥa'], answer: 0, explain: 'Det är Al-Ikhlāṣ (sura 112).' },
  { id: 'q-kawthar', q: 'Vilken sura börjar med ”Innā aʿṭaynāka l-kawthar”?', options: ['Al-Ikhlāṣ', 'Al-Kawthar', 'Al-Fātiḥa'], answer: 1, explain: 'Det är Al-Kawthar (sura 108), kortast i Koranen.' },
  { id: 'q-salam', q: 'Hur avslutar du bönen?', options: ['Med takbir', 'Med salām åt höger och vänster', 'Med rukūʿ'], answer: 1, explain: 'Bönen avslutas med salām, först åt höger och sedan åt vänster.' },
  { id: 'q-wudu-fard', q: 'Vilket av dessa är fard i wudūʾ?', options: ['Skölja munnen', 'Tvätta ansiktet', 'Torka öronen'], answer: 1, explain: 'Ansiktet, armarna till armbågarna, minst en fjärdedel av huvudet och fötterna till fotlederna är fard.' },
  { id: 'q-wudu-breaks', q: 'Vilket av dessa bryter wudūʾ?', options: ['Att gå på toaletten', 'Att prata', 'Att äta'], answer: 0, explain: 'Toalettbesök bryter wudūʾ. Att prata eller äta gör det inte.' },
  { id: 'q-jalsa', q: 'Vad kallas sittandet mellan de två sujūd?', options: ['Qawma', 'Jalsa', 'Rukūʿ'], answer: 1, explain: 'Sittandet mellan två sujūd kallas jalsa.' },
  { id: 'q-sujud-count', q: 'Hur många sujūd har varje rak’a?', options: ['1', '2', '3'], answer: 1, explain: 'Varje rak’a har två sujūd med jalsa emellan.' },
  { id: 'q-third', q: 'Vad läser du i tredje och fjärde rak’an i en fard-bön?', options: ['Bara Al-Fātiḥa', 'Fātiḥa och en sura', 'Ingenting'], answer: 0, explain: 'I fard läser du bara Al-Fātiḥa i tredje och fjärde rak’an.' },
  { id: 'q-first-sit', q: 'Efter vilken rak’a sitter du första gången i en 4-rak’a-bön?', options: ['Efter första', 'Efter andra', 'Efter tredje'], answer: 1, explain: 'Du sitter efter andra rak’an och läser tashahhud.' },
  { id: 'q-last-sit', q: 'Vad läser du i det sista sittandet utöver tashahhud?', options: ['Ṣalawāt och duʿāʾ', 'Al-Ikhlāṣ', 'Takbir'], answer: 0, explain: 'I sista sittandet läser du även ṣalawāt och en duʿāʾ innan salām.' },
  { id: 'q-qawma', q: 'Vad säger du när du reser dig från rukūʿ?', options: ['Samiʿa llāhu li-man ḥamidah', 'Bismi llāh', 'Allāhumma ṣalli ʿalā Muḥammad'], answer: 0, explain: 'Du säger ”Samiʿa llāhu li-man ḥamidah”, sedan ”Rabbanā laka l-ḥamd”.' },
  { id: 'q-niyyah', q: 'Vad är niyyah?', options: ['Avsikt i hjärtat', 'En del av Fātiḥa', 'En ställning'], answer: 0, explain: 'Niyyah är avsikten i hjärtat att be en viss bön.' },
  { id: 'q-seven', q: 'Hur många kroppsdelar nuddar marken i sujūd?', options: ['5', '7', '9'], answer: 1, explain: 'Sju: panna och näsa, båda händerna, båda knäna och tårna.' },
  { id: 'q-maghrib-time', q: 'När börjar maghrib?', options: ['Vid gryningen', 'Direkt efter solnedgång', 'Vid midnatt'], answer: 1, explain: 'Maghrib börjar direkt efter solnedgång.' },
  { id: 'q-thana', q: 'Vilken text läser du först efter takbir?', options: ['Thanā: Subḥānaka llāhumma…', 'Salām', 'Tashahhud'], answer: 0, explain: 'Efter takbir läser du thanā, därefter söker du skydd (taʿawwudh) och läser Fātiḥa.' },
]
