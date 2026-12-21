import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { registerSW } from 'virtual:pwa-register'

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

let deferred: InstallEvent | null = null
const installListeners = new Set<() => void>()
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e as InstallEvent
    installListeners.forEach((l) => l())
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    installListeners.forEach((l) => l())
  })
}

const isStandalone = () =>
  typeof window !== 'undefined' &&
  (matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true)
const isIOS = () => typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent)

// Install button for the top bar. Chrome, Edge and Android get the real install prompt;
// iPhone and iPad get the Share > Add to Home Screen steps.
export function InstallButton() {
  const [, force] = useState(0)
  const [help, setHelp] = useState(false)
  useEffect(() => {
    const l = () => force((n) => n + 1)
    installListeners.add(l)
    return () => {
      installListeners.delete(l)
    }
  }, [])
  if (isStandalone()) return null
  const ios = isIOS()
  if (!deferred && !ios) return null

  const install = async () => {
    if (deferred) {
      await deferred.prompt()
      await deferred.userChoice
      deferred = null
      force((n) => n + 1)
    } else setHelp(true)
  }

  return (
    <>
      <button className="install-btn" onClick={install} title="Install the app on this device">
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Install app</span>
      </button>
      {help &&
        createPortal(
        <div className="toast toast--help" role="dialog" aria-label="Install on iPhone">
          <p>
            <strong>Install on iPhone or iPad:</strong> tap the <strong>Share</strong> button in Safari, then <strong>Add to Home Screen</strong>.
          </p>
          <button className="btn btn--ghost" onClick={() => setHelp(false)}>
            Got it
          </button>
        </div>,
          document.body,
        )}
    </>
  )
}

// "New version available" and "Ready to work offline" messages.
export function UpdateToast() {
  const [needRefresh, setNeedRefresh] = useState(false)
  const [offlineReady, setOfflineReady] = useState(false)
  const [update, setUpdate] = useState<((reload?: boolean) => Promise<void>) | null>(null)

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    const updateSW = registerSW({
      onNeedRefresh: () => setNeedRefresh(true),
      onOfflineReady: () => {
        setOfflineReady(true)
        window.setTimeout(() => setOfflineReady(false), 6000)
      },
      onRegisteredSW: (_url, reg) => {
        // check for a new version every hour while the app is open
        if (reg) window.setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000)
      },
    })
    setUpdate(() => updateSW)
  }, [])

  if (needRefresh)
    return (
      <div className="toast" role="status">
        <p>A new version of the guide is ready.</p>
        <button className="btn btn--primary" onClick={() => update?.(true)}>
          Reload
        </button>
        <button className="btn btn--ghost" onClick={() => setNeedRefresh(false)}>
          Later
        </button>
      </div>
    )
  if (offlineReady)
    return (
      <div className="toast" role="status">
        <p>The guide is saved on this device and now works offline.</p>
        <button className="btn btn--ghost" onClick={() => setOfflineReady(false)}>
          OK
        </button>
      </div>
    )
  return null
}
