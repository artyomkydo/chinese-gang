import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProgressRing from '../components/ProgressRing'
import { useUserProgress } from '../context/UserProgressContext'

function HomePage() {
  const { progress } = useUserProgress()
  
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Добро пожаловать в Hanzi Master!</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Ваш прогресс</h2>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <ProgressRing 
              radius={80} 
              stroke={10} 
              progress={progress.overall} 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold">{progress.overall}%</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <StatCard 
              title="HSK 1" 
              value={`${progress.hsk1.learned}/${progress.hsk1.total}`} 
            />
            <StatCard 
              title="HSK 2" 
              value={`${progress.hsk2.learned}/${progress.hsk2.total}`} 
            />
            <StatCard 
              title="Дней подряд" 
              value={progress.streak} 
            />
            <StatCard 
              title="На повторение" 
              value={progress.dueForReview} 
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <ActionCard 
          title="Продолжить обучение" 
          icon="book"
          link="/library"
          color="primary"
        />
        <ActionCard 
          title="Практика письма" 
          icon="pen-square"
          link="/practice"
          color="secondary"
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Рекомендуемые иероглифы</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {progress.recommended.map(char => (
            <RecommendedCharacter key={char.id} character={char} />
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="bg-gray-50 p-3 rounded-lg">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-lg font-bold">{value}</p>
    </div>
  )
}

function ActionCard({ title, icon, link, color }: { 
  title: string; 
  icon: string; 
  link: string;
  color: 'primary' | 'secondary';
}) {
  const colors = {
    primary: 'bg-primary hover:bg-red-700',
    secondary: 'bg-secondary hover:bg-blue-700',
  }

  return (
    <Link to={link}>
      <motion.div 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`${colors[color]} text-white rounded-lg shadow-md p-6 flex items-center justify-center cursor-pointer`}
      >
        <span className="text-lg font-medium">{title}</span>
      </motion.div>
    </Link>
  )
}

function RecommendedCharacter({ character }: { character: any }) {
  return (
    <Link to={`/character/${character.id}`}>
      <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
        <span className="hanzi text-3xl">{character.char}</span>
        <span className="text-sm">{character.pinyin}</span>
      </div>
    </Link>
  )
}

export default HomePage