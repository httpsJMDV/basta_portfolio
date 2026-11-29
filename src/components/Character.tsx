import { forwardRef } from 'react'
import { characterArt } from '../content/character'

// The character beside the menu. Uses the PNG from content/character.ts when set,
// otherwise a placeholder silhouette. Either way it gets the gold offset "cut-in" shadow.
export const Character = forwardRef<HTMLDivElement, { className?: string }>(function Character({ className }, ref) {
  return (
    <div ref={ref} className={`character ${className ?? ''}`} aria-hidden="true">
      {characterArt ? (
        <img className="character__art character__art--image" src={characterArt} alt="" draggable={false} />
      ) : (
        <>
          <svg viewBox="0 0 400 600" className="character__art">
            <g className="character__echo">
              <Figure />
            </g>
            <g className="character__body">
              <Figure />
            </g>
            <path className="character__collar" d="M150 330 L200 420 L250 330" />
          </svg>
          {import.meta.env.DEV && <span className="character__note">placeholder art</span>}
        </>
      )}
    </div>
  )
})

function Figure() {
  return (
    <>
      <path d="M118 128 L132 62 L162 92 L176 40 L204 84 L232 36 L244 90 L276 66 L282 132 C284 196 250 238 200 238 C150 238 116 196 118 128 Z" />
      <rect x="176" y="226" width="48" height="70" />
      <path d="M30 600 C38 440 96 334 200 314 C304 334 362 440 370 600 Z" />
    </>
  )
}
