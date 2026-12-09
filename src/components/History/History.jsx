import images from '../../images'
import { COMPANY } from '../../data/company'
import { HISTORY_PHOTOS } from '../../data/content'
import Eyebrow from '../Eyebrow/Eyebrow'
import './History.css'

const LOOP_PHOTOS = [...HISTORY_PHOTOS, ...HISTORY_PHOTOS]

function History() {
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

        <div className="history__viewport">
          <ul className="history__track">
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
