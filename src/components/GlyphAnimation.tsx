import { useEffect, useRef } from 'react'
import HanziWriter from 'hanzi-writer'

function GlyphAnimation({ char, size = 150 }: { char: string; size?: number }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<any>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    host.innerHTML = ''
    try {
      writerRef.current = HanziWriter.create(host, char, {
        width: size, height: size, padding: 8, showOutline: true,
        strokeAnimationSpeed: 1, delayBetweenStrokes: 350,
        radicalColor: '#16816C', charDataLoader: undefined,
      })
    } catch (error) {
      host.textContent = char
      console.warn('Не удалось загрузить порядок черт для', char, error)
    }
    return () => {
      writerRef.current = null
      host.innerHTML = ''
    }
  }, [char, size])

  const animate = () => {
    if (writerRef.current) writerRef.current.animateCharacter()
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div ref={hostRef} className="border rounded-lg bg-white" />
      <button onClick={animate} className="text-sm bg-primary text-white px-3 py-1.5 rounded hover:bg-primary-dark">
        Повторить начертание
      </button>
    </div>
  )
}

export default GlyphAnimation
