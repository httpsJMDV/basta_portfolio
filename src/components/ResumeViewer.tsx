import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import { sfx } from '../lib/sfx'
import { dur } from '../lib/motion'

const ZOOMS = [1, 1.25, 1.5, 2] // 1 = whole page fits the stage

// Start the heavy PDF work only after the page has slid in, and draw thumbnails in idle time,
// so the screen change stays smooth.
const SETTLE_MS = 700
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const idle = () =>
  new Promise<void>((r) =>
    typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(() => r(), { timeout: 600 }) : setTimeout(r, 60),
  )

/** Themed PDF viewer: draws the pages itself with pdf.js (loaded only when this mounts). */
export function ResumeViewer({ src, fileName }: { src: string; fileName: string }) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [thumbs, setThumbs] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [zoomIndex, setZoomIndex] = useState(0)
  const [failed, setFailed] = useState(false)
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 })
  const stage = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const task = useRef<RenderTask | null>(null)
  const lastPage = useRef(1)

  // Load pdf.js and the document, then make small thumbnails of every page.
  useEffect(() => {
    let cancelled = false
    let loading: { destroy(): Promise<void> } | null = null
    let thumbTask: RenderTask | null = null
    ;(async () => {
      try {
        await wait(SETTLE_MS)
        if (cancelled) return
        const pdfjs = await import('pdfjs-dist')
        const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default
        const lt = pdfjs.getDocument({ url: src })
        loading = lt
        const d = await lt.promise
        if (cancelled) return
        setDoc(d)
        const urls: string[] = []
        for (let n = 1; n <= d.numPages; n++) {
          await idle()
          if (cancelled) return
          const p = await d.getPage(n)
          const base = p.getViewport({ scale: 1 })
          const vp = p.getViewport({ scale: 180 / base.width })
          const c = document.createElement('canvas')
          c.width = Math.round(vp.width)
          c.height = Math.round(vp.height)
          thumbTask = p.render({ canvas: c, viewport: vp })
          await thumbTask.promise
          urls.push(c.toDataURL('image/png'))
        }
        if (!cancelled) setThumbs(urls)
      } catch {
        if (!cancelled) setFailed(true)
      }
    })()
    // Leaving the page stops any PDF work still running, so it can't slow the next screen.
    return () => {
      cancelled = true
      thumbTask?.cancel()
      task.current?.cancel()
      void loading?.destroy()
    }
  }, [src])

  // Track the stage size so "fit" stays right when the window changes.
  useEffect(() => {
    if (!stage.current) return
    const ro = new ResizeObserver(([e]) => setStageSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(stage.current)
    return () => ro.disconnect()
  }, [])

  // Draw the current page, sharp on high-DPI screens.
  useEffect(() => {
    if (!doc || !canvas.current || !stageSize.w) return
    let cancelled = false
    ;(async () => {
      const p = await doc.getPage(page)
      if (cancelled || !canvas.current) return
      const base = p.getViewport({ scale: 1 })
      const pad = 40
      const fit = Math.min((stageSize.w - pad) / base.width, (stageSize.h - pad) / base.height)
      const cssScale = Math.max(0.2, fit * ZOOMS[zoomIndex])
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const vp = p.getViewport({ scale: cssScale * dpr })
      const c = canvas.current
      task.current?.cancel()
      c.width = Math.round(vp.width)
      c.height = Math.round(vp.height)
      c.style.width = `${Math.round(vp.width / dpr)}px`
      c.style.height = `${Math.round(vp.height / dpr)}px`
      task.current = p.render({ canvas: c, viewport: vp })
      await task.current.promise.catch(() => {})
    })()
    return () => {
      cancelled = true
    }
  }, [doc, page, zoomIndex, stageSize])

  // Page-flip motion when the page changes.
  useEffect(() => {
    const dir = page > lastPage.current ? 1 : -1
    if (page !== lastPage.current && sheet.current) {
      gsap.fromTo(
        sheet.current,
        { xPercent: 12 * dir, skewX: -4 * dir, opacity: 0 },
        { xPercent: 0, skewX: 0, opacity: 1, duration: dur(0.4), ease: 'power3.out' },
      )
    }
    lastPage.current = page
  }, [page])

  const pages = doc?.numPages ?? 0
  const go = useCallback(
    (n: number) => {
      if (!pages || n < 1 || n > pages || n === page) return
      sfx.move()
      setPage(n)
    },
    [page, pages],
  )

  return (
    <div className="pv">
      <div className="pv__bar">
        <div className="pv__file">
          <span className="pv__badge">PDF</span>
          <span className="pv__name">{fileName}</span>
        </div>

        <div className="pv__pager" role="group" aria-label="Pages">
          <button className="pv__btn" onClick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page">
            <i className="pv__chev pv__chev--left" />
          </button>
          <span className="pv__count">
            <b>{String(page).padStart(2, '0')}</b> / {String(pages || 1).padStart(2, '0')}
          </span>
          <button className="pv__btn" onClick={() => go(page + 1)} disabled={!pages || page >= pages} aria-label="Next page">
            <i className="pv__chev" />
          </button>
        </div>

        <div className="pv__zoom" role="group" aria-label="Zoom">
          <button className="pv__btn" onClick={() => setZoomIndex((z) => Math.max(0, z - 1))} disabled={zoomIndex === 0} aria-label="Zoom out">
            −
          </button>
          <span className="pv__count">{zoomIndex === 0 ? 'Fit' : `${Math.round(ZOOMS[zoomIndex] * 100)}%`}</span>
          <button
            className="pv__btn"
            onClick={() => setZoomIndex((z) => Math.min(ZOOMS.length - 1, z + 1))}
            disabled={zoomIndex === ZOOMS.length - 1}
            aria-label="Zoom in"
          >
            +
          </button>
        </div>
      </div>

      <div className="pv__body">
      {thumbs.length > 1 && (
        <div className="pv__thumbs" role="tablist" aria-label="Page thumbnails">
          {thumbs.map((url, i) => (
            <button
              key={url.length + i}
              role="tab"
              aria-selected={page === i + 1}
              className={`pv__thumb ${page === i + 1 ? 'is-active' : ''}`}
              onClick={() => go(i + 1)}
            >
              <img src={url} alt="" />
              <span>{String(i + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
      )}

      <div className={`pv__stage ${zoomIndex > 0 ? 'is-zoomed' : ''}`} ref={stage}>
        {failed ? (
          <div className="pv__state">
            <p>The preview couldn't load here.</p>
            <a className="btn btn--gold" href={src} target="_blank" rel="noreferrer">
              Open the PDF
            </a>
          </div>
        ) : !doc ? (
          <div className="pv__state pv__state--loading">
            <span className="pv__loader" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p>Loading resume…</p>
          </div>
        ) : null}
        <div className="pv__sheet" ref={sheet} hidden={!doc || failed}>
          <canvas ref={canvas} className="pv__page" aria-label={`Resume page ${page} of ${pages}`} role="img" />
          <span className="pv__pagetag">{String(page).padStart(2, '0')}</span>
        </div>
      </div>
      </div>
    </div>
  )
}
