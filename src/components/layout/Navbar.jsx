import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'

import products from '../../data/products'
import { useCart } from '../../context/CartContext'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const searchInputRef = useRef(null)
  const navigate = useNavigate()
  const { itemCount, cartItems } = useCart()

  const closePanels = () => {
    setMobileOpen(false)
    setSearchOpen(false)
    setBagOpen(false)
    setSearchQuery('')
  }

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus()
    }
  }, [searchOpen])

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) return []

    return products
      .filter((product) => {
        const searchableText = [
          product.name,
          product.category,
          product.type,
          product.description,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        return searchableText.includes(query)
      })
      .slice(0, 6)
  }, [searchQuery])

  const openProduct = (slug) => {
    closePanels()
    navigate(`/product/${slug}`)
  }

  const toggleSearch = () => {
    setSearchOpen((current) => !current)
    setBagOpen(false)
    setMobileOpen(false)
    setSearchQuery('')
  }

  const toggleBag = () => {
    setBagOpen((current) => !current)
    setSearchOpen(false)
    setMobileOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="navbar">
        <button
          className="mobile-menu-toggle"
          onClick={() => {
            setMobileOpen(!mobileOpen)
            setSearchOpen(false)
            setBagOpen(false)
          }}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link to="/" className="brand-logo" onClick={closePanels}>
          AURAÉ
        </Link>

        <div className={`nav-links ${mobileOpen ? 'active' : ''}`}>
          <Link to="/shop" onClick={closePanels}>Shop All</Link>
          <Link to="/shop/skincare" onClick={closePanels}>Skincare</Link>
          <Link to="/shop/makeup" onClick={closePanels}>Makeup</Link>
          <Link to="/shop/body-bath" onClick={closePanels}>Body & Bath</Link>
        </div>

        <div className="nav-actions">
          <button
            className="icon-button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={toggleSearch}
          >
            {searchOpen ? (
              <X size={19} strokeWidth={1.5} />
            ) : (
              <Search size={19} strokeWidth={1.5} />
            )}
          </button>

          <Link
            to="/account"
            className="icon-button"
            aria-label="My account"
            onClick={closePanels}
          >
            <UserRound size={19} strokeWidth={1.5} />
          </Link>

          <button
            className="icon-button bag-button"
            aria-label="Shopping bag"
            onClick={toggleBag}
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span className="bag-count">{itemCount}</span>
          </button>
        </div>
      </nav>

      {searchOpen && (
        <div className="header-panel search-panel">
          <div className="search-panel-content">
            <Search size={19} strokeWidth={1.5} />

            <input
              ref={searchInputRef}
              type="search"
              placeholder="Search beauty essentials..."
              aria-label="Search products"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') closePanels()
                if (event.key === 'Enter' && searchResults.length > 0) {
                  openProduct(searchResults[0].slug)
                }
              }}
            />

            {searchQuery && (
              <button
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
              >
                <X size={18} />
              </button>
            )}

            <button
              aria-label="Close search"
              onClick={closePanels}
            >
              <X size={20} />
            </button>
          </div>

          {searchQuery.trim() && (
            <div className="search-results">
              <div className="search-results-heading">
                <span>SEARCH RESULTS</span>
                <span>{searchResults.length} FOUND</span>
              </div>

              {searchResults.length > 0 ? (
                <div className="search-results-list">
                  {searchResults.map((product) => (
                    <button
                      type="button"
                      className="search-result-item"
                      key={product.id}
                      onClick={() => openProduct(product.slug)}
                    >
                      <img src={product.image} alt={product.name} />

                      <span className="search-result-info">
                        <span className="search-result-category">
                          {product.category} · {product.type}
                        </span>
                        <span className="search-result-name">
                          {product.name}
                        </span>
                        <span className="search-result-price">
                          KSh {Number(product.price).toLocaleString('en-KE')}
                        </span>
                      </span>

                      <ArrowUpRight size={17} />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="search-no-results">
                  No products found for "{searchQuery}". Try another search.
                </p>
              )}

              {searchResults.length > 0 && (
                <Link
                  to="/shop"
                  className="search-view-all"
                  onClick={closePanels}
                >
                  Explore all products <ArrowRight size={15} />
                </Link>
              )}
            </div>
          )}

          {!searchQuery.trim() && (
            <div className="search-suggestions">
              <span>POPULAR CATEGORIES</span>
              <div>
                <Link to="/shop/skincare" onClick={closePanels}>Skincare</Link>
                <Link to="/shop/makeup" onClick={closePanels}>Makeup</Link>
                <Link to="/shop/body-bath" onClick={closePanels}>Body & Bath</Link>
              </div>
            </div>
          )}
        </div>
      )}

      {bagOpen && (
        <div className="header-panel bag-panel">
          <div className="bag-panel-heading">
            <h3>Your Shopping Bag ({itemCount})</h3>
            <button aria-label="Close shopping bag" onClick={() => setBagOpen(false)}>
              <X size={19} />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <>
              <p>Your bag is currently empty.</p>
              <Link to="/shop" className="text-link" onClick={closePanels}>
                Explore the collection <ArrowRight size={15} />
              </Link>
            </>
          ) : (
            <>
              <div className="bag-preview-list">
                {cartItems.slice(0, 3).map((item) => (
                  <div className="bag-preview-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <span>{item.name}</span>
                      <small>Qty: {item.quantity}</small>
                      <strong>
                        KSh {(Number(item.price) * item.quantity).toLocaleString('en-KE')}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/cart" className="text-link" onClick={closePanels}>
                View shopping bag <ArrowRight size={15} />
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
