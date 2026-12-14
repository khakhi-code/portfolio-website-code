export default function Modal({ item, imageIndex, setImageIndex, onClose, onStep }) {
  if (!item) return null
  const total = item.images.length

  const show = (dir) => setImageIndex((i) => (i + dir + total) % total)

  return (
    <div className="modal is-open" id="projectModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-hidden="false">
      <div className="modal__backdrop" data-close-modal onClick={onClose} />
      <div className="modal__panel" role="document">
        <button className="modal__close" id="modalClose" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        <div className="modal__media">
          <div className="modal__stage">
            <img id="modalImage" src={item.images[imageIndex]} alt={`${item.title} — image ${imageIndex + 1}`} />
            {total > 1 && (
              <>
                <button className="modal__img-nav modal__img-nav--prev" id="imgPrev" aria-label="Previous image" onClick={() => show(-1)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
                </button>
                <button className="modal__img-nav modal__img-nav--next" id="imgNext" aria-label="Next image" onClick={() => show(1)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </>
            )}
            <span className="modal__counter" id="imgCounter">{imageIndex + 1} / {total}</span>
          </div>
          <div className="modal__thumbs" id="modalThumbs" aria-label="Project images">
            {item.images.map((src, i) => (
              <button key={src} className={`modal__thumb${i === imageIndex ? ' is-active' : ''}`} type="button"
                data-img={i} aria-label={`Show image ${i + 1}`} onClick={() => setImageIndex(i)}>
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="modal__body">
          <div className="modal__meta">
            <span id="modalCategory" className="tag">{item.category}</span>
            <span id="modalYear" className="modal__year">{item.year}</span>
          </div>
          <h3 id="modalTitle">{item.title}</h3>
          <p id="modalDesc">{item.desc}</p>
          {item.mix && <p className="modal__mix" id="modalMix">{item.mix}</p>}
          <ul className="modal__tags" id="modalTags">{item.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="modal__nav">
            <button className="btn btn--ghost btn--sm" id="modalPrev" onClick={() => onStep(-1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
              Previous
            </button>
            <button className="btn btn--primary btn--sm" id="modalNext" onClick={() => onStep(1)}>
              Next project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
