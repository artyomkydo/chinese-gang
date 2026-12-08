interface Character {
  id: string
  char: string
  pinyin: string
  tone: string
  translation: string
  strokeCount: number
  hskLevel: number
  examples: {
    word: string
    pinyin: string
    translation: string
  }[]
  strokeData: any
}

const HSK2_CHARACTERS: Character[] = [
  {
    id: 'hsk2-1',
    char: '爱',
    pinyin: 'ài',
    tone: '4',
    translation: 'любовь',
    strokeCount: 10,
    hskLevel: 2,
    examples: [
      { word: '爱情', pinyin: 'ài qíng', translation: 'романтическая любовь' },
      { word: '爱人', pinyin: 'ài ren', translation: 'супруг/супруга' }
    ],
    strokeData: { /* stroke order data */ }
  },
  {
    id: 'hsk2-2',
    char: '八',
    pinyin: 'bā',
    tone: '1',
    translation: 'восемь',
    strokeCount: 2,
    hskLevel: 2,
    examples: [
      { word: '八月', pinyin: 'bā yuè', translation: 'август' },
      { word: '八十', pinyin: 'bā shí', translation: 'восемьдесят' }
    ],
    strokeData: { /* stroke order data */ }
  },
  // Add all HSK2 characters here (150 total)
]

export default HSK2_CHARACTERS