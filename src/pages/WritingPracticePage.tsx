import { useEffect, useRef, useState } from 'react'
import { useCharacters } from '../context/CharactersContext'
import { Pen, Eraser, Undo2, Eye, Grid } from 'lucide-react'

function WritingPracticePage() {
  const { characters } = useCharacters()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentCharacter, setCurrentCharacter] = useState(characters[0])
  const [mode, setMode] = useState<'copy' | 'memory' | 'step'>('copy')
  const [showGrid, setShowGrid] = useState(true)
  const [showHint, setShowHint] = useState(false)
  const [strokeHistory, setStrokeHistory] = useState<any[]>([])
  const [currentStroke, setCurrentStroke] = useState(0)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Set canvas size
    canvas.width = 300
    canvas.height = 300
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Draw grid if enabled
    if (showGrid) {
      drawGrid(ctx, canvas.width, canvas.height)
    }
    
    // Draw hint if enabled and in copy mode
    if (showHint && mode === 'copy') {
      drawCharacterHint(ctx, currentCharacter.char)
    }
    
    // Redraw strokes from history
    redrawStrokes(ctx, strokeHistory)
  }, [currentCharacter, showGrid, showHint, mode, strokeHistory])
  
  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    
    // Draw border
    ctx.strokeRect(0, 0, width, height)
    
    // Draw center lines
    ctx.beginPath()
    ctx.moveTo(width / 2, 0)
    ctx.lineTo(width / 2, height)
    ctx.moveTo(0, height / 2)
    ctx.lineTo(width, height / 2)
    ctx.stroke()
  }
  
  const drawCharacterHint = (ctx: CanvasRenderingContext2D, char: string) => {
    ctx.font = '180px "Noto Sans SC"'
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(char, 150, 150)
  }
  
  const redrawStrokes = (ctx: CanvasRenderingContext2D, strokes: any[]) => {
    ctx.strokeStyle = '#000'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    
    strokes.forEach(stroke => {
      ctx.beginPath()
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
      stroke.points.forEach(point => {
        ctx.lineTo(point.x, point.y)
      })
      ctx.stroke()
    })
  }
  
  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (mode === 'step' && currentStroke >= currentCharacter.strokeCount) return
    
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    setIsDrawing(true)
    setStrokeHistory(prev => [
      ...prev,
      { points: [{ x, y }], color: '#000' }
    ])
  }
  
  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Get last stroke
    const lastStroke = strokeHistory[strokeHistory.length - 1]
    lastStroke.points.push({ x, y })
    
    // Redraw everything
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (showGrid) drawGrid(ctx, canvas.width, canvas.height)
    if (showHint && mode === 'copy') drawCharacterHint(ctx, currentCharacter.char)
    redrawStrokes(ctx, strokeHistory)
  }
  
  const endDrawing = () => {
    setIsDrawing(false)
    
    if (mode === 'step') {
      setCurrentStroke(prev => prev + 1)
    }
  }
  
  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (showGrid) drawGrid(ctx, canvas.width, canvas.height)
    if (showHint && mode === 'copy') drawCharacterHint(ctx, currentCharacter.char)
    
    setStrokeHistory([])
    setCurrentStroke(0)
  }
  
  const undoLastStroke = () => {
    setStrokeHistory(prev => prev.slice(0, -1))
    
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (showGrid) drawGrid(ctx, canvas.width, canvas.height)
    if (showHint && mode === 'copy') drawCharacterHint(ctx, currentCharacter.char)
    redrawStrokes(ctx, strokeHistory.slice(0, -1))
    
    if (mode === 'step') {
      setCurrentStroke(prev => Math.max(0, prev - 1))
    }
  }
  
  const checkWriting = () => {
    // Basic validation - in a real app this would compare with stroke data
    alert('Ваше написание будет проверено. В реальном приложении здесь была бы сложная проверка.')
  }
  
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold mb-6">Практика письма</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="border rounded-lg overflow-hidden">
            <canvas
              ref={canvasRef}
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={endDrawing}
              onPointerLeave={endDrawing}
              className="w-full h-full touch-none bg-white"
              style={{ width: '100%', height: '300px' }}
            />
          </div>
          
          <div className="flex flex-wrap gap-2 mt-4">
            <button 
              onClick={clearCanvas}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded"
            >
              <Eraser size={16} /> Очистить
            </button>
            <button 
              onClick={undoLastStroke}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded"
            >
              <Undo2 size={16} /> Отменить
            </button>
            <button 
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded"
              disabled={mode !== 'copy'}
            >
              <Eye size={16} /> {showHint ? 'Скрыть' : 'Показать'}
            </button>
            <button 
              onClick={() => setShowGrid(!showGrid)}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded"
            >
              <Grid size={16} /> Сетка {showGrid ? '⏷' : '⏶'}
            </button>
            <button 
              onClick={checkWriting}
              className="ml-auto bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
            >
              Проверить
            </button>
          </div>
        </div>
        
        <div>
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Режим практики</h2>
            <div className="space-y-2">
              <button
                onClick={() => setMode('copy')}
                className={`w-full text-left p-2 rounded ${mode === 'copy' ? 'bg-primary text-white' : 'bg-gray-100'}`}
              >
                Копирование
              </button>
              <button
                onClick={() => setMode('memory')}
                className={`w-full text-left p-2 rounded ${mode === 'memory' ? 'bg-primary text-white' : 'bg-gray-100'}`}
              >
                По памяти
              </button>
              <button
                onClick={() => setMode('step')}
                className={`w-full text-left p-2 rounded ${mode === 'step' ? 'bg-primary text-white' : 'bg-gray-100'}`}
              >
                Пошагово
              </button>
            </div>
          </div>
          
          <div>
            <h2 className="text-lg font-semibold mb-2">Иероглиф для практики</h2>
            <div className="grid grid-cols-3 gap-2">
              {characters.slice(0, 9).map(char => (
                <button
                  key={char.id}
                  onClick={() => {
                    setCurrentCharacter(char)
                    clearCanvas()
                  }}
                  className={`hanzi text-3xl p-3 rounded-lg flex items-center justify-center ${currentCharacter.id === char.id ? 'bg-primary text-white' : 'bg-gray-100'}`}
                >
                  {char.char}
                </button>
              ))}
            </div>
          </div>
          
          {mode === 'step' && (
            <div className="mt-6">
              <h3 className="font-medium mb-2">Текущая черта: {currentStroke + 1}/{currentCharacter.strokeCount}</h3>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-primary h-2.5 rounded-full" 
                  style={{ width: `${(currentStroke / currentCharacter.strokeCount) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default WritingPracticePage