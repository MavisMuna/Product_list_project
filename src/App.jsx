import { useState, useEffect } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import OrderConfirmationModal from './components/OrderConfirmationModal'
import productsData from './data.json'
import './App.css'

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === product.name)
      if (existing) {
        return prev.map(item =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const decreaseQuantity = (productName) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === productName)
      if (existing.quantity === 1) {
        return prev.filter(item => item.name !== productName)
      }
      return prev.map(item =>
        item.name === productName
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    })
  }

  const removeFromCart = (productName) => {
    setCart(prev => prev.filter(item => item.name !== productName))
  }

  const handleConfirmOrder = () => {
    setShowModal(true)
  }

  const handleStartNewOrder = () => {
    setCart([])
    setShowModal(false)
  }

  return (
    <div className="app">
      <ProductList
        products={productsData}
        cart={cart}
        addToCart={addToCart}
        decreaseQuantity={decreaseQuantity}
      />
      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
        onConfirmOrder={handleConfirmOrder}
      />
      {showModal && (
        <OrderConfirmationModal
          cart={cart}
          onStartNewOrder={handleStartNewOrder}
        />
      )}
    </div>
  )
}

export default App