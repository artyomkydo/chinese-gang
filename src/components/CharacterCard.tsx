import { Link } from 'react-router-dom'

function CharacterCard({ character }: { character: any }) {
  return (
    <Link to={`/character/${character.id}`}>
      <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 flex flex-col items-center cursor-pointer transition">
        <span className="hanzi text-4xl mb-2">{character.char}</span>
        <div className="text-center">
          <p className="font-medium">{character.pinyin}</p>
          <p className="text-sm text-gray-600">{character.translation}</p>
          <p className="text-xs text-gray-500">{character.strokeCount} черт</p>
        </div>
      </div>
    </Link>
  )
}

export default CharacterCard