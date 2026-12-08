import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link
        to={`/product/${product.slug}`}
        className="product-image-wrap"
        aria-label={`View ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <span className="product-view-link">
          View product <ArrowUpRight size={15} />
        </span>
      </Link>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <span className="product-price">
          KSh {Number(product.price).toLocaleString('en-KE')}
        </span>
      </div>
    </article>
  )
}
