import { useMemo, useState } from 'react'
import Cart from './components/Cart.jsx'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import products from './data/products.js'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [cartItems, setCartItems] = useState([])

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
      ),
    [searchTerm],
  )

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
  }

  const changeQuantity = (productId, amount) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <>
      <Header
        cartCount={cartCount}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow">Thoughtful things for everyday life</p>
            <h1 id="hero-title">
              Make room for
              <br />
              <span>the good stuff.</span>
            </h1>
            <p className="hero__description">
              Considered essentials, lovely little details, and things made to
              last.
            </p>
            <a className="button button--dark" href="#shop">
              Explore the collection <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero__image" role="img" aria-label="A calm, sunlit living room" />
          <div className="hero__note">
            <span className="hero__note-star" aria-hidden="true">✳</span>
            <span>Good design.<br />Better everyday.</span>
          </div>
        </section>

        <section className="shop-section page-width" id="shop" aria-labelledby="shop-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The little things, thoughtfully made</p>
              <h2 id="shop-title">Find your new favorite</h2>
            </div>
            <p className="section-heading__aside">A few good things to start with.</p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          ) : (
            <p className="empty-search" role="status">
              No products match “{searchTerm}”. Try another search.
            </p>
          )}
        </section>

        <Cart
          items={cartItems}
          onChangeQuantity={changeQuantity}
          onRemove={removeFromCart}
        />
      </main>

      <footer className="site-footer" id="about">
        <a className="brand brand--footer" href="#top">morrow<span>.</span></a>
        <p>Made for the everyday moments.</p>
        <a href="#shop">Back to the good stuff ↑</a>
      </footer>
    </>
  )
}

export default App
