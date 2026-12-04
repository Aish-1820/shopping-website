function Header({ cartCount, searchTerm, onSearchChange }) {
  const focusShop = () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  const focusCart = () => {
    document.getElementById('cart')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="site-header" id="top">
      <a className="brand" href="#top" aria-label="Morrow home">
        morrow<span>.</span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        <a href="#shop">Shop all</a>
        <a href="#about">Our story</a>
      </nav>

      <div className="header-actions">
        <label className="search-box">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search the shop"
            aria-label="Search products by name"
            onFocus={focusShop}
          />
        </label>
        <button className="cart-button" type="button" onClick={focusCart}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L21 8H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          <span className="cart-button__label">Bag</span>
          <span className="cart-count" aria-label={`${cartCount} items in bag`}>
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header
