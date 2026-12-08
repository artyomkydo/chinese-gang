// Shared Hanzi Writer data loader. The library's default loader uses jsDelivr;
// keeping it explicit makes failures visible and gives us a fallback CDN.
export function loadHanziCharacterData(
  char: string,
  onLoad: (data: any) => void,
  onError: (error: Error) => void,
) {
  const encoded = encodeURIComponent(char)
  const urls = [
    `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encoded}.json`,
    `https://unpkg.com/hanzi-writer-data@2.0.1/${encoded}.json`,
  ]

  const tryUrl = async (index: number): Promise<void> => {
    try {
      const response = await fetch(urls[index])
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      if (!data || !Array.isArray(data.strokes) || data.strokes.length === 0) {
        throw new Error('В наборе данных нет информации о чертах')
      }
      onLoad(data)
    } catch (error) {
      if (index + 1 < urls.length) return tryUrl(index + 1)
      onError(error instanceof Error ? error : new Error(String(error)))
    }
  }

  void tryUrl(0)
}
