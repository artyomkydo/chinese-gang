import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import { loadHanziCharacterData } from '../utils/hanziDataLoader'

function GlyphAnimation({ char, size = 150 }: { char: string; size?: number }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<any>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [strokeCount, setStrokeCount] = useState(0)

  useEffect(() => {
    const host = hostRef.current
    if (!host || !char) return
    host.innerHTML = ''
    setStatus('loading')
    setStrokeCount(0)
    let alive = true
    try {
      writerRef.current = HanziWriter.create(host, char, {
        width: size, height: size, padding: 8,
        showOutline: true, showCharacter: false,
        strokeAnimationSpeed: 1, delayBetweenStrokes: 350,
        radicalColor: '#16816C',
        charDataLoader: loadHanziCharacterData,
        onLoadCharDataSuccess: (data: any) => {
          if (!alive) return
          setStrokeCount(data.strokes.length)
          setStatus('ready')
          writerRef.current?.showCharacter()
        },
        onLoadCharDataError: (error: any) => {
          if (!alive) return
          setStatus('error')
          console.warn('Не удалось загрузить данные начертания для', char, error)
        },
      })
    } catch (error) {
      setStatus('error')
      console.warn('Не удалось создать Hanzi Writer для', char, error)
    }
    return () => {
      alive = false
      writerRef.current = null
      host.innerHTML = ''
    }
  }, [char, size])

  const animate = () => {
    if (status === 'ready') writerRef.current?.animateCharacter()
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div ref={hostRef} className="border rounded-lg bg-white" />
      {status === 'loading' && <span className="text-xs text-gray-500">Загружаю порядок черт…</span>}
      {status === 'error' && <span className="text-xs text-red-600">Данные черт недоступны. Проверьте подключение.</span>}
      {status === 'ready' && <span className="text-xs text-gray-500">{strokeCount} черт · порядок начертания</span>}
      <button onClick={animate} disabled={status !== 'ready'} className="text-sm bg-primary text-white px-3 py-1.5 rounded hover:bg-primary-dark disabled:opacity-40">
        Повторить начертание
      </button>
    </div>
  )
}

export default GlyphAnimation
