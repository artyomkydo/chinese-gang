import { useEffect, useState } from 'react'

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsVisible(true)
    }
    
    window.addEventListener('beforeinstallprompt', handler)
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return
    
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt')
    } else {
      console.log('User dismissed the install prompt')
    }
    
    setDeferredPrompt(null)
    setIsVisible(false)
  }

  const handleDismiss = () => {
    setIsVisible(false)
    setDeferredPrompt(null)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200 z-50 max-w-md mx-auto">
      <div className="flex flex-col gap-3">
        <h3 className="font-bold text-lg">Установить Hanzi Master?</h3>
        <p className="text-gray-700">
          Добавьте Hanzi Master на главный экран для быстрого доступа и работы в оффлайн-режиме.
        </p>
        <div className="flex gap-2 justify-end">
          <button 
            onClick={handleDismiss}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
          >
            Позже
          </button>
          <button 
            onClick={handleInstall}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark"
          >
            Установить
          </button>
        </div>
      </div>
    </div>
  )
}