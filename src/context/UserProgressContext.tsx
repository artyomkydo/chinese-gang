import { createContext, useContext, useEffect, useState } from 'react'
import { useCharacters } from './CharactersContext'

interface Progress {
  hsk1: {
    learned: number
    total: number
  }
  hsk2: {
    learned: number
    total: number
  }
  overall: number
  streak: number
  dueForReview: number
  recommended: any[]
}

interface UserProgressContextType {
  progress: Progress
  markAsLearned: (id: string) => void
  addToFavorites: (id: string) => void
}

const UserProgressContext = createContext<UserProgressContextType>({
  progress: {
    hsk1: { learned: 0, total: 0 },
    hsk2: { learned: 0, total: 0 },
    overall: 0,
    streak: 0,
    dueForReview: 0,
    recommended: [],
  },
  markAsLearned: () => {},
  addToFavorites: () => {},
})

export function UserProgressProvider({ children }: { children: React.ReactNode }) {
  const { characters } = useCharacters()
  const [progress, setProgress] = useState<Progress>({
    hsk1: { learned: 5, total: 150 },
    hsk2: { learned: 2, total: 150 },
    overall: 23,
    streak: 3,
    dueForReview: 7,
    recommended: characters.slice(0, 5),
  })

  const markAsLearned = (id: string) => {
    // Update progress logic
    console.log(`Marked character ${id} as learned`)
  }

  const addToFavorites = (id: string) => {
    // Add to favorites logic
    console.log(`Added character ${id} to favorites`)
  }

  return (
    <UserProgressContext.Provider value={{ progress, markAsLearned, addToFavorites }}>
      {children}
    </UserProgressContext.Provider>
  )
}

export function useUserProgress() {
  return useContext(UserProgressContext)
}