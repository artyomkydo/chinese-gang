export function checkNetwork() {
  if (!navigator.onLine) {
    window.location.href = '/offline.html'
  }
}

export function initNetworkListener() {
  window.addEventListener('offline', () => {
    window.location.href = '/offline.html'
  })
}