import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">THE AURAÉ BEAUTY EDIT</span>

          <h1>
            Beauty in
            <br />
            every little
            <br />
            <em>ritual.</em>
          </h1>

          <p className="hero-description">
            Discover thoughtfully selected beauty essentials designed
            to make your everyday rituals feel a little more special.
          </p>

          <Link to="/shop" className="hero-button">
            Explore the collection
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </Link>

          <span className="hero-note">
            CONSIDERED BEAUTY. EVERYDAY CONFIDENCE.
          </span>
        </div>

        <div className="hero-visual">
          <div className="visual-background" />

          <span className="visual-label">THE DAILY RITUAL</span>

          <div className="product-composition">
            <div className="product-shadow" />

            <div className="bottle bottle-tall">
              <div className="bottle-cap" />
              <div className="bottle-label">
                <span>AURAÉ</span>
                <small>DAILY GLOW</small>
                <small>FACE SERUM</small>
              </div>
            </div>

            <div className="bottle bottle-short">
              <div className="bottle-cap" />
              <div className="bottle-label">
                <span>AURAÉ</span>
                <small>NOURISHING</small>
                <small>FACE CREAM</small>
              </div>
            </div>

            <div className="decorative-sphere" />
          </div>

          <span className="visual-caption">
            A LITTLE MORE CARE. A LITTLE MORE YOU.
          </span>
        </div>
      </section>

      <section className="intro-strip">
        <span>CONSIDERED BEAUTY.</span>
        <span>EVERYDAY RITUALS.</span>
        <span>TIMELESS CONFIDENCE.</span>
      </section>
    </>
  )
}
