import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCharacters } from '../context/CharactersContext'
import { useUserProgress } from '../context/UserProgressContext'
import HanziWriter from 'hanzi-writer'
import { Bookmark, CheckCircle, Volume2 } from 'lucide-react'

function CharacterPage() {
  const { id } = useParams()
  const { getCharacterById } = useCharacters()
  const { markAsLearned, addToFavorites } = useUserProgress()
  const [writer, setWriter] = useState<any>(null)
  
  const character = getCharacterById(id || '')
  
  useEffect(() => {
    if (!character || !id) return
    
    const writer = HanziWriter.create('hanzi-writer', character.char, {
      width: 200,
      height: 200,
      padding: 5,
      showOutline: true,
      strokeAnimationSpeed: 2,
      delayBetweenStrokes: 800,
      radicalColor: '#16816C',
    })
    
    setWriter(writer)
    
    return () => {
      writer._svg.remove()
    }
  }, [character, id])
  
  if (!character) {
    return <div className="text-center py-10">Иероглиф не найден</div>
  }
  
  const playAudio = () => {
    // Implement audio playback
    console.log('Playing audio for', character.pinyin)
  }
  
  const playStrokeAnimation = () => {
    if (writer) {
      writer.animateCharacter()
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="hanzi text-6xl font-bold mb-2">{character.char}</h1>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-medium">{character.pinyin}</span>
                <span className="text-sm bg-gray-200 px-2 py-1 rounded">
                  {character.tone} тон
                </span>
                <button 
                  onClick={playAudio}
                  className="text-primary hover:text-primary-dark"
                >
                  <Volume2 size={20} />
                </button>
              </div>
              <p className="text-lg">{character.translation}</p>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => addToFavorites(character.id)}
                className="p-2 rounded-full hover:bg-gray-100"
                title="Добавить в избранное"
              >
                <Bookmark size={20} />
              </button>
              <button 
                onClick={() => markAsLearned(character.id)}
                className="p-2 rounded-full hover:bg-gray-100"
                title="Отметить как изученный"
              >
                <CheckCircle size={20} />
              </button>
            </div>
          </div>
          
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Порядок черт</h2>
            <div className="flex items-center gap-4 mb-4">
              <div id="hanzi-writer" className="border rounded-lg"></div>
              <button 
                onClick={playStrokeAnimation}
                className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
              >
                Показать анимацию
              </button>
            </div>
            <p className="text-sm text-gray-600">
              Количество черт: {character.strokeCount}
            </p>
          </div>
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4">Примеры использования</h2>
          <div className="space-y-4">
            {character.examples.map((example: any, index: number) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="hanzi text-xl">{example.word}</span>
                  <span className="text-gray-600">{example.pinyin}</span>
                </div>
                <p className="text-gray-800">{example.translation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CharacterPage