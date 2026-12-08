import { Link } from 'react-router-dom'
import { Home, Book, PenSquare, Repeat, BarChart2 } from 'lucide-react'

function MobileNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg md:hidden">
      <div className="flex justify-around p-2">
        <Link to="/" className="flex flex-col items-center p-2">
          <Home size={20} />
          <span className="text-xs mt-1">Главная</span>
        </Link>
        <Link to="/library" className="flex flex-col items-center p-2">
          <Book size={20} />
          <span className="text-xs mt-1">Учебник</span>
        </Link>
        <Link to="/practice" className="flex flex-col items-center p-2">
          <PenSquare size={20} />
          <span className="text-xs mt-1">Практика</span>
        </Link>
        <Link to="/flashcards" className="flex flex-col items-center p-2">
          <Repeat size={20} />
          <span className="text-xs mt-1">Повторение</span>
        </Link>
        <Link to="/progress" className="flex flex-col items-center p-2">
          <BarChart2 size={20} />
          <span className="text-xs mt-1">Прогресс</span>
        </Link>
      </div>
    </div>
  )
}

export default MobileNav