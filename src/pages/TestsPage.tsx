import { useState } from 'react'
import { useCharacters } from '../context/CharactersContext'

function TestsPage() {
  const { characters } = useCharacters()
  const [testType, setTestType] = useState<'translation' | 'pinyin' | 'writing'>('translation')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [testCompleted, setTestCompleted] = useState(false)
  
  // Get 10 random characters for the test
  const testCharacters = [...characters]
    .sort(() => 0.5 - Math.random())
    .slice(0, 10)
  
  const currentChar = testCharacters[currentQuestion]
  
  // Generate wrong answers
  const getWrongAnswers = (correctAnswer: string, field: 'translation' | 'pinyin') => {
    const otherChars = characters
      .filter(c => c[field] !== correctAnswer)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(c => c[field])
    
    return [...otherChars, correctAnswer].sort(() => 0.5 - Math.random())
  }
  
  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1)
    }
    
    if (currentQuestion < testCharacters.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      setTestCompleted(true)
    }
  }
  
  const restartTest = () => {
    setCurrentQuestion(0)
    setScore(0)
    setTestCompleted(false)
  }
  
  if (testCompleted) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6 text-center">
        <h1 className="text-2xl font-bold mb-6">Результаты теста</h1>
        <div className="text-4xl font-bold mb-4">
          {score} / {testCharacters.length}
        </div>
        <div className="text-xl mb-6">
          {Math.round((score / testCharacters.length) * 100)}%
        </div>
        <button
          onClick={restartTest}
          className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark"
        >
          Пройти тест снова
        </button>
      </div>
    )
  }
  
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold mb-6">Проверка знаний</h1>
      
      <div className="mb-6">
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setTestType('translation')}
            className={`px-4 py-2 rounded-lg ${testType === 'translation' ? 'bg-primary text-white' : 'bg-gray-100'}`}
          >
            Перевод
          </button>
          <button
            onClick={() => setTestType('pinyin')}
            className={`px-4 py-2 rounded-lg ${testType === 'pinyin' ? 'bg-primary text-white' : 'bg-gray-100'}`}
          >
            Пиньинь
          </button>
          <button
            onClick={() => setTestType('writing')}
            className={`px-4 py-2 rounded-lg ${testType === 'writing' ? 'bg-primary text-white' : 'bg-gray-100'}`}
          >
            Написание
          </button>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-primary h-2.5 rounded-full" 
            style={{ width: `${((currentQuestion) / testCharacters.length) * 100}%` }}
          ></div>
        </div>
      </div>
      
      {testType === 'translation' && (
        <div>
          <div className="hanzi text-8xl text-center mb-8">{currentChar.char}</div>
          <h2 className="text-xl text-center mb-6">Выберите правильный перевод:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {getWrongAnswers(currentChar.translation, 'translation').map((translation, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(translation === currentChar.translation)}
                className="bg-gray-100 hover:bg-gray-200 p-4 rounded-lg text-left"
              >
                {translation}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {testType === 'pinyin' && (
        <div>
          <div className="hanzi text-8xl text-center mb-8">{currentChar.char}</div>
          <h2 className="text-xl text-center mb-6">Выберите правильный пиньинь:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {getWrongAnswers(currentChar.pinyin, 'pinyin').map((pinyin, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(pinyin === currentChar.pinyin)}
                className="bg-gray-100 hover:bg-gray-200 p-4 rounded-lg text-left"
              >
                {pinyin}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {testType === 'writing' && (
        <div>
          <h2 className="text-xl text-center mb-6">Напишите иероглиф для:</h2>
          <div className="text-center mb-8">
            <p className="text-2xl font-medium">{currentChar.translation}</p>
            <p className="text-xl">{currentChar.pinyin}</p>
          </div>
          
          <div className="border-2 border-gray-300 rounded-lg h-48 mb-4 flex items-center justify-center">
            <p className="text-gray-500">Область для написания иероглифа</p>
          </div>
          
          <button
            onClick={() => handleAnswer(true)}
            className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-dark"
          >
            Проверить
          </button>
        </div>
      )}
    </div>
  )
}

export default TestsPage