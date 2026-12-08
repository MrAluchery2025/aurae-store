import { Routes, Route } from 'react-router-dom'

import PublicLayout from './components/layout/PublicLayout'
import Home from './pages/public/Home'
import Shop from './pages/public/Shop'
import ProductDetails from './pages/public/ProductDetails'
import Cart from './pages/public/Cart'
import Account from './pages/public/Account'

function Wishlist() {
  return <h1>Your Wishlist</h1>
}

function Checkout() {
  return <h1>Checkout</h1>
}

function NotFound() {
  return <h1>Page Not Found</h1>
}

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/skincare" element={<Shop initialCategory="SKINCARE" />} />
        <Route path="/shop/makeup" element={<Shop initialCategory="MAKEUP" />} />
        <Route path="/shop/body-bath" element={<Shop initialCategory="BODY & BATH" />} />

        <Route path="/product/:slug" element={<ProductDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
