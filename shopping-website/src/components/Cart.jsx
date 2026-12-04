import './Cart.css'

function Cart({ items, onChangeQuantity, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section className="cart-section" id="cart" aria-labelledby="cart-title">
      <div className="cart-section__inner page-width">
        <div className="cart-heading">
          <div>
            <p className="eyebrow">Your good things</p>
            <h2 id="cart-title">Shopping bag</h2>
          </div>
          <span className="cart-heading__count">
            {items.reduce((count, item) => count + item.quantity, 0)} items
          </span>
        </div>

        {items.length === 0 ? (
          <p className="cart-empty">Your bag is taking a little breather.</p>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li className="cart-item" key={item.id}>
                  <img src={item.image} alt="" className="cart-item__image" />
                  <div className="cart-item__info">
                    <h3>{item.name}</h3>
                    <p>${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(item.id, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item__subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    className="cart-item__remove"
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name} from your bag`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-total">
              <span>Subtotal</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
            <p className="cart-note">Shipping and taxes calculated at checkout.</p>
          </>
        )}
      </div>
    </section>
  )
}

export default Cart
