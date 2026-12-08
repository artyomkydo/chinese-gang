import { Link } from 'react-router-dom'
import { Home, Book, PenSquare, Repeat, BarChart2 } from 'lucide-react'

function Navbar() {
  return (
    <header className="bg-primary text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          Hanzi Master
        </Link>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="flex items-center gap-1 hover:underline">
            <Home size={18} /> Главная
          </Link>
          <Link to="/library" className="flex items-center gap-1 hover:underline">
            <Book size={18} /> Учебник
          </Link>
          <Link to="/practice" className="flex items-center gap-1 hover:underline">
            <PenSquare size={18} /> Практика
          </Link>
          <Link to="/flashcards" className="flex items-center gap-1 hover:underline">
            <Repeat size={18} /> Повторение
          </Link>
          <Link to="/progress" className="flex items-center gap-1 hover:underline">
            <BarChart2 size={18} /> Прогресс
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar