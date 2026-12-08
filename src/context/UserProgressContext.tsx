import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useCharacters } from './CharactersContext'

type LearnedRecord = { learnedAt: string; reviewAt: string }
type StoredProgress = {
  learned: Record<string, LearnedRecord>
  favorites: string[]
  activity: Record<string, number>
}

interface Progress {
  hsk1: { learned: number; total: number }
  hsk2: { learned: number; total: number }
  overall: number
  streak: number
  dueForReview: number
  recommended: any[]
  favorites: string[]
  weeklyActivity: { day: string; value: number }[]
}

interface UserProgressContextType {
  progress: Progress
  markAsLearned: (id: string) => void
  addToFavorites: (id: string) => void
  isLearned: (id: string) => boolean
  isFavorite: (id: string) => boolean
}

const STORAGE_KEY = 'hanzi-master-progress-v1'
const emptyStored: StoredProgress = { learned: {}, favorites: [], activity: {} }

function readStoredProgress(): StoredProgress {
  if (typeof window === 'undefined') return emptyStored
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyStored
    const parsed = JSON.parse(raw)
    return {
      learned: parsed.learned && typeof parsed.learned === 'object' ? parsed.learned : {},
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      activity: parsed.activity && typeof parsed.activity === 'object' ? parsed.activity : {},
    }
  } catch {
    return emptyStored
  }
}

function dateKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getStreak(activity: Record<string, number>) {
  const today = new Date()
  let cursor = new Date(today)
  if (!activity[dateKey(cursor)]) cursor.setDate(cursor.getDate() - 1)
  let streak = 0
  while (activity[dateKey(cursor)] > 0) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

const UserProgressContext = createContext<UserProgressContextType>({
  progress: {
    hsk1: { learned: 0, total: 0 }, hsk2: { learned: 0, total: 0 },
    overall: 0, streak: 0, dueForReview: 0, recommended: [],
    favorites: [], weeklyActivity: [],
  },
  markAsLearned: () => {},
  addToFavorites: () => {},
  isLearned: () => false,
  isFavorite: () => false,
})

export function UserProgressProvider({ children }: { children: React.ReactNode }) {
  const { characters } = useCharacters()
  const [stored, setStored] = useState<StoredProgress>(readStoredProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
    } catch (error) {
      console.error('Не удалось сохранить прогресс в браузере', error)
    }
  }, [stored])

  const markAsLearned = useCallback((id: string) => {
    setStored(current => {
      if (current.learned[id]) return current
      const today = dateKey(new Date())
      return {
        ...current,
        learned: {
          ...current.learned,
          [id]: {
            learnedAt: new Date().toISOString(),
            reviewAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          },
        },
        activity: { ...current.activity, [today]: (current.activity[today] || 0) + 1 },
      }
    })
  }, [])

  const addToFavorites = useCallback((id: string) => {
    setStored(current => ({
      ...current,
      favorites: current.favorites.includes(id)
        ? current.favorites.filter(item => item !== id)
        : [...current.favorites, id],
    }))
  }, [])

  const isLearned = useCallback((id: string) => Boolean(stored.learned[id]), [stored.learned])
  const isFavorite = useCallback((id: string) => stored.favorites.includes(id), [stored.favorites])

  const progress = useMemo<Progress>(() => {
    const learnedIds = Object.keys(stored.learned)
    const hsk1Total = characters.filter(item => item.hskLevel === 1).length
    const hsk2Total = characters.filter(item => item.hskLevel === 2).length
    const hsk1Learned = characters.filter(item => item.hskLevel === 1 && stored.learned[item.id]).length
    const hsk2Learned = characters.filter(item => item.hskLevel === 2 && stored.learned[item.id]).length
    const now = Date.now()
    const due = characters.filter(item => {
      const record = stored.learned[item.id]
      return record && new Date(record.reviewAt).getTime() <= now
    })
    const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - index))
      return {
        day: date.toLocaleDateString('ru-RU', { weekday: 'short' }),
        value: stored.activity[dateKey(date)] || 0,
      }
    })
    return {
      hsk1: { learned: hsk1Learned, total: hsk1Total },
      hsk2: { learned: hsk2Learned, total: hsk2Total },
      overall: characters.length ? Math.round((learnedIds.filter(id => characters.some(item => item.id === id)).length / characters.length) * 100) : 0,
      streak: getStreak(stored.activity),
      dueForReview: due.length,
      recommended: due,
      favorites: stored.favorites,
      weeklyActivity,
    }
  }, [characters, stored])

  return (
    <UserProgressContext.Provider value={{ progress, markAsLearned, addToFavorites, isLearned, isFavorite }}>
      {children}
    </UserProgressContext.Provider>
  )
}

export function useUserProgress() {
  return useContext(UserProgressContext)
}
