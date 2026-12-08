import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { CharactersProvider } from './context/CharactersContext'
import { UserProgressProvider } from './context/UserProgressContext'

function App() {
  return (
    <CharactersProvider>
      <UserProgressProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </UserProgressProvider>
    </CharactersProvider>
  )
}

export default App