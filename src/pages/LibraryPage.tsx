import { useState } from 'react'
import CharacterCard from '../components/CharacterCard'
import { useCharacters } from '../context/CharactersContext'

function LibraryPage() {
  const { characters } = useCharacters()
  const [searchTerm, setSearchTerm] = useState('')
  const [hskLevel, setHskLevel] = useState<number | null>(null)
  const [strokeCount, setStrokeCount] = useState<number | null>(null)

  const filteredCharacters = characters.filter(char => {
    const matchesSearch = 
      char.char.includes(searchTerm) || 
      char.pinyin.includes(searchTerm.toLowerCase()) || 
      char.translation.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesHsk = hskLevel ? char.hskLevel === hskLevel : true
    const matchesStroke = strokeCount ? char.strokeCount === strokeCount : true
    
    return matchesSearch && matchesHsk && matchesStroke
  })

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-2xl font-bold mb-6">Библиотека иероглифов</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-1">Поиск</label>
            <input
              type="text"
              placeholder="Иероглиф, пиньинь или перевод"
              className="w-full p-2 border rounded"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Уровень HSK</label>
            <select
              className="w-full p-2 border rounded"
              value={hskLevel || ''}
              onChange={(e) => setHskLevel(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">Все уровни</option>
              <option value="1">HSK 1</option>
              <option value="2">HSK 2</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Количество черт</label>
            <select
              className="w-full p-2 border rounded"
              value={strokeCount || ''}
              onChange={(e) => setStrokeCount(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">Любое</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredCharacters.map(char => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default LibraryPage