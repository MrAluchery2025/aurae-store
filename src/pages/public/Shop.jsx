import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/products/ProductCard'
import products from '../../data/products'
import { SlidersHorizontal } from 'lucide-react'

const categories = [
  { label: 'ALL', path: '/shop' },
  { label: 'SKINCARE', path: '/shop/skincare' },
  { label: 'MAKEUP', path: '/shop/makeup' },
  { label: 'BODY & BATH', path: '/shop/body-bath' },
]

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest arrivals' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
]

const collectionContent = {
  ALL: {
    eyebrow: 'THE AURAÉ COLLECTION',
    title: <>Discover your <em>ritual.</em></>,
    description: 'Thoughtfully selected beauty essentials for your everyday moments of self-care.',
    heading: 'Shop all products',
  },
  SKINCARE: {
    eyebrow: 'THE SKINCARE COLLECTION',
    title: <>Care for your <em>skin.</em></>,
    description: 'Discover everyday skincare essentials designed to complement your personal routine.',
    heading: 'Explore skincare',
  },
  MAKEUP: {
    eyebrow: 'THE MAKEUP COLLECTION',
    title: <>Express your <em>beauty.</em></>,
    description: 'Explore beauty essentials for effortless everyday looks and special moments.',
    heading: 'Explore makeup',
  },
  'BODY & BATH': {
    eyebrow: 'THE BODY & BATH COLLECTION',
    title: <>Make time for <em>you.</em></>,
    description: 'Discover thoughtful essentials for your everyday body care and bathing rituals.',
    heading: 'Explore body & bath',
  },
}

export default function Shop({ initialCategory = 'ALL' }) {
  const [sortBy, setSortBy] = useState('featured')

  const activeCategory = initialCategory
  const content = collectionContent[activeCategory] || collectionContent.ALL

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (activeCategory !== 'ALL') {
      result = result.filter(
        (product) => product.category === activeCategory
      )
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => b.id - a.id)
        break
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        result.sort(
          (a, b) => Number(b.featured) - Number(a.featured)
        )
    }

    return result
  }, [activeCategory, sortBy])

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div className="shop-hero-content">
          <span className="eyebrow">{content.eyebrow}</span>
          <h1>{content.title}</h1>
          <p>{content.description}</p>

          <span className="shop-breadcrumb">
            <Link to="/">HOME</Link> /{' '}
            <Link to="/shop">SHOP</Link> / {activeCategory}
          </span>
        </div>
      </section>

      <section className="shop-catalogue">
        <div className="shop-toolbar">
          <div>
            <span className="eyebrow">THE COLLECTION</span>
            <h2>{content.heading}</h2>
            <p>{filteredProducts.length} products</p>
          </div>

          <div className="shop-filter-label">
            <SlidersHorizontal size={17} />
            <span>REFINE YOUR SELECTION</span>
          </div>
        </div>

        <div className="shop-controls">
          <div className="shop-category-filter">
            {categories.map((category) => (
              <Link
                key={category.label}
                to={category.path}
                className={
                  activeCategory === category.label
                    ? 'category-filter active'
                    : 'category-filter'
                }
              >
                {category.label}
              </Link>
            ))}
          </div>

          <div className="shop-sort">
            <label htmlFor="product-sort">SORT BY</label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid shop-product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="shop-empty-state">
            <h3>Coming soon</h3>
            <p>
              We're carefully curating this collection.
              New products will be available soon.
            </p>
            <Link to="/shop">Explore all products</Link>
          </div>
        )}
      </section>
    </main>
  )
}
