import { useEffect, useRef } from 'react'
import images from '../../images'
import { COMPANY } from '../../data/company'
import { HISTORY_PHOTOS } from '../../data/content'
import Eyebrow from '../Eyebrow/Eyebrow'
import './History.css'

const LOOP_PHOTOS = [...HISTORY_PHOTOS, ...HISTORY_PHOTOS]
const LOOP_SECONDS = 50

function useDraggableMarquee(viewportRef, trackRef) {
  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = { x: 0, dragging: false, hovering: false, startX: 0, startOffset: 0, last: performance.now() }
    let frame = 0

    function wrap(value) {
      const half = track.scrollWidth / 2

      if (!half) {
        return value
      }

      let next = value % half

      if (next > 0) {
        next -= half
      }

      return next
    }

    function tick(now) {
      const delta = Math.min((now - state.last) / 1000, 0.1)
      state.last = now

      if (!state.dragging && !state.hovering && !reducedMotion) {
        state.x = wrap(state.x - (track.scrollWidth / 2 / LOOP_SECONDS) * delta)
      }

      track.style.transform = `translate3d(${state.x}px, 0, 0)`
      frame = requestAnimationFrame(tick)
    }

    function handleDown(event) {
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return
      }

      state.dragging = true
      state.startX = event.clientX
      state.startOffset = state.x
      viewport.setPointerCapture(event.pointerId)
      viewport.classList.add('history__viewport--dragging')
    }

    function handleMove(event) {
      if (!state.dragging) {
        return
      }

      state.x = wrap(state.startOffset + event.clientX - state.startX)
    }

    function handleUp(event) {
      if (!state.dragging) {
        return
      }

      state.dragging = false
      viewport.classList.remove('history__viewport--dragging')

      if (viewport.hasPointerCapture(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId)
      }
    }

    function handleEnter(event) {
      if (event.pointerType === 'mouse') {
        state.hovering = true
      }
    }

    function handleLeave() {
      state.hovering = false
    }

    frame = requestAnimationFrame(tick)
    viewport.addEventListener('pointerdown', handleDown)
    viewport.addEventListener('pointermove', handleMove)
    viewport.addEventListener('pointerup', handleUp)
    viewport.addEventListener('pointercancel', handleUp)
    viewport.addEventListener('pointerenter', handleEnter)
    viewport.addEventListener('pointerleave', handleLeave)

    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener('pointerdown', handleDown)
      viewport.removeEventListener('pointermove', handleMove)
      viewport.removeEventListener('pointerup', handleUp)
      viewport.removeEventListener('pointercancel', handleUp)
      viewport.removeEventListener('pointerenter', handleEnter)
      viewport.removeEventListener('pointerleave', handleLeave)
    }
  }, [viewportRef, trackRef])
}

function History() {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)

  useDraggableMarquee(viewportRef, trackRef)

  return (
    <section className="history" id="historia" aria-labelledby="history-title">
      <div className="history__container container">
        <header className="history__header">
          <Eyebrow variants={['center']} symmetric>
            DESDE {COMPANY.foundedYear}
          </Eyebrow>
          <h2 className="history__title" id="history-title">
            UM POUCO DA NOSSA HISTÓRIA
          </h2>
          <p className="history__lead">Registros antigos da trajetória da Cofercan.</p>
        </header>

        <div className="history__viewport" ref={viewportRef}>
          <ul className="history__track" ref={trackRef}>
            {LOOP_PHOTOS.map((photo, index) => {
              const isCopy = index >= HISTORY_PHOTOS.length

              return (
                <li className="history__item" key={`${photo.image}-${index}`} aria-hidden={isCopy || undefined}>
                  <img
                    className="history__image"
                    src={images[photo.image]}
                    alt={isCopy ? '' : photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default History
