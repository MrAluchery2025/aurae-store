import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import products from '../../data/products'

export default function FeaturedProducts() {
  return (
    <section className="featured-section" id="shop">
      <div className="featured-heading">
        <div>
          <span className="eyebrow">THE COLLECTION</span>
          <h2>Beauty worth discovering.</h2>
        </div>

        <Link to="/shop" className="text-link">
          View all products
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </Link>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <Link to="/shop" className="product-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                loading="lazy"
              />

              {product.badge && (
                <span className="product-badge">{product.badge}</span>
              )}
            </Link>

            <div className="product-info">
              <span className="product-category">{product.category}</span>

              <h3>{product.name}</h3>

              <span className="product-price">
                KSh {product.price.toLocaleString('en-KE')}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
