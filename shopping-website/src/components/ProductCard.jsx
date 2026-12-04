import './ProductCard.css'

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img
          className="product-card__image"
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
        />
        {product.tag && <span className="product-card__tag">{product.tag}</span>}
        <button
          className="product-card__add"
          type="button"
          onClick={() => onAddToCart(product)}
          aria-label={`Add ${product.name} to your bag`}
        >
          <span aria-hidden="true">+</span>
          <span>Add to bag</span>
        </button>
      </div>
      <div className="product-card__details">
        <div>
          <p className="product-card__category">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <p className="product-card__price">${product.price.toFixed(2)}</p>
      </div>
    </article>
  )
}

export default ProductCard
