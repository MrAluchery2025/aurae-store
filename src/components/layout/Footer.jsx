import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="brand-logo">AURAÉ</Link>

          <p>
            Where beauty meets simplicity.
            <br />
            Thoughtfully selected for your everyday rituals.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <span className="eyebrow">EXPLORE</span>
            <Link to="/shop">Shop All</Link>
            <Link to="/shop/skincare">Skincare</Link>
            <Link to="/shop/makeup">Makeup</Link>
            <Link to="/shop/body-bath">Body & Bath</Link>
          </div>

          <div>
            <span className="eyebrow">YOUR ACCOUNT</span>
            <Link to="/account">My Account</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/cart">Shopping Bag</Link>
          </div>

          <div>
            <span className="eyebrow">CONNECT</span>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <ArrowUpRight size={14} />
            </a>
            <a href="mailto:hello@aurae.com">
              Email Us <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} AURAÉ. ALL RIGHTS RESERVED.</span>
        <span>WHERE BEAUTY MEETS SIMPLICITY.</span>
      </div>
    </footer>
  )
}
