import ProductCard from './ProductCard'

function ProductList({ products, cart, addToCart, decreaseQuantity }) {
  return (
    <div className="product-list">
      <h1 className="product-list__title">Desserts</h1>
      <div className="product-list__grid">
        {products.map((product) => {
          const cartItem = cart.find(item => item.name === product.name)
          return (
            <ProductCard
              key={product.name}
              product={product}
              cartItem={cartItem}
              addToCart={addToCart}
              decreaseQuantity={decreaseQuantity}
            />
          )
        })}
      </div>
    </div>
  )
}

export default ProductList