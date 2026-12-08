import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, subtotal } = useCart()

  const formatPrice = (price) =>
    `KSh ${Number(price).toLocaleString('en-KE')}`

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <ShoppingBag size={42} strokeWidth={1} />
          <span className="eyebrow">YOUR AURAÉ BAG</span>
          <h1>Your bag is <em>waiting.</em></h1>
          <p>You haven't added anything to your shopping bag yet.</p>
          <Link to="/shop" className="cart-continue-button">
            DISCOVER THE COLLECTION
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>Your shopping <em>bag.</em></h1>
        <p>{cartItems.length} different {cartItems.length === 1 ? 'product' : 'products'}</p>
      </div>

      <div className="cart-layout">
        <section className="cart-items">
          <div className="cart-column-heading">
            <span>PRODUCT</span>
            <span>QUANTITY</span>
            <span>SUBTOTAL</span>
          </div>

          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className="cart-product">
                <Link to={`/product/${item.slug}`}>
                  <img src={item.image} alt={item.name} />
                </Link>

                <div className="cart-product-info">
                  <span className="eyebrow">{item.category}</span>
                  <Link to={`/product/${item.slug}`}>
                    <h3>{item.name}</h3>
                  </Link>
                  <span>{formatPrice(item.price)}</span>
                </div>
              </div>

              <div className="cart-quantity">
                <div className="quantity-selector">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={item.quantity <= 1}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="cart-item-subtotal">
                <strong>{formatPrice(item.price * item.quantity)}</strong>
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}

          <Link to="/shop" className="cart-back-link">
            <ArrowLeft size={15} />
            Continue shopping
          </Link>
        </section>

        <aside className="cart-summary">
          <span className="eyebrow">ORDER SUMMARY</span>
          <h2>Order total</h2>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <div className="cart-summary-row">
            <span>Delivery</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="cart-summary-total">
            <span>Estimated total</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <Link to="/checkout" className="cart-checkout-button">
            PROCEED TO CHECKOUT
          </Link>

          <p className="cart-summary-note">
            Delivery charges will be confirmed during checkout.
          </p>
        </aside>
      </div>
    </main>
  )
}
