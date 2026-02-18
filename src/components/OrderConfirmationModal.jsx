function OrderConfirmationModal({ cart, onStartNewOrder }) {
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className="modal-overlay">
      <div className="modal">
        <img
          src="/assets/images/icon-order-confirmed.svg"
          alt="order confirmed"
          className="modal__icon"
        />
        <h2 className="modal__title">Order Confirmed</h2>
        <p className="modal__subtitle">We hope you enjoy your food!</p>

        <div className="modal__items">
          {cart.map((item) => (
            <div key={item.name} className="modal__item">
              <img
                src={item.image.thumbnail}
                alt={item.name}
                className="modal__item-image"
              />
              <div className="modal__item-info">
                <p className="modal__item-name">{item.name}</p>
                <div className="modal__item-details">
                  <span className="modal__item-quantity">{item.quantity}x</span>
                  <span className="modal__item-price">@ ${item.price.toFixed(2)}</span>
                </div>
              </div>
              <span className="modal__item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="modal__total">
            <span className="modal__total-label">Order Total</span>
            <span className="modal__total-price">${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button
          className="modal__new-order-btn"
          onClick={onStartNewOrder}
        >
          Start New Order
        </button>
      </div>
    </div>
  )
}

export default OrderConfirmationModal