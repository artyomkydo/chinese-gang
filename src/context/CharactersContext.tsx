import { createContext, useContext, useEffect, useState } from 'react'
import HSK1_CHARACTERS from '../data/hsk1'
import HSK2_CHARACTERS from '../data/hsk2'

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

interface CharactersContextType {
  characters: Character[]
  getCharacterById: (id: string) => Character | undefined
}

const CharactersContext = createContext<CharactersContextType>({
  characters: [],
  getCharacterById: () => undefined,
})

export function CharactersProvider({ children }: { children: React.ReactNode }) {
  const [characters, setCharacters] = useState<Character[]>([])

  useEffect(() => {
    // Combine HSK1 and HSK2 characters
    const allCharacters = [...HSK1_CHARACTERS, ...HSK2_CHARACTERS]
    setCharacters(allCharacters)
  }, [])

  const getCharacterById = (id: string) => {
    return characters.find(char => char.id === id)
  }

  return (
    <CharactersContext.Provider value={{ characters, getCharacterById }}>
      {children}
    </CharactersContext.Provider>
  )
}

export function useCharacters() {
  return useContext(CharactersContext)
}