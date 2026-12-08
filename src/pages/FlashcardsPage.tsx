import { useState, useEffect } from 'react'
import { useCharacters } from '../context/CharactersContext'
import { ArrowLeft, ArrowRight, Check, X, HelpCircle } from 'lucide-react'

function FlashcardsPage() {
  const { characters } = useCharacters()
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [cards, setCards] = useState<any[]>([])
  const [isFlipped, setIsFlipped] = useState(false)
  
  useEffect(() => {
    // Create flashcards from characters
    const flashCards = characters.map(char => ({
      id: char.id,
      question: char.char,
      answer: {
        pinyin: char.pinyin,
        translation: char.translation,
        examples: char.examples
      }
    }))
    
    setCards(flashCards)
  }, [characters])
  
  if (cards.length === 0) {
    return <div className="text-center py-10">Загрузка карточек...</div>
  }
  
  const currentCard = cards[currentCardIndex]
  
  const nextCard = () => {
    setCurrentCardIndex(prev => (prev + 1) % cards.length)
    setShowAnswer(false)
    setIsFlipped(false)
  }
  
  const prevCard = () => {
    setCurrentCardIndex(prev => (prev - 1 + cards.length) % cards.length)
    setShowAnswer(false)
    setIsFlipped(false)
  }
  
  const flipCard = () => {
    setIsFlipped(!isFlipped)
    setShowAnswer(!showAnswer)
  }
  
  const handleDifficulty = (difficulty: 'easy' | 'medium' | 'hard') => {
    // In a real app, this would update the SRS algorithm
    console.log(`Card marked as ${difficulty}`)
    nextCard()
  }
  
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold mb-6">Карточки для запоминания</h1>
      
      <div className="flex justify-between items-center mb-4">
        <button 
          onClick={prevCard}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft size={24} />
        </button>
        
        <span className="text-gray-600">
          {currentCardIndex + 1} / {cards.length}
        </span>
        
        <button 
          onClick={nextCard}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowRight size={24} />
        </button>
      </div>
      
      <div 
        onClick={flipCard}
        className={`relative h-64 cursor-pointer perspective-1000 mb-6 ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        <div className={`absolute w-full h-full transition-transform duration-500 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          <div className="absolute w-full h-full backface-hidden bg-gray-50 rounded-lg flex items-center justify-center p-6">
            <div className="text-center">
              <span className="hanzi text-8xl mb-4">{currentCard.question}</span>
              <p className="text-gray-500">Нажмите, чтобы перевернуть</p>
            </div>
          </div>
          
          <div className="absolute w-full h-full backface-hidden bg-gray-100 rounded-lg flex items-center justify-center p-6 rotate-y-180">
            <div className="text-center">
              <p className="text-2xl font-medium mb-2">{currentCard.answer.pinyin}</p>
              <p className="text-lg mb-4">{currentCard.answer.translation}</p>
              
              <div className="text-left">
                <p className="font-medium mb-1">Примеры:</p>
                <ul className="space-y-2">
                  {currentCard.answer.examples.slice(0, 2).map((ex: any, i: number) => (
                    <li key={i} className="text-sm">
                      <span className="hanzi">{ex.word}</span> - {ex.pinyin} ({ex.translation})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {showAnswer && (
        <div className="grid grid-cols-3 gap-2">
          <button 
            onClick={() => handleDifficulty('hard')}
            className="bg-red-100 text-red-800 p-2 rounded-lg flex items-center justify-center gap-1 hover:bg-red-200"
          >
            <X size={16} /> Не знаю
          </button>
          <button 
            onClick={() => handleDifficulty('medium')}
            className="bg-yellow-100 text-yellow-800 p-2 rounded-lg flex items-center justify-center gap-1 hover:bg-yellow-200"
          >
            <HelpCircle size={16} /> Сложно
          </button>
          <button 
            onClick={() => handleDifficulty('easy')}
            className="bg-green-100 text-green-800 p-2 rounded-lg flex items-center justify-center gap-1 hover:bg-green-200"
          >
            <Check size={16} /> Легко
          </button>
        </div>
      )}
    </div>
  )
}

export default FlashcardsPage