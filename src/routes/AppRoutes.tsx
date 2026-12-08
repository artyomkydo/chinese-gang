import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const HomePage = lazy(() => import('../pages/HomePage'))
const LibraryPage = lazy(() => import('../pages/LibraryPage'))
const CharacterPage = lazy(() => import('../pages/CharacterPage'))
const WritingPracticePage = lazy(() => import('../pages/WritingPracticePage'))
const FlashcardsPage = lazy(() => import('../pages/FlashcardsPage'))
const TestsPage = lazy(() => import('../pages/TestsPage'))
const ProgressPage = lazy(() => import('../pages/ProgressPage'))

function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="character/:id" element={<CharacterPage />} />
          <Route path="practice" element={<WritingPracticePage />} />
          <Route path="flashcards" element={<FlashcardsPage />} />
          <Route path="tests" element={<TestsPage />} />
          <Route path="progress" element={<ProgressPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default AppRoutes