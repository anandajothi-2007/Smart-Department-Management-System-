import { useEffect, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { facilityImages } from '../../../data/homeData'
import './FacilityCarousel.css'

export default function FacilityCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % facilityImages.length)
    }, 2000)
    return () => window.clearInterval(timer)
  }, [paused])

  const move = (direction) => {
    setActive((current) => (
      (current + direction + facilityImages.length) % facilityImages.length
    ))
  }

  return (
    <section className="facility-carousel home-section">
      <div className="section-heading">
        <h2>Outstanding Facilities</h2>
      </div>
      <div
        className="carousel-shell"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button type="button" className="carousel-arrow carousel-prev" onClick={() => move(-1)} aria-label="Previous facility">
          <FaChevronLeft />
        </button>
        <div className="carousel-track">
          <figure className="carousel-slide" key={facilityImages[active].src}>
            <img src={facilityImages[active].src} alt={facilityImages[active].alt} />
          </figure>
        </div>
        <button type="button" className="carousel-arrow carousel-next" onClick={() => move(1)} aria-label="Next facility">
          <FaChevronRight />
        </button>
        <div className="carousel-pagination" role="tablist" aria-label="Facility images">
          {facilityImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={index === active ? 'pagination-active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show facility image ${index + 1}`}
              aria-selected={index === active}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
