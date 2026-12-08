import { useParams } from 'react-router-dom'
import { useCharacters } from '../context/CharactersContext'
import { useUserProgress } from '../context/UserProgressContext'
import { Bookmark, CheckCircle, Volume2 } from 'lucide-react'
import GlyphAnimation from '../components/GlyphAnimation'

function CharacterPage() {
  const { id } = useParams()
  const { getCharacterById } = useCharacters()
  const { markAsLearned, addToFavorites, isLearned, isFavorite } = useUserProgress()
  const character = getCharacterById(id || '')

  if (!character) return <div className="text-center py-10">Слово или иероглиф не найден</div>

  const glyphs = Array.from(character.char)
  const playAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(character.pinyin)
      utterance.lang = 'zh-CN'
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-md p-6">
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="hanzi text-6xl font-bold mb-2">{character.char}</h1>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl font-medium">{character.pinyin}</span>
            <span className="text-sm bg-gray-200 px-2 py-1 rounded">{character.tone} тон</span>
            <button onClick={playAudio} aria-label="Прослушать произношение" className="text-primary"><Volume2 size={20} /></button>
          </div>
          <p className="text-lg">{character.translation}</p>
          <p className="text-sm text-gray-500 mt-1">Слово состоит из {glyphs.length} отдельных иероглиф{glyphs.length === 1 ? 'а' : 'ов'}.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => addToFavorites(character.id)} className={`p-2 rounded-full ${isFavorite(character.id) ? 'bg-yellow-100 text-yellow-700' : 'hover:bg-gray-100'}`} title="Избранное"><Bookmark size={20} /></button>
          <button onClick={() => markAsLearned(character.id)} className={`p-2 rounded-full ${isLearned(character.id) ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'}`} title="Отметить как изученное"><CheckCircle size={20} /></button>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">Начертание по отдельным иероглифам</h2>
        <p className="text-sm text-gray-600 mb-4">Каждая часть слова показана отдельно. Нажмите «Повторить начертание», чтобы увидеть порядок черт.</p>
        <div className="flex flex-wrap gap-5">
          {glyphs.map((glyph, index) => (
            <div key={`${glyph}-${index}`} className="flex flex-col items-center gap-2">
              <div className="font-medium text-gray-500">Иероглиф {index + 1}: {glyph}</div>
              <GlyphAnimation char={glyph} size={160} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Примеры использования</h2>
        {character.examples?.length ? <div className="space-y-3">
          {character.examples.map((example: any, index: number) => (
            <div key={index} className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-baseline gap-2 mb-1"><span className="hanzi text-xl">{example.word}</span><span className="text-gray-600">{example.pinyin}</span></div>
              <p>{example.translation}</p>
            </div>
          ))}
        </div> : <p className="text-gray-500">Примеры для этого слова пока не добавлены.</p>}
      </section>
    </div>
  )
}

export default CharacterPage
