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

const HSK1_CHARACTERS: Character[] = [
  {
    id: 'hsk1-1',
    char: '一',
    pinyin: 'yī',
    tone: '1',
    translation: 'один',
    strokeCount: 1,
    hskLevel: 1,
    examples: [
      { word: '一个', pinyin: 'yī gè', translation: 'один (счетное слово)' },
      { word: '一起', pinyin: 'yī qǐ', translation: 'вместе' }
    ],
    strokeData: { /* stroke order data */ }
  },
  {
    id: 'hsk1-2',
    char: '人',
    pinyin: 'rén',
    tone: '2',
    translation: 'человек',
    strokeCount: 2,
    hskLevel: 1,
    examples: [
      { word: '人们', pinyin: 'rén men', translation: 'люди' },
      { word: '中国人', pinyin: 'Zhōngguó rén', translation: 'китаец' }
    ],
    strokeData: { /* stroke order data */ }
  },
  // Add all HSK1 characters here (150 total)
]

export default HSK1_CHARACTERS