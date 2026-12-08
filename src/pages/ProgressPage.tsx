import { useUserProgress } from '../context/UserProgressContext'
import { BarChart, PieChart } from '../components/Charts'

function ProgressPage() {
  const { progress } = useUserProgress()
  const remaining = Math.max(0, progress.hsk1.total + progress.hsk2.total - progress.hsk1.learned - progress.hsk2.learned)

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold mb-6">Ваш прогресс</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Изученные иероглифы</h2>
          <PieChart data={[
            { name: 'HSK 1', value: progress.hsk1.learned, color: '#dc2626' },
            { name: 'HSK 2', value: progress.hsk2.learned, color: '#1e40af' },
            { name: 'Осталось', value: remaining, color: '#e5e7eb' },
          ]} />
          <p className="text-sm text-gray-600 mt-2">
            Всего изучено: {progress.hsk1.learned + progress.hsk2.learned} из {progress.hsk1.total + progress.hsk2.total} ({progress.overall}%)
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Прогресс по дням</h2>
          <BarChart data={progress.weeklyActivity} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">Серия занятий</p>
          <p className="text-2xl font-bold">{progress.streak} дн.</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">Пора повторить</p>
          <p className="text-2xl font-bold">{progress.dueForReview}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">Избранное</p>
          <p className="text-2xl font-bold">{progress.favorites.length}</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Достижения</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <AchievementCard title="Первый иероглиф" completed={progress.hsk1.learned + progress.hsk2.learned > 0} />
          <AchievementCard title="10 иероглифов" completed={progress.hsk1.learned + progress.hsk2.learned >= 10} />
          <AchievementCard title="50 иероглифов" completed={progress.hsk1.learned + progress.hsk2.learned >= 50} />
          <AchievementCard title="7 дней подряд" completed={progress.streak >= 7} />
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Рекомендации</h2>
        <div className="space-y-3">
          <Recommendation title="Иероглифы для повторения" count={progress.dueForReview} />
          <Recommendation title="Иероглифы в избранном" count={progress.favorites.length} />
          <Recommendation title="Ещё не изучено (HSK 1)" count={Math.max(0, progress.hsk1.total - progress.hsk1.learned)} />
        </div>
      </div>
    </div>
  )
}

function AchievementCard({ title, completed }: { title: string; completed: boolean }) {
  return (
    <div className={`p-3 rounded-lg border ${completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
      <div className="flex items-center gap-2">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${completed ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
          {completed ? '✓' : '?'}
        </div>
        <span className={`font-medium ${completed ? 'text-green-800' : 'text-gray-600'}`}>{title}</span>
      </div>
    </div>
  )
}

function Recommendation({ title, count }: { title: string; count: number }) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex justify-between items-center">
      <span className="text-blue-800">{title}</span>
      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">{count} шт</span>
    </div>
  )
}

export default ProgressPage
