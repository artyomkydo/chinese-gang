import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import HanziWriter from 'hanzi-writer'
import { useCharacters } from '../context/CharactersContext'
import { Eraser, Undo2, Eye, Grid, Play, PencilLine } from 'lucide-react'

function WritingPracticePage() {
  const { characters } = useCharacters()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const writerHostRef = useRef<HTMLDivElement>(null)
  const animationWriterRef = useRef<any>(null)
  const [selectedGlyph, setSelectedGlyph] = useState('')
  const [sourceWord, setSourceWord] = useState('')
  const [isDrawing, setIsDrawing] = useState(false)
  const [mode, setMode] = useState<'copy' | 'memory' | 'step'>('copy')
  const [showGrid, setShowGrid] = useState(true)
  const [showHint, setShowHint] = useState(false)
  const [strokeHistory, setStrokeHistory] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [levelFilter, setLevelFilter] = useState<'all' | '1' | '2'>('all')
  const [writerStatus, setWriterStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [strokeCount, setStrokeCount] = useState(0)
  const [quizResult, setQuizResult] = useState('')
  const [isQuizActive, setIsQuizActive] = useState(false)
  const [quizMistakes, setQuizMistakes] = useState(0)

  // Build the complete character index from every HSK entry. Multi-character
  // words contribute each individual Hanzi, while duplicate glyphs appear once.
  const glyphOptions = useMemo(() => {
    const index = new Map<string, { glyph: string; word: string; pinyin: string; translation: string; hskLevel: number }>()
    characters.forEach(item => {
      Array.from(item.char).filter(glyph => /\p{Script=Han}/u.test(glyph)).forEach(glyph => {
        if (!index.has(glyph)) index.set(glyph, {
          glyph, word: item.char, pinyin: item.pinyin,
          translation: item.translation, hskLevel: item.hskLevel,
        })
      })
    })
    return Array.from(index.values()).sort((a, b) => a.glyph.localeCompare(b.glyph, 'zh-Hans'))
  }, [characters])

  const filteredGlyphOptions = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase()
    return glyphOptions.filter(item => {
      const levelMatches = levelFilter === 'all' || String(item.hskLevel) === levelFilter
      if (!levelMatches) return false
      if (!query) return true
      return [item.glyph, item.word, item.pinyin, item.translation]
        .some(value => value.toLocaleLowerCase().includes(query))
    })
  }, [glyphOptions, searchQuery, levelFilter])

  useEffect(() => {
    if (!selectedGlyph && glyphOptions.length) {
      setSelectedGlyph(glyphOptions[0].glyph)
      setSourceWord(glyphOptions[0].word)
    }
  }, [glyphOptions.length, selectedGlyph])

  useEffect(() => {
    const host = writerHostRef.current
    if (!host || !selectedGlyph) return
    host.innerHTML = ''
    setWriterStatus('loading')
    setStrokeCount(0)
    setQuizResult('')
    setIsQuizActive(false)
    setQuizMistakes(0)
    let alive = true
    try {
      animationWriterRef.current = HanziWriter.create(host, selectedGlyph, {
        width: 280, height: 280, padding: 12, showOutline: true, showCharacter: true,
        strokeAnimationSpeed: 1, delayBetweenStrokes: 350, radicalColor: '#16816C',
        onLoadCharDataSuccess: (data: any) => {
          if (!alive) return
          setStrokeCount(data.strokes.length)
          setWriterStatus('ready')
        },
        onLoadCharDataError: (error: any) => {
          if (!alive) return
          setWriterStatus('error')
          console.warn('Не удалось загрузить данные черт для', selectedGlyph, error)
        },
      })
    } catch (error) {
      setWriterStatus('error')
      console.warn('Не удалось создать Hanzi Writer', error)
    }
    return () => {
      alive = false
      animationWriterRef.current?.cancelQuiz?.()
      animationWriterRef.current = null
      host.innerHTML = ''
    }
  }, [selectedGlyph])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    canvas.width = 300
    canvas.height = 300
    ctx.clearRect(0, 0, 300, 300)
    if (showGrid) drawGrid(ctx)
    if (showHint && mode === 'copy') drawHint(ctx, selectedGlyph)
    redrawStrokes(ctx, strokeHistory)
  }, [selectedGlyph, showGrid, showHint, mode, strokeHistory])

  const drawGrid = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 1
    ctx.strokeRect(0, 0, 300, 300)
    ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(150, 300)
    ctx.moveTo(0, 150); ctx.lineTo(300, 150); ctx.stroke()
  }
  const drawHint = (ctx: CanvasRenderingContext2D, glyph: string) => {
    ctx.font = '180px "Noto Sans SC", sans-serif'; ctx.fillStyle = 'rgba(0,0,0,.13)'
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(glyph, 150, 150)
  }
  const redrawStrokes = (ctx: CanvasRenderingContext2D, strokes: any[]) => {
    ctx.strokeStyle = '#111827'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    strokes.forEach(stroke => {
      if (!stroke.points.length) return
      ctx.beginPath(); ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
      stroke.points.slice(1).forEach((point: any) => ctx.lineTo(point.x, point.y))
      ctx.stroke()
    })
  }
  const getPoint = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return { x: (e.clientX - rect.left) * canvas.width / rect.width, y: (e.clientY - rect.top) * canvas.height / rect.height }
  }
  const startDrawing = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!selectedGlyph) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDrawing(true)
    setStrokeHistory(prev => [...prev, { points: [getPoint(e)] }])
  }
  const draw = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    const point = getPoint(e)
    setStrokeHistory(prev => {
      const copy = [...prev]
      const last = copy[copy.length - 1]
      if (last) copy[copy.length - 1] = { ...last, points: [...last.points, point] }
      return copy
    })
  }
  const endDrawing = () => setIsDrawing(false)
  const clearCanvas = () => setStrokeHistory([])
  const undoLastStroke = () => setStrokeHistory(prev => prev.slice(0, -1))
  const animateGlyph = () => {
    setQuizResult('')
    if (writerStatus === 'ready') animationWriterRef.current?.animateCharacter()
  }
  const startStrokeQuiz = () => {
    const writer = animationWriterRef.current
    if (writerStatus !== 'ready' || !writer || isQuizActive) return
    setQuizMistakes(0)
    setQuizResult('Рисуйте прямо в большом квадрате с образцом. Проверяются форма и порядок каждой черты.')
    setIsQuizActive(true)
    // Wait until the sample is fully hidden before enabling Hanzi Writer's
    // pointer-based quiz surface. The quiz grades strokes, not the freehand canvas.
    writer.hideCharacter({
      duration: 180,
      onComplete: () => {
        writer.quiz({
          showHintAfterMisses: 2,
          leniency: 1,
          onMistake: (data: any) => {
            setQuizMistakes(Number(data?.totalMistakes ?? 0))
            setQuizResult(`Пока ошибок: ${Number(data?.totalMistakes ?? 0)}. Попробуйте эту черту ещё раз.`)
          },
          onCorrectStroke: (data: any) => {
            const remaining = Number(data?.strokesRemaining ?? 0)
            setQuizResult(remaining > 0 ? `Верно! Осталось черт: ${remaining}.` : 'Все черты выполнены!')
          },
          onComplete: (summary: any) => {
            const mistakes = Number(summary?.totalMistakes ?? 0)
            setQuizMistakes(mistakes)
            setQuizResult(mistakes === 0
              ? `Отлично! Все ${strokeCount} черт написаны правильно.`
              : `Завершено! Ошибок: ${mistakes}. Можно повторить упражнение.`)
            setIsQuizActive(false)
            writer.showCharacter({ duration: 180 })
          },
        })
      },
    })
  }

  const cancelStrokeQuiz = () => {
    animationWriterRef.current?.cancelQuiz?.()
    animationWriterRef.current?.showCharacter?.()
    setIsQuizActive(false)
    setQuizResult('Упражнение остановлено. Можно начать заново.')
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold mb-2">Практика письма</h1>
      <p className="text-gray-600 mb-6">Слова автоматически разбиваются на отдельные иероглифы. Выберите знак и нажмите «Проверить написание»: приложение проверит каждую черту и её порядок. Проверка Hanzi Writer работает прямо в большом квадрате и оценивает форму и порядок каждой черты.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div><div className="text-sm text-gray-500">Выбранный иероглиф из слова «{sourceWord}»</div><div className="hanzi text-4xl">{selectedGlyph}</div></div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-500">{writerStatus === 'ready' ? `${strokeCount} черт · поле анимации и проверки` : writerStatus === 'loading' ? 'Загружаю порядок черт…' : 'Не удалось загрузить данные черт. Проверьте подключение.'}</span>
              <button onClick={animateGlyph} disabled={writerStatus !== 'ready' || isQuizActive} className="flex items-center gap-1 text-sm bg-primary text-white px-3 py-2 rounded disabled:opacity-40"><Play size={15}/> Анимация черт</button>
              <button onClick={startStrokeQuiz} disabled={writerStatus !== 'ready' || isQuizActive} className="flex items-center gap-1 text-sm bg-green-700 text-white px-3 py-2 rounded disabled:opacity-40"><PencilLine size={15}/> {isQuizActive ? 'Проверка идёт…' : 'Проверить написание'}</button>
              {isQuizActive && <button onClick={cancelStrokeQuiz} className="text-xs text-red-600 underline">Остановить упражнение</button>}
              {quizResult && <span className="text-xs text-center text-gray-600 mt-1 max-w-xs">{quizResult}{isQuizActive ? ` Ошибок: ${quizMistakes}.` : ''}</span>}
            </div>
          </div>
          <div className="flex flex-col items-center border rounded-lg bg-gray-50 p-3 mb-3">
            <div ref={writerHostRef} className="bg-white rounded-lg" style={{ width: 280, height: 280, maxWidth: '100%', touchAction: 'none' }} />
            <p className="text-xs text-gray-500 mt-2">{isQuizActive ? 'Рисуйте каждую черту внутри этого квадрата — здесь работает автоматическая проверка.' : 'Здесь отображается иероглиф и анимация его начертания.'}</p>
          </div>
          <p className="text-xs text-gray-500 mb-1">Свободное рисование (без автоматической проверки)</p>
          <div className={`border rounded-lg overflow-hidden ${isQuizActive ? 'opacity-40 pointer-events-none' : ''}`}>
            <canvas ref={canvasRef} onPointerDown={startDrawing} onPointerMove={draw} onPointerUp={endDrawing} onPointerCancel={endDrawing} className="w-full touch-none bg-white" style={{ height: 300 }} />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={clearCanvas} className="flex items-center gap-1 bg-gray-200 px-3 py-2 rounded"><Eraser size={16}/> Очистить</button>
            <button onClick={undoLastStroke} className="flex items-center gap-1 bg-gray-200 px-3 py-2 rounded"><Undo2 size={16}/> Отменить черту</button>
            <button onClick={() => setShowHint(v => !v)} disabled={mode !== 'copy'} className="flex items-center gap-1 bg-gray-200 px-3 py-2 rounded disabled:opacity-40"><Eye size={16}/> {showHint ? 'Скрыть образец' : 'Показать образец'}</button>
            <button onClick={() => setShowGrid(v => !v)} className="flex items-center gap-1 bg-gray-200 px-3 py-2 rounded"><Grid size={16}/> Сетка</button>
          </div>
        </div>

        <aside>
          <h2 className="text-lg font-semibold mb-2">Режим практики</h2>
          <div className="space-y-2 mb-6">
            {([['copy', 'Копирование'], ['memory', 'По памяти'], ['step', 'Пошаговая тренировка']] as const).map(([value, label]) =>
              <button key={value} onClick={() => { setMode(value); if (value !== 'copy') setShowHint(false) }} className={`w-full text-left p-2 rounded ${mode === value ? 'bg-primary text-white' : 'bg-gray-100'}`}>{label}</button>
            )}
          </div>
          <h2 className="text-lg font-semibold mb-2">Иероглифы для практики</h2>
          <p className="text-xs text-gray-500 mb-2">Всего доступно: {glyphOptions.length}. Можно найти знак по самому иероглифу, пиньиню, переводу или слову.</p>
          <input
            type="search"
            value={searchQuery}
            onChange={event => setSearchQuery(event.target.value)}
            placeholder="Найти иероглиф, пиньинь или перевод…"
            aria-label="Поиск иероглифа"
            className="w-full border rounded-lg px-3 py-2 mb-2"
          />
          <div className="flex gap-2 mb-3">
            {([['all', 'Все уровни'], ['1', 'HSK 1'], ['2', 'HSK 2']] as const).map(([value, label]) => (
              <button key={value} onClick={() => setLevelFilter(value)} className={`text-xs px-3 py-2 rounded ${levelFilter === value ? 'bg-primary text-white' : 'bg-gray-100'}`}>{label}</button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mb-2">Найдено: {filteredGlyphOptions.length}</p>
          <div className="grid grid-cols-4 gap-2 max-h-[min(60vh,560px)] overflow-y-auto overscroll-contain pr-1">
            {filteredGlyphOptions.map(({ glyph, word, pinyin, translation }) => (
              <button key={glyph} onClick={() => { setSelectedGlyph(glyph); setSourceWord(word); setStrokeHistory([]) }} title={`${word} · ${pinyin} · ${translation}`} aria-label={`Выбрать ${glyph}`} className={`hanzi text-2xl p-2 rounded-lg ${selectedGlyph === glyph ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>{glyph}</button>
            ))}
            {filteredGlyphOptions.length === 0 && <p className="col-span-4 text-sm text-gray-500 py-4">Ничего не найдено. Попробуйте другой запрос или выберите «Все уровни».</p>}
          </div>
          {mode === 'step' && <p className="text-sm text-gray-500 mt-4">Рисуйте черты по одной, соблюдая порядок начертания. Образец можно повторно запустить в анимации.</p>}
        </aside>
      </div>
    </div>
  )
}

export default WritingPracticePage
