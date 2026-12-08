import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Check,
} from 'lucide-react'

import products from '../../data/products'
import { useCart } from '../../context/CartContext'

export default function ProductDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = products.find((item) => item.slug === slug)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <main className="product-not-found">
        <h1>Product not found</h1>
        <p>We couldn't find the product you're looking for.</p>
        <Link to="/shop">Return to shop</Link>
      </main>
    )
  }

  const handleAddToBag = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  return (
    <main className="product-details-page">
      <div className="product-details-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="product-details-layout">
        <div className="product-gallery">
          <div className="product-main-image">
            <img src={product.image} alt={product.name} />

            {product.badge && (
              <span className="product-badge">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        <div className="product-details-content">
          <span className="eyebrow">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="product-detail-price">
            KSh {product.price.toLocaleString('en-KE')}
          </p>

          <div className="product-detail-divider" />

          <p className="product-description">
            {product.description}
          </p>

          <div className="product-stock">
            <span
              className={
                product.inStock
                  ? 'stock-dot available'
                  : 'stock-dot unavailable'
              }
            />
            {product.inStock
              ? 'In stock and ready to order'
              : 'Currently unavailable'}
          </div>

          <div className="product-quantity-section">
            <span>QUANTITY</span>

            <div className="quantity-selector">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() =>
                  setQuantity((value) => Math.max(1, value - 1))
                }
              >
                <Minus size={15} />
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((value) => value + 1)}
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <button
            className="add-to-bag-button"
            type="button"
            disabled={!product.inStock}
            onClick={handleAddToBag}
          >
            <ShoppingBag size={18} />
            ADD TO BAG
          </button>

          <div className="product-details-divider" />

          <div className="product-information">
            <h3>PRODUCT DETAILS</h3>

            <p>{product.description}</p>

            <ul>
              {product.details.map((detail) => (
                <li key={detail}>
                  <Check size={15} />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <Link to="/shop" className="back-to-shop">
            <ArrowLeft size={15} />
            Continue shopping
          </Link>
        </div>
      </section>
    </main>
  )
}
