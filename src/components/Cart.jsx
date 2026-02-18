function Cart({ cart, removeFromCart, onConfirmOrder }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className="cart">
      <h2 className="cart__title">Your Cart ({totalItems})</h2>

      {cart.length === 0 ? (
        <div className="cart__empty">
          <img
            src="/assets/images/illustration-empty-cart.svg"
            alt="empty cart"
            className="cart__empty-image"
          />
          <p className="cart__empty-text">Your added items will appear here</p>
        </div>
      ) : (
        <>
          <div className="cart__items">
            {cart.map((item) => (
              <div key={item.name} className="cart__item">
                <div className="cart__item-info">
                  <p className="cart__item-name">{item.name}</p>
                  <div className="cart__item-details">
                    <span className="cart__item-quantity">{item.quantity}x</span>
                    <span className="cart__item-price">@ ${item.price.toFixed(2)}</span>
                    <span className="cart__item-total">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  className="cart__item-remove"
                  onClick={() => removeFromCart(item.name)}
                >
                  <img
                    src="/assets/images/icon-remove-item.svg"
                    alt="remove item"
                  />
                </button>
              </div>
            ))}
          </div>

          <div className="cart__total">
            <span className="cart__total-label">Order Total</span>
            <span className="cart__total-price">${totalPrice.toFixed(2)}</span>
          </div>

          <div className="cart__carbon">
            <img
              src="/assets/images/icon-carbon-neutral.svg"
              alt="carbon neutral"
            />
            <p>This is a <strong>carbon-neutral</strong> delivery</p>
          </div>

          <button
            className="cart__confirm-btn"
            onClick={onConfirmOrder}
          >
            Confirm Order
          </button>
        </>
      )}
    </div>
  )
}

export default Cart