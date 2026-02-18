function ProductCard({ product, cartItem, addToCart, decreaseQuantity }) {
  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        <img
          src={product.image.desktop}
          alt={product.name}
          className={`product-card__image ${cartItem ? 'product-card__image--selected' : ''}`}
        />
        {!cartItem ? (
          <button
            className="product-card__add-btn"
            onClick={() => addToCart(product)}
          >
            <img src="/assets/images/icon-add-to-cart.svg" alt="add" />
            Add to Cart
          </button>
        ) : (
          <div className="product-card__quantity-controls">
            <button
              className="product-card__qty-btn"
              onClick={() => decreaseQuantity(product.name)}
            >
              <img src="/assets/images/icon-decrement-quantity.svg" alt="decrease" />
            </button>
            <span className="product-card__qty-number">{cartItem.quantity}</span>
            <button
              className="product-card__qty-btn"
              onClick={() => addToCart(product)}
            >
              <img src="/assets/images/icon-increment-quantity.svg" alt="increase" />
            </button>
          </div>
        )}
      </div>
      <div className="product-card__info">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default ProductCard