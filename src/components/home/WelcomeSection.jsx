import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function WelcomeSection() {
  return (
    <section className="welcome-section">
      <div className="welcome-content">
        <span className="eyebrow">A NOTE FROM AURAÉ</span>

        <h2>
          A little more care.
          <br />
          <em>A little more you.</em>
        </h2>

        <p>
          We believe beauty is found in the little things. The moments
          you take for yourself, the rituals you return to, and the
          confidence that comes from feeling good in your own skin.
        </p>

        <Link to="/shop" className="text-link">
          Discover AURAÉ
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  )
}
